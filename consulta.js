import { consultarNome } from '../servicos/api.js'
import { formatarHora } from './formatos.js'

export async function mostrarConsulta(elemento, nome, desenhar) {
    elemento.innerHTML = '<p role="status">Carregando dados do IBGE…</p>'
    try {
        const { estado, dados } = await consultarNome(nome)
        if (!elemento.isConnected) return
        if (estado === 'offline' && !dados) {
            mostrarFalha(elemento, nome, desenhar, 'Sem conexão com o IBGE e sem dados salvos para este nome.')
            return
        }

        const aviso = estado === 'offline'
            ? `<p class="aviso" role="status">Sem conexão com o IBGE. Dados de ${formatarHora(dados.atualizadoEm)}.</p>`
            : ''
        elemento.innerHTML = aviso
        desenhar(dados.itens)
    } catch {
        if (elemento.isConnected) {
            mostrarFalha(elemento, nome, desenhar, 'Não foi possível consultar o IBGE.')
        }
    }
}

function mostrarFalha(elemento, nome, desenhar, mensagem) {
    elemento.innerHTML = `
        <p role="status">${mensagem}</p>
        <button class="botao" type="button">Tentar de novo</button>
    `
    elemento.querySelector('button').addEventListener('click', () => mostrarConsulta(elemento, nome, desenhar))
}
