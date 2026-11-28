import './resultados.css'
import { normalizarNome } from '../../servicos/api.js'
import { mostrarConsulta } from '../../util/consulta.js'
import { quantidade } from '../../util/formatos.js'

async function resultados(app, parametros) {
    const nome = normalizarNome(parametros.get('nome') || '')
    app.innerHTML = `
        <section class="pagina">
            <a class="voltar" href="#/inicio">Nova busca</a>
            <h1>${nome ? `Resultados para ${nome}` : 'Resultados'}</h1>
            <div class="estado" id="resultado-consulta"></div>
        </section>
    `

    const elemento = app.querySelector('#resultado-consulta')
    if (!nome) {
        elemento.textContent = 'Digite um primeiro nome na tela Início.'
        return
    }

    await mostrarConsulta(elemento, nome, itens => {
        if (!itens.length) {
            elemento.insertAdjacentHTML('beforeend', '<p>Nenhum dado divulgado para este nome.</p>')
            return
        }

        const ordenados = [...itens].sort((a, b) =>
            (a.inicio === null) - (b.inicio === null) || b.quantidade - a.quantidade || a.inicio - b.inicio
        )
        const lider = ordenados[0]
        const picos = ordenados.filter(item => item.inicio !== null && item.quantidade === lider.quantidade)
        const destaque = picos.length
            ? `<h2>${picos.length > 1 ? 'Décadas com mais registros' : 'Década com mais registros'}</h2>
               <p>${picos.map(item => item.inicio).join(' e ')} · ${quantidade(lider)}${picos.length > 1 ? ' em cada década' : ''}</p>`
            : '<p>O IBGE divulgou apenas dados do período anterior a 1930 para este nome.</p>'

        elemento.insertAdjacentHTML('beforeend', `
            <div class="resultados-destaque">${destaque}</div>
            <ul class="resultados-lista">
                ${ordenados.map(item => `
                    <li><a class="cartao" href="#/detalhe/${item.id}">
                        <strong>${item.periodo}</strong>
                        <span>${quantidade(item)}</span>
                    </a></li>
                `).join('')}
            </ul>
        `)
    })
}

export default { url: '#/resultados', aba: '#/inicio', pagina: resultados }
