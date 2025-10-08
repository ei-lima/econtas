// Use paths relativos para permitir servir frontend e backend a partir do mesmo host
const API_BASE = ''

async function fetchJSON(path, opts) {
  const res = await fetch(API_BASE + path, opts)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function getContas() { return fetchJSON('/contas') }
export async function createConta(data) { return fetchJSON('/contas', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) }) }
export async function updateConta(id, data) { return fetchJSON('/contas/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) }) }
export async function deleteConta(id) { return fetchJSON('/contas/' + id, { method: 'DELETE' }) }

export async function getLancamentos(mes) { return fetchJSON('/lancamentos/' + encodeURIComponent(mes)) }
export async function createLancamento(data) { return fetchJSON('/lancamentos', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) }) }
export async function getResumo(params) {
  const qs = new URLSearchParams(params).toString()
  return fetchJSON('/lancamentos/resumo?' + qs)
}
