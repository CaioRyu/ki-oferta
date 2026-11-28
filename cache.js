const prefixo = 'consulta-ibge:'
const chaveAtualizacao = 'ultima-atualizacao-ibge'

export function lerCache(nome) {
    try {
        return JSON.parse(localStorage.getItem(prefixo + nome))
    } catch {
        return null
    }
}

export function gravarCache(nome, consulta) {
    try {
        localStorage.setItem(prefixo + nome, JSON.stringify(consulta))
        localStorage.setItem(chaveAtualizacao, consulta.atualizadoEm)
    } catch {
        return
    }
}

export function ultimaAtualizacao() {
    try {
        return localStorage.getItem(chaveAtualizacao)
    } catch {
        return null
    }
}
