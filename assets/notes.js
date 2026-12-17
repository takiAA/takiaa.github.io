// Local annotations use a quote and its context, so small edits before a quote
// don't move the highlight to unrelated text. No HTML from storage is parsed.
const prose = document.querySelector('#prose')
const notebook = document.querySelector('#notebook')
const online = document.querySelector('#online-notes')
const url = new URL(document.querySelector('link[rel=canonical]')?.href || location.href)
const key = 'reading-notes:v1:' + url.pathname.replace(/\/(index\.html)?$/, '')
let notes = []
let persistent = true
let remote = false
let selection
let positions = []

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function button(label, action, style) {
  const node = element('button', label, style)
  node.type = 'button'
  node.onclick = action
  return node
}

const popup = element('div', '', 'quote-actions')
popup.hidden = true
popup.setAttribute('role', 'group')
popup.setAttribute('aria-label', '选中文字')
const panel = element('dialog', '', 'quote-panel')
panel.setAttribute('aria-labelledby', 'quote-title')
const status = element('div', '', 'quote-status')
status.setAttribute('role', 'status')
const counter = element('span', '', 'quote-count')
notebook.append(counter)
document.body.append(popup, panel, status)

let noticeTimer
function notify(text) {
  status.textContent = text
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => { status.textContent = '' }, 4000)
}

function load() {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]')
    if (!Array.isArray(stored) || !stored.every(n =>
      typeof n?.exact === 'string' && n.exact && typeof n.body === 'string' &&
      typeof n.prefix === 'string' && typeof n.suffix === 'string')) throw Error()
    notes = stored
  } catch {
    persistent = false
  }
  render()
}

function save(next, message) {
  notes = next
  try {
    if (persistent) localStorage.setItem(key, JSON.stringify(notes))
  } catch {
    persistent = false
  }
  panel.close()
  render()
  notify(persistent ? message : '浏览器存储不可用，更改仅保留到刷新前。')
}

function locate(text, note) {
  const { exact, prefix, suffix } = note
  let best = -1
  let score = -1
  for (let i = text.indexOf(exact); i !== -1; i = text.indexOf(exact, i + 1)) {
    let left = 0, right = 0
    while (left < prefix.length && text[i - left - 1] === prefix.at(-left - 1)) left++
    while (right < suffix.length && text[i + exact.length + right] === suffix[right]) right++
    if (left === prefix.length && right === suffix.length && i === note.start) return i
    if (left + right > score) {
      score = left + right
      best = i
    } else if (left + right === score) {
      best = -1 // If two passages are indistinguishable, keep the note in the list only.
    }
  }
  return best
}

function render() {
  prose.querySelectorAll('mark[data-quote]').forEach(mark => mark.replaceWith(...mark.childNodes))
  prose.normalize()
  counter.textContent = notes.length ? String(notes.length) : ''
  if (remote || !notes.length) return
  const text = prose.textContent
  positions = notes.map(note => locate(text, note))
  const spans = notes.map((note, i) => ({ i, start: positions[i], end: positions[i] + note.exact.length }))
    .filter(s => s.start >= 0).sort((a, b) => b.start - a.start)
  const walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  let offset = 0
  for (const node of nodes) {
    const limit = offset + node.length
    for (const span of spans) {
      const a = Math.max(0, span.start - offset)
      const b = Math.min(node.length, span.end - offset)
      if (a >= b || node.parentElement.closest('button,script,style')) continue
      if (b < node.length) node.splitText(b)
      const part = a ? node.splitText(a) : node
      const mark = element('mark')
      mark.dataset.quote = span.i
      mark.classList.toggle('has-comment', Boolean(notes[span.i].body))
      part.replaceWith(mark)
      mark.append(part)
    }
    offset = limit
  }
}

function showPanel(title, ...children) {
  const header = element('header')
  const heading = element('h2', title)
  heading.id = 'quote-title'
  const close = button('×', () => panel.close(), 'quote-close')
  close.setAttribute('aria-label', '关闭')
  header.append(heading, close)
  panel.replaceChildren(header, ...children)
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
}

function privacy() {
  return element('p', persistent ? '仅存于当前浏览器，清除站点数据后会丢失。' :
    '浏览器存储不可用，更改仅保留到刷新前。', 'quote-hint')
}

function edit(note) {
  const input = element('textarea')
  input.setAttribute('aria-label', '批注内容')
  input.placeholder = '写下你的想法…'
  input.value = note.body
  const actions = element('div', '', 'quote-row')
  if (notes.includes(note)) {
    const remove = button('删除', () => {
      remove.textContent = '确认删除'
      remove.onclick = () => save(notes.filter(n => n !== note), '已删除')
    }, 'quote-delete')
    actions.append(remove)
  }
  const submit = () => save([{ ...note, body: input.value.trim() }, ...notes.filter(n => n !== note)],
    input.value.trim() ? '已保存批注' : '已保存划线')
  actions.append(button('取消', () => panel.close()), button('保存', submit, 'quote-primary'))
  input.onkeydown = e => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit()
  }
  showPanel(notes.includes(note) ? '编辑批注' : '写批注',
    element('blockquote', note.exact), input, privacy(), actions)
  input.focus()
}

