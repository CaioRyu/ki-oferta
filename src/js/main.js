import { createIcons, icons } from 'lucide'
import { mapaderotas } from './rotas/rotas.js'
import { navbar } from './navbar/navbar.js'
import rotaInexistente from './paginas/rotaInexistente/rotaInexistente.js'

const app = document.getElementById('app')

async function renderizarPagina() {
    const hash = window.location.hash || '#/inicio'
    const [caminho, query] = hash.split('?')
    const [, pagina, id, ...sobras] = caminho.split('/')
    const url = `#/${pagina}`
    const rota = mapaderotas.find(tela =>
        tela.url === url && caminho.startsWith('#/') && !sobras.length &&
        (tela.url === '#/detalhe' ? Boolean(id) : id === undefined)
    ) || rotaInexistente

    const tela = document.createElement('div')
    app.replaceChildren(tela)
    navbar(mapaderotas, rota.aba || rota.url)
    window.scrollTo(0, 0)
    const desenhando = rota.pagina(tela, new URLSearchParams(query), id)
    createIcons({ icons })
    await desenhando
    if (tela.isConnected) createIcons({ icons })
}

window.addEventListener('hashchange', renderizarPagina)
renderizarPagina()
