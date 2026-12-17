import {cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import { parse } from 'yaml'
import { icon } from './icons.mjs'
import { workstation } from './workstation.mjs'

const site = 'https://takiaa.github.io'
const github = 'https://github.com/'
const source = JSON.parse(readFileSync('data/projects.json', 'utf8'))
const {featured, contributions} = source
const fit = contributions.filter(p => p.stars > 100 && p.prs.some(pr => pr.mergedAt))
  .sort((a,b) => b.stars - a.stars)
const count = fit.reduce((n, p) => n + p.prs.filter(pr => pr.mergedAt).length, 0)
const md = new MarkdownIt({
  html:false, highlight(code, lang) {
    return lang && hljs.getLanguage(lang) ? hljs.highlight(code,{language:lang}).value : ''
  }
})
const esc = str => md.utils.escapeHtml(String(str))
const biography = '我做 AI 应用和开发工具，关注智能体如何调用工具、管理记忆，以及在长对话中保留关键上下文。'
const titleHome = 'takiAA · AI 应用开发与开源笔记'
const posts = readdirSync('posts').filter(f => f.endsWith('.md')).map(file => {
  const slug = file.slice(0,-3)
  const raw = readFileSync('posts/'+file,'utf8').replace(/\r\n/g,'\n')
  const parts = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!parts || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw Error('Check Markdown filename or header: '+file)
  const meta = parse(parts[1])
  if (meta.draft) return null
  if (![meta.title,meta.category,meta.summary,meta.date].every(x=>typeof x==='string' && x.trim()) ||
    !/^\d{4}-\d\d-\d\d$/.test(meta.date) || new Date(meta.date).toISOString().slice(0,10)!==meta.date)
    throw Error('Missing title, category, summary or valid YYYY-MM-DD date: '+file)
  const tokens=md.parse(parts[2], {})
  const sections=[]
  for(let i=0;i<tokens.length;i++){
    if(tokens[i].type==='heading_open' && tokens[i].tag==='h2'){
      const id='section-'+(sections.length+1)
      tokens[i].attrSet('id',id)
      sections.push({id,text:tokens[i+1].content})
    }
  }
  return {...meta,sections,path:'/learning/'+slug+'/',html:md.renderer.render(tokens,md.options,{}),
    minutes:Math.max(1,Math.ceil(parts[2].replace(/\s|\(https?:[^)]+\)/g,'').length/350))}
}).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)||b.path.localeCompare(a.path))

