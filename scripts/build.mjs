import {cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import { parse } from 'yaml'
import { icon } from './icons.mjs'

const site = 'https://takiaa.github.io'
const github = 'https://github.com/'
const source = JSON.parse(readFileSync('data/projects.json', 'utf8'))
const {featured, contributions} = source
// An integrated PR keeps its own number and links to the maintainer's merge.
function accepted(pr) {
  if (pr.mergedAt) return true
  return Boolean(pr.via?.mergedAt && pr.via.number && pr.via.evidence && pr.via.commit)
}
const fit = contributions.filter(p=>p.stars>100)
  .map(p=>({...p,prs:p.prs.filter(accepted)})).filter(p=>p.prs.length)
  .sort((a,b)=>b.stars-a.stars)
const count = fit.reduce((n,p)=>n+p.prs.length,0)
const md = new MarkdownIt({
  html:false, highlight(code, lang) {
    return lang && hljs.getLanguage(lang) ? hljs.highlight(code,{language:lang}).value : ''
  }
})
const esc = str => md.utils.escapeHtml(String(str))
const biography = '我做 AI 开发工具，研究 Agent 的记忆与上下文。'
const titleHome = 'takiAA · 开源与笔记'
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
for (const font of ['space-grotesk','jetbrains-mono','caveat']){
  const base='node_modules/@fontsource-variable/'+font
  cpSync(base+'/files/'+font+'-latin-wght-normal.woff2','dist/assets/'+font+'.woff2')
  cpSync(base+'/LICENSE','dist/assets/'+font+'-license.txt')
}
writeFileSync('dist/.nojekyll','')
// Keep the cat dark while lightening its pen outline on dark backgrounds.
for (const name of ['cat','mark']) {
  const drawing=readFileSync('assets/'+name+'.svg','utf8')
  const outlined=drawing.replace(/stroke="#(252723|242521)"/g,'stroke="#eee9d8"')
    .replace('stroke-width="2.8"','stroke-width="2.1"')
    .replace('stroke-width="2" stroke-linecap','stroke-width="1.45" stroke-linecap')
  writeFileSync('dist/assets/'+name+'-dark.svg',outlined)
}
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
<link rel="preload" href="/assets/caveat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="/assets/site.css">
<script type="module" src="/assets/theme.js"></script>
${article?'<link rel="stylesheet" href="/assets/notes.css"><script type="module" src="/assets/notes.js"></script>':''}
</head>
<body>
<a class="skip" href="#content">跳到正文</a>
<header class="top"><div class="wrap nav">
  <a href="/" class="brand"><img src="/assets/mark.svg" width="34" height="33" alt="">takiAA</a>
  <nav aria-label="主导航">
    <a href="/" ${home?'data-home class="current"':''}>首页</a>
    <a href="/#contributions" ${home?'data-code':''}>开源贡献</a>
    <a href="/learning/" ${!home?'class="current"':''}>学习笔记</a>
  </nav>
  <div class="actions">
    <a class="gh" href="${github}takiAA" aria-label="takiAA 的 GitHub 主页">${icon('github')}</a>
    <button id="theme" type="button" aria-label="切换主题">${icon('moon')}${icon('sun')}</button>
  </div>
</div></header>
<main id="content" class="wrap">${body}</main>
<footer class="wrap foot"><span>© ${new Date().getUTCFullYear()} takiAA</span><a href="/feed.xml">${icon('rss')} RSS</a><a href="${github}takiAA">${icon('github')} GitHub</a></footer>
</body></html>`
}
const stars = n => `<span class="stars" title="${n.toLocaleString('en-US')} GitHub stars · ${source.date}">${icon('star')}${n.toLocaleString('en-US')}</span>`
const profile = `<section class="hero">
  <div class="intro">
    <h1><span>Hi, I’m </span><b>takiAA<svg viewBox="0 0 225 20" aria-hidden="true"><path d="M3 14Q77-4 220 5 149 6 9 19Z" fill="currentColor"/><path d="M5 16Q118 1 223 7M28 18Q141 7 189 12" stroke="currentColor" stroke-width="2.7" fill="none" stroke-linecap="round"/></svg></b></h1>
    <p>${biography}</p>
    <div class="stack">Python <i>·</i> Go <i>·</i> TypeScript</div>
  </div>
  <img class="drawing" src="/assets/cat.svg" width="440" height="246" alt="" fetchpriority="high">
</section>`
function feature(p){
  return `<section aria-label="我的项目">
    <a class="feature" href="${github+p.repo}">
      <svg class="folder-sketch" viewBox="0 0 54 44" aria-hidden="true" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6">
      <path fill="var(--paper)" d="m6 38-2-30q-1-4 3-4l14-1 5 6q16-1 20 0l-1 30z"/>
      <path fill="var(--brush)" d="M6 39 8 14q21 0 42-1l-4 25q-11 2-40 1Z"/>
      <path fill="none" d="m23 22-5 4 5 4m10-9 5 4-5 5m-3-11-4 13" stroke-width="2.2"/></svg>
      <div><span class="kicker">个人项目</span><div class="project-name"><h2>${esc(p.repo.split('/')[1])}</h2>${stars(p.stars)}</div></div>
      <p>${esc(p.description)}</p>${icon('arrow')}
    </a>
  </section>`
}
function prLink(pr,url){
  const original = `<a class="origin" href="${url}/pull/${pr.number}" title="${esc(pr.title)}">${icon(pr.via?'branch':'merge')}#${pr.number}</a>`
  if (!pr.via) return original
  return `<span class="via">${original} 由 <a href="${url}/pull/${pr.via.number}">#${pr.via.number}</a> 合入</span>
    <a class="evidence" href="${esc(pr.via.evidence)}">维护者说明${icon('arrow')}</a>`
}
function project(p){
  const url=github+p.repo
  const note=posts.find(post=>post.project===p.repo)
  return `<details class="project">
    <summary>
      <span class="project-name">${esc(p.name)}</span>
      ${stars(p.stars)}
      <span class="work">${esc(p.contribution)}</span>
      ${icon('plus')}
    </summary>
    <div class="detail">
      <div class="about"><a href="${url}">${esc(p.repo)} ${icon('arrow')}</a>
        <p>${esc(p.description)}</p></div>
      <div class="proof"><p>${esc(p.detail)}</p>
        <div class="pulls">${p.prs.map(pr=>prLink(pr,url)).join('')}
        ${note?`<a class="case" href="${note.path}" title="${esc(note.title)}">${icon('book')}技术笔记</a>`:''}</div>
      </div>
    </div>
  </details>`
}
function listing(items) {
  return items.map(p=>`<a class="entry" href="${p.path}">
    <time datetime="${p.date}">${p.date.replaceAll('-','.')}</time>
    <h3>${esc(p.title)}</h3><span>${esc(p.category)}</span>${icon('arrow')}
  </a>`).join('')
}
output('/',layout({title:titleHome,description:biography,path:'/',body:
  profile+feature(featured)+`
  <section id="contributions">
    <div class="headline"><h2>开源贡献</h2><span title="GitHub 星数统计于 ${source.date}">${fit.length} 个项目 · ${count} 项贡献</span></div>
    ${fit.map(project).join('')}
  </section>
  <section class="recent">
    <div class="headline"><h2>我最近在学什么</h2><a href="/learning/">全部笔记${icon('arrow')}</a></div>
    ${listing(posts.slice(0,3))}
  </section>`}))
output('/learning/',layout({title:'我最近在学什么 · takiAA',description:'takiAA 的技术笔记，记录读过的文章、论文和开源项目。',path:'/learning/',body:`
  <div class="notes-head"><h1>我最近在学什么</h1>${icon('sketch')}</div>
  <div class="archive">${listing(posts)}</div>`}))
for(const p of posts){
  const toc=p.sections.map(s=>`<a href="#${s.id}">${esc(s.text)}</a>`).join('')
  output(p.path, layout({title:p.title+' · takiAA',description:p.summary,path:p.path,article:true,body:`
  <div class="reader">
    <article class="post">
      <a href="/learning/" class="eyebrow">← 学习笔记</a>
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
console.log(`Built ${posts.length} posts, ${fit.length} projects and ${count} accepted contributions`)
