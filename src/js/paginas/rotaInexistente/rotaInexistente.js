import "./rotaInexistente.css"

function rotaInexistente(app){
    app.innerHTML = `
        <div class="rota-inexistente">
            <div class="rota-inexistente-icone">
                <i data-lucide="compass"></i>
            </div>
            <h1 class="rota-inexistente-titulo">Página não encontrada</h1>
            <p class="rota-inexistente-texto">A rota que você tentou acessar não existe ou foi movida.</p>
            <a class="rota-inexistente-btn" href="#/inicio">
                <i data-lucide="house"></i>
                Voltar para o início
            </a>
        </div>
    `
}

export default {
    url: "#/rota-inexistente",
    label: "",
    pagina: rotaInexistente
}
