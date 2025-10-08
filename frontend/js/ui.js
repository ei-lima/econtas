export function showMessage(text, type = 'is-info', timeout = 3000) {
  let container = document.getElementById('ui-messages')
  if (!container) {
    container = document.createElement('div')
    container.id = 'ui-messages'
    container.style.position = 'fixed'
    container.style.top = '1rem'
    container.style.right = '1rem'
    container.style.zIndex = 9999
    document.body.appendChild(container)
  }
  const box = document.createElement('div')
  box.className = `notification ${type}`
  box.style.marginBottom = '0.5rem'
  box.textContent = text
  container.appendChild(box)
  if (timeout) setTimeout(() => box.remove(), timeout)
  return box
}

export function confirmAction(message) {
  return confirm(message)
}

export function setLoading(button, loading = true) {
  if (!button) return
  button.disabled = loading
  if (loading) {
    button.dataset.orig = button.textContent
    button.textContent = 'Aguarde...'
  } else {
    if (button.dataset.orig) button.textContent = button.dataset.orig
  }
}

export function renderBreadcrumbs(containerId = 'breadcrumb', items = []) {
  const container = document.getElementById(containerId)
  if (!container) return
  // limpar
  container.innerHTML = ''
  const nav = document.createElement('nav')
  nav.className = 'breadcrumb'
  nav.setAttribute('aria-label', 'breadcrumbs')
  const ul = document.createElement('ul')
  items.forEach((it, idx) => {
    const li = document.createElement('li')
    if (it.href && idx !== items.length - 1) {
      const a = document.createElement('a')
      a.href = it.href
      a.textContent = it.label
      li.appendChild(a)
    } else {
      li.className = 'is-active'
      const span = document.createElement('a')
      span.setAttribute('aria-current', 'page')
      span.textContent = it.label
      li.appendChild(span)
    }
    ul.appendChild(li)
  })
  nav.appendChild(ul)
  container.appendChild(nav)
}
