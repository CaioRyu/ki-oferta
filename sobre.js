import './sobre.css'
import { API_URL } from '../../servicos/api.js'
import { ultimaAtualizacao } from '../../servicos/cache.js'
import { formatarDataHora } from '../../util/formatos.js'

function sobre(app) {
    const data = ultimaAtualizacao()
    app.innerHTML = `
        <section class="pagina sobre">
            <h1>Sobre</h1>
            <p>Os dados vêm da API de Nomes do IBGE e têm como base o Censo Demográfico de 2010.</p>
            <p>As contagens mostram quantas pessoas recenseadas com o nome nasceram em cada período.
                O IBGE pode omitir nomes e períodos com baixa frequência.</p>
            <a href="${API_URL}/maria" target="_blank" rel="noopener noreferrer">Ver exemplo na API de Nomes do IBGE</a>
            <p>${data ? `Última consulta atualizada em ${formatarDataHora(data)}.` : 'Nenhuma consulta atualizada neste aparelho.'}</p>
        </section>
    `
}

export default { url: '#/sobre', label: 'Sobre', icon: 'info', pagina: sobre }
