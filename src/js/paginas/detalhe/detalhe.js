import './detalhe.css'
import { Share } from '@capacitor/share'
import { alternarFavorito, listarFavoritos } from '../../servicos/favoritos.js'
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
            <div class="detalhe-acoes">
                <button class="botao" id="botao-favorito" type="button" disabled>Salvar favorito</button>
                <button class="botao" id="botao-share" type="button">Compartilhar</button>
            </div>
            <p class="aviso" id="detalhe-aviso" role="status"></p>
        `)
        ativarAcoes(elemento, item, texto)
    })
}

async function ativarAcoes(elemento, item, texto) {
    const favorito = elemento.querySelector('#botao-favorito')
    const aviso = elemento.querySelector('#detalhe-aviso')
    const atualizarBotao = salvo => {
        favorito.textContent = salvo ? 'Remover favorito' : 'Salvar favorito'
    }

    elemento.querySelector('#botao-share').addEventListener('click', async () => {
        aviso.textContent = ''
        try {
            const { value } = await Share.canShare()
            if (!value) {
                aviso.textContent = 'Compartilhamento indisponível neste navegador.'
                return
            }
            await Share.share({ title: 'Meu nome é comum?', text: `${texto} Dados do IBGE, Censo 2010.` })
        } catch (erro) {
            if (!/cancel/i.test(erro.message)) aviso.textContent = 'Não foi possível compartilhar.'
        }
    })

    favorito.addEventListener('click', async () => {
        favorito.disabled = true
        aviso.textContent = ''
        try {
            const salvo = await alternarFavorito(item)
            atualizarBotao(salvo)
        } catch {
            aviso.textContent = 'Não foi possível alterar o favorito.'
        } finally {
            favorito.disabled = false
        }
    })

    try {
        const favoritos = await listarFavoritos()
        atualizarBotao(favoritos.some(salvo => salvo.id === item.id))
        favorito.disabled = false
    } catch {
        aviso.textContent = 'Não foi possível ler os favoritos.'
    }
}

export default { url: '#/detalhe', aba: '#/inicio', pagina: detalhe }
