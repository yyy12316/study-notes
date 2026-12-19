/** Rebuild the offline index, or stage the Pages artifact with --publish. No npm install needed. */
import { readFileSync, readdirSync, writeFileSync, statSync, cpSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
process.chdir(dirname(fileURLToPath(import.meta.url)));
const publish = process.argv.includes('--publish');
const repo = process.env.GITHUB_REPOSITORY || 'yyy12316/study-notes';
const branch = 'main';
const notes = [], files = [], paths = [];
function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const item of readdirSync(dir,{withFileTypes:true})) {
    if (item.name.startsWith('.') || /^(?:Thumbs\.db|desktop\.ini)$/i.test(item.name)) continue;
    const path = dir + '/' + item.name;
    if (item.isDirectory()) yield* walk(path);
    else if (item.isFile()) yield path;
  }
}
function modified(path) {
  if (publish) {
    try {
      const ts = execFileSync('git',['log','-1','--format=%ct','--',path],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
      if (ts) return Number(ts)*1000;
    } catch { /* e.g. building a downloaded archive */ }
  }
  return statSync(path).mtimeMs;
}
const day = ms => new Date(ms + 8*3600*1000).toISOString().slice(0,10);
const nameOf = path => basename(path,extname(path)).replace(/^\d{4}-\d\d-\d\d[-_ ]/, '').replaceAll('_',' ');
for (const path of walk('security/notes')) {
  if (!/\.(md|markdown|txt)$/i.test(path)) {
    if (/\.(jpe?g|webp|png|gif|avif)$/i.test(path)) paths.push(path);
    continue;
  }
  const plain = /\.txt$/i.test(path);
  let text = readFileSync(path,'utf8').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  const meta = {};
  if (!plain) {
    const header = text.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
    if (header) {
      for (const row of header[1].split('\n')) {
        const field = row.match(/^(title|tag|date):\s*(.+?)\s*$/);
        if (field) meta[field[1]] = field[2].replace(/^(['"])(.*)\1$/,'$2');
      }
      text = text.slice(header[0].length);
    }
  }
  const h1 = !plain && text.match(/^\s*#\s+([^\n]+)\n?/);
  const title = meta.title || (h1 && h1[1].trim()) || nameOf(path);
  if (h1 && h1[1].trim()===title) text = text.slice(h1[0].length);
  const updated = modified(path);
  const date = /^\d{4}-\d\d-\d\d$/.test(meta.date) ? meta.date : day(updated);
  const tag = meta.tag || (path.split('/').length>3 ? basename(dirname(path)) : '安全随笔');
  notes.push({path,title,tag,date,text,plain,updated});
  paths.push(path);
}
for (const path of walk('security/resources')) {
  const ext = extname(path).slice(1).toUpperCase() || 'FILE';
  const title = nameOf(path);
  files.push({path,title,ext,bytes:statSync(path).size,updated:modified(path)});
  paths.push(path);
}
notes.sort((a,b)=>b.date.localeCompare(a.date)||b.updated-a.updated||a.path.localeCompare(b.path,'zh'));
files.sort((a,b)=>b.updated-a.updated||a.path.localeCompare(b.path,'en'));
const index = JSON.stringify({repo,branch,notes,files},(k,v)=>k==='updated'?undefined:v);
let output='.';
if (publish) {
  output = '_site';
  mkdirSync(output,{recursive:true});
  for (const asset of ['index.html',...[...walk('assets')].filter(p=>p!=='assets/desk.webp'),...paths]) {
    const dest = output+'/'+asset;
    mkdirSync(dirname(dest),{recursive:true});
    cpSync(asset,dest);
  }
}
writeFileSync(output+'/catalog.js', 'window.library = '+index+';\n');
console.log(`Indexed ${notes.length} notes and ${files.length} resources in ${output}`);
