import { gravarCache, lerCache } from './cache.js'

export const API_URL = 'https://servicodados.ibge.gov.br/api/v2/censos/nomes'

export function normalizarNome(valor = '') {
    const nome = valor.trim().normalize('NFD').replace(/\p{Mark}/gu, '').toUpperCase()
    return /^[A-Z]{1,60}$/.test(nome) ? nome : ''
}

function converterResposta(resposta, nome) {
    if (!Array.isArray(resposta)) throw new Error('Resposta inválida do IBGE')
    const nomeExibido = nome[0] + nome.slice(1).toLowerCase()

    return resposta.flatMap(({ res }) => res.map(({ periodo, frequencia }) => {
        const intervalo = /^\[(\d{4}),(\d{4})\[$/.exec(periodo)
        const limite = /^(\d{4})\[$/.exec(periodo)
        if ((!intervalo && !limite) || !Number.isInteger(frequencia) || frequencia < 0) {
            throw new Error('Período inválido do IBGE')
        }

        const inicio = intervalo ? Number(intervalo[1]) : null
        const fim = intervalo ? Number(intervalo[2]) - 1 : Number(limite[1]) - 1
        return {
            id: `${nome}-${inicio ?? 'antes'}`,
            nome: nomeExibido,
            inicio,
            fim,
            periodo: inicio === null ? `Antes de ${fim + 1}` : `Década de ${inicio}`,
            quantidade: frequencia
        }
    }))
}

export async function consultarNome(nome) {
    if (!navigator.onLine) return { estado: 'offline', dados: lerCache(nome) }

    let resposta
    try {
        resposta = await fetch(`${API_URL}/${nome}`, { signal: AbortSignal.timeout(9000) })
    } catch (erro) {
        if (!navigator.onLine || erro instanceof TypeError) {
            return { estado: 'offline', dados: lerCache(nome) }
        }
        throw erro
    }

    if (!resposta.ok) throw new Error(`IBGE retornou HTTP ${resposta.status}`)

    const dados = {
        itens: converterResposta(await resposta.json(), nome),
        atualizadoEm: new Date().toISOString()
    }
    gravarCache(nome, dados)
    return { estado: 'online', dados }
}
