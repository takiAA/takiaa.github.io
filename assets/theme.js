const switcher = document.getElementById('theme')
const root = document.documentElement
function setTheme(mode) {
  root.dataset.theme = mode
  switcher.setAttribute('aria-label', mode === 'dark' ? '切换至浅色' : '切换至深色')
  switcher.title = switcher.getAttribute('aria-label')
}
setTheme(root.dataset.theme)
switcher.onclick = () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark')
  try { localStorage.setItem('theme', root.dataset.theme) } catch {}
}
const home = document.querySelector('[data-home]')
const code = document.querySelector('[data-code]')
if (home && code) {
  const section = document.getElementById('contributions')
  const update = () => {
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    const active = section.getBoundingClientRect().top <= 130 || (atEnd && window.scrollY > 0)
    code.classList.toggle('current', active)
    home.classList.toggle('current', !active)
  }
  window.addEventListener('scroll', update, {passive: true})
  window.addEventListener('resize', update)
  update()
}
