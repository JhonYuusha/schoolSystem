export const loadData = (key, fallback) => {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch (e) {
    console.error("Erro ao carregar dados do LocalStorage:", e)
    return fallback
  }
}

export const saveData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error("Erro ao salvar dados no LocalStorage:", e)
  }
}
