const inteiro = new Intl.NumberFormat('pt-BR')
const hora = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })
const dataHora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

export function quantidade(item) {
    return `${inteiro.format(item.quantidade)} ${item.quantidade === 1 ? 'pessoa' : 'pessoas'}`
}

export function formatarHora(data) {
    return hora.format(new Date(data)).replace(':', 'h')
}

export function formatarDataHora(data) {
    return dataHora.format(new Date(data))
}
