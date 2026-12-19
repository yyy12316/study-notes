'use strict';
const $ = s => document.querySelector(s);
const { notes, files, repo, branch } = window.library;
const base = 'https://github.com/' + repo;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[ch]);
const pathURL = path => path.split('/').map(encodeURIComponent).join('/');
const paths = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  left: 'M20 12H4m6 6-6-6 6-6',
  next: 'm9 6 6 6-6 6',
  external: 'M6 18 18 6M7 6h11v11',
  moon: 'M20.8 14.4A9.2 9.2 0 0 1 9.6 3.2 9.2 9.2 0 1 0 20.8 14.4Z',
  sun: 'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20',
  upload: 'M12 15V3M7 8l5-5 5 5M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
  search: 'M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 1 0 15 0ZM16 16l5 5',
  close: 'M6 6l12 12M18 6 6 18',
  notes: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  folder: 'M2 7V5q0-2 2-2h5l3 3h8q2 0 2 2v10q0 2-2 2H4q-2 0-2-2ZM2 10h20',
  date: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M7 3v4m10-4v4',
  pen: 'm4 16 12-12q1.5-1.5 3 0l1 1q1.5 1.5 0 3L8 20l-5 1Zm10-10 4 4M4 16l4 4',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  git: 'M6 4v11m0 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 0q0 9-9 9',
  md: 'M3 5h18q2 0 2 2v10q0 2-2 2H3q-2 0-2-2V7q0-2 2-2ZM5 15V9l3 3 3-3v6m6-6v6m-2.5-2.5 2.5 2.5 2.5-2.5',
  layout: 'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9h18M10 9v12',
  document: 'M5 3q0-1 1-1h8l5 5v14q0 1-1 1H6q-1 0-1-1ZM14 2v6h5M9 12h6m-6 4h6'
};
function icon(name, size=20) {
  const attr = `class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"`;
  if (name === 'github') return `<svg ${attr} fill="currentColor"><path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.79-.25.79-.56v-2.15c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.17.09 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.74.4-1.25.74-1.54-2.57-.29-5.28-1.29-5.28-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.77 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.6.23 2.79.11 3.08.74.81 1.19 1.84 1.19 3.11 0 4.46-2.71 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.14c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>`;
  if (name === 'python') return `<svg ${attr}><g fill="#4279a2"><path id="py" d="M12 1c-5 0-5.4 1.4-5.4 3.4V6h5.5v1H4.9C2.6 7 1 8.8 1 12c0 3.4 1.5 5.5 3.9 5.5h1v-2.4a4 4 0 0 1 4-4H14c2 0 3.4-1.5 3.4-3.5V4.4C17.4 2.3 16 1 12 1Z"/><circle cx="9.3" cy="3.7" r="1" fill="white"/></g><g transform="rotate(180 12 12)" fill="#f0b536"><use href="#py"/><circle cx="9.3" cy="3.7" r="1" fill="white"/></g></svg>`;
  return `<svg ${attr} fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
$('#year').textContent = new Date().getFullYear();
function theme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('#theme').title = dark ? '切换浅色模式' : '切换深色模式';
  $('#theme').setAttribute('aria-label', $('#theme').title);
}
let initial;
try { initial = localStorage.getItem('desk-theme') } catch {}
theme(initial === 'dark');
$('#theme').onclick = () => {
  theme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('desk-theme',document.documentElement.dataset.theme) } catch {}
};

const dialog = $('#publish');
$('#upload').onclick = () => dialog.showModal();
dialog.querySelector('button').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
$('#destinations').innerHTML = [
  ['pen','写一篇笔记','在 GitHub 编辑，以 .md 结尾命名', `new/${branch}/notes`],
  ['notes','上传学习笔记','Markdown 或纯文本文件，支持多选',`upload/${branch}/notes`],
  ['folder','上传资源','PDF、图片、压缩包等文件',`upload/${branch}/resources`]
].map(([key,title,desc,url])=> `<a href="${base}/${url}" target="_blank" rel="noopener">${icon(key,24)}<div><b>${title}</b><small>${desc}</small></div>${icon('external',18)}</a>`).join('');

const input = $('#query');
const search = $('.search');
const view = $('#views');
let page = 'home', filter = '', previousList = '#notes';
const categories = [
  [/python/i, 'python','blue'], [/git\b/i,'git','orange'], [/markdown/i,'md','violet'],
  [/css|html|前端/i,'layout','mint'], [/编程|java|代码/i,'code','blue']
];
function noteCard(n) {
  const [,key,tint] = categories.find(([rx])=>rx.test(n.tag+' '+n.title)) || [null, 'pen','gold'];
  return `<a class="note card" href="#note/${encodeURIComponent(n.path)}">
    <span class="tile ${tint}">${icon(key,30)}</span>
    <div><h3>${esc(n.title)}</h3>
    <div class="meta"><span class="tag ${tint}">${esc(n.tag)}</span><span>${icon('date',14)}<time>${n.date}</time></span></div></div>${icon('next',18)}</a>`;
}
function fileCard(f) {
  const color = ({PDF:'red',MD:'blue',DOCX:'blue',ZIP:'gold',XLSX:'mint',CSV:'mint',TXT:'violet'})[f.ext] || 'mint';
  const size = f.bytes < 1024 ? f.bytes+' B' : f.bytes < 1048576 ? Math.ceil(f.bytes/1024)+' KB' : (f.bytes/1048576).toFixed(1)+' MB';
  return `<a class="file" href="${esc(pathURL(f.path))}" download aria-label="下载 ${esc(f.title)} ${esc(f.ext)}" title="${esc(f.path)}">
    <span class="sheet ${color}"><svg viewBox="0 0 36 42" aria-hidden="true"><path d="M7 2h13l10 10v25q0 3-3 3H7q-3 0-3-3V5q0-3 3-3Z" fill="currentColor" opacity=".12"/><path d="M20 2v8q0 3 3 3h7" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M4 21V5q0-3 3-3h13l10 10v25q0 3-3 3H7q-3 0-3-3v-2" stroke="currentColor" stroke-width="1.6" fill="none"/></svg><strong>${esc(f.ext.length<=4?f.ext:'FILE')}</strong></span>
    <div><h3>${esc(f.title)}</h3><small>${esc(f.ext)}<i></i>${size}</small></div>
    <span class="down">${icon('download',18)}</span></a>`;
}
function group(kind, entries, home, limited) {
  const isNote = kind === 'notes', label = isNote ? '学习笔记':'资源库';
  const title = home && isNote ? '最近笔记' : label;
  return `<section class="group">
    ${home ? `<div class="groupTop"><h2>${icon(isNote?'notes':'folder',24)}${title}</h2>
    <a href="#${kind}">${limited?'查看全部':'更多筛选'} ${icon('arrow',16)}</a></div>`:''}
    <div class="${isNote?'notesList':'fileList card'}">${entries.length ? entries.map(isNote?noteCard:fileCard).join('') : `<p class="empty">暂无匹配的${isNote?'笔记':'资源'}</p>`}</div></section>`;
}
function update() {
  const term = input.value.trim().toLocaleLowerCase();
  const match = str => str.toLocaleLowerCase().includes(term);
  const ns = notes.filter(n => (!filter || n.tag===filter) && match([n.title,n.tag,n.text,n.path].join(' ')));
  const fs = files.filter(f => (!filter || f.ext===filter) && match(f.path));
  $('#erase').hidden = !input.value;
  $('kbd').hidden = !!input.value;
  const home = page==='home', limited = home && !term;
  view.className = home?'overview':page;
  const count = (page==='resources'?0:ns.length) + (page==='notes'?0:fs.length);
  $('#message').textContent = `共找到 ${count} 项内容`;
  view.innerHTML = (page==='resources'?'':group('notes',limited?ns.slice(0,4):ns,home,limited)) +
    (page==='notes'?'':group('resources',limited?fs.slice(0,5):fs,home,limited));
  if (count === 0) {
    view.className = 'nothing';
    view.innerHTML=`${icon('search',35)}<h2>没有找到匹配的内容</h2><p>试试其他关键词，或清除当前筛选。</p><button>清除筛选</button>`;
    view.querySelector('button').onclick = () => { input.value=''; filter=''; list(); input.focus() };
  }
}
function list() {
  const home = page === 'home', isNote = page === 'notes';
  $('#intro').hidden = !home;
  $('#shelf').hidden = home;
  $(home?'#searchHome':'#searchLibrary').append(search);
  search.hidden = false;
  const label = home?'笔记和资源':isNote?'学习笔记':'资源';
  input.placeholder = '搜索'+label+'...';
  input.setAttribute('aria-label','搜索'+label);
  if (!home) {
    const heading = isNote?'学习笔记':'资源库';
    $('.libraryTop h1').textContent = heading;
    document.title = heading+' · YYY 的书桌';
    const tags = ['', ...new Set(isNote?notes.map(n=>n.tag):files.map(f=>f.ext))];
    $('.filters').innerHTML = tags.map(t=> `<button aria-pressed="${filter===t}">${esc(t||'全部')}</button>`).join('');
    document.querySelectorAll('.filters button').forEach((btn,i)=>{
      btn.onclick = () => {
        filter = tags[i];
        document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed', b===btn));
        update();
      };
    });
  }
  update();
}
const md = window.markdownit({html:false,linkify:true,breaks:true});
const safeLink = md.validateLink;
md.validateLink = link => safeLink(link) && !/^(?!https?:|mailto:)[a-z][a-z\d+.-]*:/i.test(link);
function article(n) {
  view.className = 'reading';
  const back = `<a class="return" href="${previousList}">${icon('left',18)}返回${previousList==='#home'?'首页':'笔记列表'}</a>`;
  if (!n) { view.innerHTML = back+'<h2>没有找到这篇笔记</h2>'; return }
  document.title = n.title+' · YYY 的书桌';
  const body = n.plain ? `<pre class="plain">${esc(n.text)}</pre>` : md.render(n.text);
  view.innerHTML = `<div class="readerTop">${back}<a href="${esc(pathURL(n.path))}" download>${icon('download',17)}下载原文</a></div>
    <article class="card"><h1>${esc(n.title)}</h1><div class="meta"><span class="tag mint">${esc(n.tag)}</span><span>${icon('date',15)}${n.date}</span></div><div class="prose">${body}</div></article>`;
  const origin = new URL(pathURL(n.path), location.href);
  view.querySelectorAll('.prose a,.prose img').forEach(node=>{
    const attr = node.tagName==='A'?'href':'src';
    const raw = node.getAttribute(attr);
    if (raw.startsWith('#')) { node.removeAttribute(attr); return }
    try {
      const url = new URL(raw, origin);
      if (!['https:','http:','mailto:'].includes(url.protocol) && !(url.protocol==='file:' && !/^(?:[a-z]+:|[/\\])/i.test(raw))) throw Error();
      const target = notes.find(o=>new URL(pathURL(o.path),location.href).href===url.href);
      if (target && attr==='href') node.href = '#note/'+encodeURIComponent(target.path);
      else {
        node.setAttribute(attr,url.href);
        if (attr==='href') {node.target='_blank';node.rel='noopener noreferrer'}
      }
    } catch { node.removeAttribute(attr) }
  });
}
function route() {
  const hash = location.hash.slice(1);
  const next = hash.startsWith('note/')?'note':['notes','resources','about'].includes(hash)?hash:'home';
  if (hash === 'main') { $('#main').focus(); return }
  if (page==='notes'||page==='home') previousList = '#'+page;
  if (page !== 'note' && next !== 'note') { filter = ''; if (page!=='home') input.value='' }
  if (page==='note' && '#'+next !== previousList) {filter='';input.value=''}
  page = next;
  document.title = 'YYY 的书桌 · 学习笔记与资源';
  document.querySelectorAll('nav a').forEach(a=>{
    if (a.hash==='#'+(page==='note'?'notes':page)) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  $('#intro').hidden = $('#shelf').hidden = search.hidden = true;
  if (page==='note') {
    article(notes.find(n=>'note/'+encodeURIComponent(n.path) === hash));
  } else if (page==='about') {
    document.title = '关于我 · YYY 的书桌';
    view.className = 'reading';
    view.innerHTML = `<article class="card about"><img src="assets/desk.webp" alt=""><h1>你好，我是 YYY</h1><p>这是我的线上书桌。我把编程时碰到的问题、读书时记下的要点，还有反复用到的模板放在这里。</p><p>你可以在<a href="#notes">学习笔记</a>里按主题阅读，也可以去<a href="#resources">资源库</a>下载资料。</p><a class="return" href="https://github.com/${repo.split('/')[0]}" target="_blank" rel="noopener">${icon('github')}我的 GitHub ${icon('external',16)}</a></article>`;
  } else list();
  window.scrollTo(0,0);
}
input.addEventListener('input', update);
$('#erase').onclick = () => {input.value=''; update();input.focus()};
document.addEventListener('keydown', e=>{
  if (dialog.open || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
  if (e.key==='/' && document.activeElement!==input && !search.hidden) { e.preventDefault(); input.focus() }
  if (e.key==='Escape' && document.activeElement===input) { input.value=''; update(); input.blur() }
});
window.addEventListener('hashchange',route);
route();
