import { Preferences } from '@capacitor/preferences'

const chave = 'favoritos-nomes'

export async function listarFavoritos() {
    const { value } = await Preferences.get({ key: chave })
    return value ? JSON.parse(value) : []
}

export async function alternarFavorito(item) {
    const favoritos = await listarFavoritos()
    const salvo = favoritos.some(favorito => favorito.id === item.id)
    const atualizados = salvo ? favoritos.filter(favorito => favorito.id !== item.id) : [...favoritos, item]
    await Preferences.set({ key: chave, value: JSON.stringify(atualizados) })
    return !salvo
}
