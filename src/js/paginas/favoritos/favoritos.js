import './favoritos.css'
import { listarFavoritos } from '../../servicos/favoritos.js'
import { quantidade } from '../../util/formatos.js'

async function favoritos(app) {
    app.innerHTML = `
        <section class="pagina">
            <h1>Favoritos</h1>
            <div id="lista-favoritos" class="estado"><p role="status">Carregando favoritos…</p></div>
        </section>
    `

    const lista = app.querySelector('#lista-favoritos')
    try {
        const itens = await listarFavoritos()
        lista.innerHTML = itens.length ? `
            <ul class="favoritos-lista">
                ${itens.map(item => `
                    <li><a class="cartao" href="#/detalhe/${item.id}">
                        <strong>${item.nome} · ${item.periodo}</strong>
                        <span>${quantidade(item)}</span>
                    </a></li>
                `).join('')}
            </ul>
        ` : '<p>Você ainda não salvou nenhum período.</p>'
    } catch {
        lista.textContent = 'Não foi possível ler os favoritos.'
    }
}

export default { url: '#/favoritos', label: 'Favoritos', icon: 'heart', pagina: favoritos }
