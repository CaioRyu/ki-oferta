import './home.css'
import { normalizarNome } from '../../servicos/api.js'

function home(app) {
    app.innerHTML = `
        <section class="container-home">
            <header class="home-title">
                <h1 class="titulo-home">Meu nome é comum?</h1>
                <p class="subtitulo-home">Em que década meu nome foi mais registrado?</p>
            </header>
            <form role="search" class="form-home">
                <label for="input-home">Seu primeiro nome</label>
                <div class="grupo-input">
                    <input id="input-home" type="text" placeholder="Ex.: Maria"
                        autocomplete="given-name" maxlength="60" required>
                    <button id="btn-home" type="submit" aria-label="Buscar">
                        <i data-lucide="arrow-right"></i>
                    </button>
                </div>
                <p id="busca-aviso" class="aviso" role="status"></p>
            </form>
        </section>
    `

    const input = app.querySelector('#input-home')
    const aviso = app.querySelector('#busca-aviso')
    app.querySelector('form').addEventListener('submit', event => {
        event.preventDefault()
        const nome = normalizarNome(input.value)
        if (!nome) {
            aviso.textContent = 'Digite apenas o primeiro nome, usando letras.'
            return
        }
        window.location.hash = `#/resultados?nome=${nome}`
    })
}

export default { url: '#/inicio', label: 'Início', icon: 'house', pagina: home }
