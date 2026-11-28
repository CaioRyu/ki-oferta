import './detalhe.css'
import { mostrarConsulta } from '../../util/consulta.js'
import { quantidade } from '../../util/formatos.js'
import rotaInexistente from '../rotaInexistente/rotaInexistente.js'

async function detalhe(app, parametros, id) {
    const partes = /^([A-Z]{1,60})-(?:\d{4}|antes)$/.exec(id)
    if (!partes) {
        rotaInexistente.pagina(app)
        return
    }

    const [, nome] = partes
    app.innerHTML = `
        <section class="pagina">
            <a class="voltar" href="#/resultados?nome=${nome}">Voltar aos resultados</a>
            <h1>Detalhe de ${nome}</h1>
            <div class="estado" id="detalhe-consulta"></div>
        </section>
    `

    const elemento = app.querySelector('#detalhe-consulta')
    await mostrarConsulta(elemento, nome, itens => {
        const item = itens.find(periodo => periodo.id === id)
        if (!item) {
            elemento.insertAdjacentHTML('beforeend', '<p>Nenhum dado divulgado para este período.</p>')
            return
        }

        const nascimento = item.inicio === null
            ? `nascidas antes de ${item.fim + 1}`
            : `nascidas de ${item.inicio} a ${item.fim}`
        const texto = `${quantidade(item)} com o nome ${item.nome}, ${nascimento}, no Brasil.`
        elemento.insertAdjacentHTML('beforeend', `
            <section class="detalhe-info">
                <h2>${item.periodo}</h2>
                <p>${texto}</p>
                <p class="aviso">IBGE · Censo 2010</p>
            </section>
        `)
    })
}

export default { url: '#/detalhe', aba: '#/inicio', pagina: detalhe }