notebook.onclick = () => {
  const list = element('div', '', 'quote-list')
  if (!notes.length) list.append(element('p', '选中正文中的文字，就能划线或写批注。'))
  notes.forEach((note, i) => {
    const item = element('div', '', 'quote-item')
    const jump = button(note.exact, () => {
      panel.close()
      prose.querySelector('mark[data-quote="' + i + '"]')?.scrollIntoView({ block: 'center' })
    }, 'quote-jump')
    jump.disabled = positions[i] < 0
    jump.title = jump.disabled ? '原文已更改，暂时无法定位' : '回到原文'
    item.append(jump)
    if (note.body) item.append(element('p', note.body))
    if (jump.disabled) item.append(element('small', jump.title))
    item.append(button(note.body ? '编辑批注' : '编辑划线', () => edit(note), 'quote-edit'))
    list.append(item)
  })
  showPanel('我的批注', privacy(), list)
}

function showSelection() {
  popup.hidden = true
  const sel = getSelection()
  if (remote || panel.open || !sel?.rangeCount || sel.isCollapsed) return
  const range = sel.getRangeAt(0)
  if (!prose.contains(range.commonAncestorContainer)) return
  const exact = range.toString()
  if (!exact.trim()) return
  const before = document.createRange()
  before.selectNodeContents(prose)
  before.setEnd(range.startContainer, range.startOffset)
  const start = before.toString().length
  const end = start + exact.length
  const text = prose.textContent
  selection = { start, exact, prefix: text.slice(Math.max(0, start - 32), start),
    suffix: text.slice(end, end + 32), body: '' }
  const rect = range.getBoundingClientRect()
  if (rect.bottom < 0 || rect.top > innerHeight) return
  popup.hidden = false
  const left = rect.left + (rect.width - popup.offsetWidth) / 2
  const top = rect.top - popup.offsetHeight - 10
  popup.style.left = Math.max(8, Math.min(innerWidth - popup.offsetWidth - 8, left)) + 'px'
  popup.style.top = (top > 8 ? top : Math.min(innerHeight - popup.offsetHeight - 8, rect.bottom + 10)) + 'px'
}

function annotate(comment) {
  popup.hidden = true
  getSelection().removeAllRanges()
  const { start, exact } = selection
  const overlap = notes.find((n, i) => positions[i] >= 0 && positions[i] < start + exact.length &&
    positions[i] + n.exact.length > start)
  if (overlap) return edit(overlap)
  if (comment) edit(selection)
  else save([selection, ...notes], '已划线')
}

for (const [label, comment, path] of [
  ['划线', false, 'M3 20h18M6 14l10-10 4 4-10 10H6z'],
  ['写批注', true, 'M4 4h16v13H9l-5 4zM8 9h8M8 13h5'],
]) {
  const action = button(label, () => annotate(comment))
  action.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>')
  popup.append(action)
}
popup.onpointerdown = e => e.preventDefault()
document.addEventListener('selectionchange', showSelection)
document.addEventListener('keydown', e => { if (e.key === 'Escape') popup.hidden = true })
window.addEventListener('resize', showSelection)
window.addEventListener('scroll', () => { popup.hidden = true }, { passive: true })
prose.addEventListener('click', e => {
  const mark = e.target.closest('mark[data-quote]')
  if (mark && !mark.closest('a') && getSelection().isCollapsed) edit(notes[mark.dataset.quote])
})

// Hypothesis handles selection itself. Reloading cleanly exits its client.
function enableOnline() {
  panel.close()
  remote = true
  popup.hidden = true
  notebook.hidden = true
  online.textContent = '退出在线批注'
  online.onclick = () => location.reload()
  render()
  const script = document.createElement('script')
  const timeout = setTimeout(() => notify('在线批注加载较慢，可退出后继续使用本地批注。'), 12000)
  window.hypothesisConfig = () => ({
    openSidebar: true, showHighlights: true, onLayoutChange: () => clearTimeout(timeout),
  })
  script.src = 'https://hypothes.is/embed.js'
  script.onerror = () => {
    clearTimeout(timeout)
    remote = false
    notebook.hidden = false
    online.textContent = '在线批注'
    online.onclick = askOnline
    render()
    notify('无法连接 Hypothesis，已恢复本地批注。')
  }
  document.head.append(script)
}

function askOnline() {
  const actions = element('div', '', 'quote-row')
  actions.append(button('取消', () => panel.close()), button('开启在线批注', enableOnline, 'quote-primary'))
  showPanel('使用 Hypothesis', element('p', '开启后将加载第三方服务 Hypothesis，并暂时隐藏本地批注。'),
    element('p', '无需登录即可阅读公开评论。登录后可选中文字发表评论，选择 Only Me 则仅自己可见。'), actions)
}

online.onclick = askOnline
load()
// On a slow connection the reader can select text before this module runs.
showSelection()