rmSync('dist',{recursive:true,force:true})
cpSync('assets','dist/assets',{recursive:true})
for (const font of ['space-grotesk','jetbrains-mono']){
  const base='node_modules/@fontsource-variable/'+font
  cpSync(base+'/files/'+font+'-latin-wght-normal.woff2','dist/assets/'+font+'.woff2')
  cpSync(base+'/LICENSE','dist/assets/'+font+'-license.txt')
}
writeFileSync('dist/assets/workstation.svg',workstation())
writeFileSync('dist/.nojekyll','')
function output(path,html){
  const folder='dist'+path
  mkdirSync(folder,{recursive:true})
  writeFileSync(folder+'index.html',html)
}
function layout({title,description,path,article=false,body}){
  const home=path==='/'
  return `<!doctype html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="author" content="takiAA">
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${article?'article':'website'}">
<meta property="og:url" content="${site+path}">
<meta property="og:site_name" content="takiAA">
<link rel="canonical" href="${site+path}">
<link rel="alternate" type="application/rss+xml" href="/feed.xml" title="takiAA 的学习笔记">
<link rel="icon" href="/assets/mark.svg">
<link rel="preload" href="/assets/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="/assets/site.css">
<script type="module" src="/assets/theme.js"></script>
${article?'<link rel="stylesheet" href="/assets/notes.css"><script type="module" src="/assets/notes.js"></script>':''}
</head>
<body>
<a class="skip" href="#content">跳到正文</a>
<header class="top"><div class="wrap nav">
  <a href="/" class="brand"><img src="/assets/mark.svg" width="29" height="29" alt="">takiAA</a>
  <nav aria-label="主导航">
    <a href="/" ${home?'data-home class="current"':''}>首页</a>
    <a href="/#contributions" ${home?'data-code':''}>开源贡献</a>
    <a href="/learning/" ${!home?'class="current"':''}>学习笔记</a>
  </nav>
  <div class="actions">
    <a class="gh" href="${github}takiAA" aria-label="takiAA 的 GitHub 主页">${icon('github')}<span>GitHub</span></a>
    <button id="theme" type="button" aria-label="切换主题">${icon('moon')}${icon('sun')}</button>
  </div>
</div></header>
<main id="content" class="wrap">${body}</main>
<footer class="wrap foot"><span>© ${new Date().getUTCFullYear()} takiAA</span><a href="/feed.xml">${icon('rss')} RSS</a><a href="${github}takiAA">${icon('github')} GitHub</a></footer>
</body></html>`
}
const stars = n=>`<span class="stars" title="${n.toLocaleString('en-US')} GitHub stars">${icon('star')}${n.toLocaleString('en-US')}</span>`
const profile = `<section class="hero">
  <div class="intro">
    <div class="eyebrow"><span class="prompt">~/</span> hello, world</div>
    <h1>takiAA<span class="cursor" aria-hidden="true"></span></h1>
    <p>${biography}</p>
    <div class="stack"><span>Python</span><span>Go</span><span>TypeScript</span></div>
  </div>
  <div class="illustration"><img src="/assets/workstation.svg" width="392" height="280" alt="" fetchpriority="high"></div>
</section>`
function feature(p){
  return `<section class="featured" aria-label="个人代表项目">
    <div class="headline">${icon('folder')}<h2>个人项目</h2><span>FEATURED</span></div>
    <a class="feature" href="${github+p.repo}">
      <div class="project-logo"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.3 8.4 8.6 11.5h-6.8l-5.3-7L5 21.9H1.9l7.8-8.8L1.4 2h7l4.8 6.3zm-1.2 17.9h1.9L7.4 3.8H5.3z"/></svg></div>
      <div class="feature-copy"><div class="project-heading"><h3>${esc(p.repo.split('/')[1])}</h3>${stars(p.stars)}</div>
      <p>${esc(p.description)}</p></div>
      <div class="repo-action">${icon('github')} 查看仓库</div>
    </a>
  </section>`
}
function project(p){
  const slug=p.repo.split('/')[1].toLowerCase()
  const url=github+p.repo
  const note=posts.find(post=>post.project===p.repo)
  return `<article class="project">
  <div class="project-heading"><a class="project-name" href="${url}"><img src="/assets/${slug}.${slug==='nanobot'?'jpg':'png'}" width="32" height="32" loading="lazy" alt=""><h3>${esc(p.name)}</h3></a>
  ${stars(p.stars)}</div>
  <p class="about">${esc(p.description)}</p>
  <p class="work">${esc(p.contribution)}</p>
  <div class="pulls">${p.prs.filter(pr=>pr.mergedAt).map(pr=>`<a href="${url}/pull/${pr.number}" title="${esc(pr.title)}" aria-label="${esc(p.name)} 已合并 PR #${pr.number}">${icon('merge')}#${pr.number}</a>`).join('')}
  ${note?`<a class="case" href="${note.path}" title="${esc(note.title)}">${icon('book')}技术笔记</a>`:''}</div>
  </article>`
}
function listing(items) {
  return items.map(p=>`<a class="entry" href="${p.path}">
    <div class="entry-meta"><time datetime="${p.date}">${p.date.replaceAll('-','.')}</time><span>${esc(p.category)}</span></div>
    <div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></div>
    <span class="duration">${icon('time')}${p.minutes} 分钟</span>
  </a>`).join('')
}
output('/',layout({title:titleHome,description:biography,path:'/',body:
  profile+feature(featured)+`
  <section id="contributions">
    <div class="headline">${icon('merge')}<h2>开源贡献</h2><span>${fit.length} 个项目 · ${count} 个已合并 PR</span></div>
    <div class="project-grid">${fit.map(project).join('')}</div>
    <div class="refreshed">GitHub 星数统计于 ${source.date.replaceAll('-','.')}</div>
  </section>
  <section class="recent">
    <div class="headline">${icon('book')}<h2>我最近在学什么</h2><a href="/learning/">全部笔记</a></div>
    ${listing(posts.slice(0,3))}
  </section>`}))
output('/learning/',layout({title:'我最近在学什么 · takiAA',description:'takiAA 的技术笔记，记录读过的文章、论文和开源项目。',path:'/learning/',body:`
  <div class="notes-head"><div class="eyebrow">~/ learning</div><h1>我最近在学什么</h1>
  <p>从文章、论文和开源项目里，记下值得再看一遍的细节。</p></div>
  <div class="archive">${listing(posts)}</div>`}))
for(const p of posts){
  const toc=p.sections.map(s=>`<a href="#${s.id}">${esc(s.text)}</a>`).join('')
  output(p.path, layout({title:p.title+' · takiAA',description:p.summary,path:p.path,article:true,body:`
  <div class="reader">
    <article class="post">
      <a href="/learning/" class="eyebrow">~/ learning</a>
      <h1>${esc(p.title)}</h1>
      <div class="post-meta"><strong>takiAA</strong> · <time datetime="${p.date}">${p.date.replaceAll('-','.')}</time> · ${esc(p.category)} · ${p.minutes} 分钟</div>
      <div class="note-tools"><button type="button" id="notebook">${icon('note')}我的批注</button>
      <button type="button" id="online-notes">${icon('chat')}在线批注</button><span>选中正文即可划线或写批注</span></div>
      <div id="prose">${p.html}</div>
      <a class="back" href="/learning/">返回全部笔记</a>
    </article>
    ${toc?'<aside class="toc"><h2>文章目录</h2>'+toc+'</aside>':''}
  </div>`}))
}
writeFileSync('dist/feed.xml',`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>takiAA · 我最近在学什么</title><link>${site}/learning/</link><description>工程实践与开源笔记</description><language>zh-CN</language>
${posts.map(p=>`<item><title>${esc(p.title)}</title><link>${site+p.path}</link><guid>${site+p.path}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.summary)}</description></item>`).join('\n')}
</channel></rss>`)
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/learning/',...posts.map(p=>p.path)].map(path=>'<url><loc>'+site+path+'</loc></url>').join('')+'</urlset>')
console.log(`Built ${posts.length} posts, ${fit.length} projects and ${count} merged PRs`)
