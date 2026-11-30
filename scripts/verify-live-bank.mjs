import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const base=new URL(process.argv[2]||'https://question-for-all.vercel.app/');
const argument=process.argv[3]||'1';
const lot=argument==='final'?'final':Number(argument);
assert(lot==='final'||Number.isInteger(lot)&&lot>=1&&lot<=7,'valid Criminalistica lot');
const hash=s=>createHash('sha256').update(s.replace(/^\uFEFF/,'').replaceAll('\r\n','\n')).digest('hex');
const html=fs.readFileSync('dist/index.html','utf8');
const paths=new Set(['index.html','sw.js']);
function walk(path){
  if(paths.has(path))return;paths.add(path);
  const text=fs.readFileSync('dist/'+path.split('?')[0],'utf8');
  for(const match of text.matchAll(/from\s+['"]\.\/([^'"]+)['"]/g))walk(path.slice(0,path.lastIndexOf('/')+1)+match[1]);
}
walk(html.match(/src="(assets\/app\.js\?v=\d+)"/)[1]);
const files=[...paths];
for(let start=0;start<files.length;start+=4){
  await Promise.all(files.slice(start,start+4).map(async path=>{
    const url=new URL(path,base);url.searchParams.set('verification',String(Date.now()));
    const response=await fetch(url,{headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(25000)});
    assert.equal(response.status,200,`${path}: HTTP ${response.status}`);
    if(path.split('?')[0].endsWith('.js'))assert(/javascript/.test(response.headers.get('content-type')||''),`${path}: MIME`);
    assert.equal(hash(await response.text()),hash(fs.readFileSync('dist/'+path.split('?')[0],'utf8')),`${path}: remote/local mismatch`);
  }));
}
const result={date:'2026-11-30',lot,...(lot==='final'?{combinedOriginalLots:[6,7]}:{}),status:'passed',origin:base.href,files,checks:'HTTP 200, JS MIME and normalized SHA-256; recursive imports; not an interactive browser test'};
const report=lot==='final'?'relatorios/Publicacao_Criminalistica_Final_2026-11-30.json':`relatorios/Publicacao_Criminalistica_Lote_${lot}_2026-11-30.json`;
fs.writeFileSync(report,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
