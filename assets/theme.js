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
const home = document.querySelector('a[data-home]')
const code = document.querySelector('a[data-code]')
if (home && code) {
  const update = () => {
    const section = document.getElementById('contributions')
    const reading = window.scrollY + innerHeight >= document.body.offsetHeight - 2
    const active = section.getBoundingClientRect().top <= 120 && !reading
    code.classList.toggle('current', active)
    home.classList.toggle('current', !active && !reading)
  }
  window.addEventListener('scroll', update, {passive: true})
  update()
}
