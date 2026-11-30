import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

// Read-only HTTP integrity check; this does not replace an interactive browser test.
const origin=process.argv[2]||'https://question-for-all.vercel.app/';
const base=new URL(origin.endsWith('/')?origin:origin+'/');
const normalize=text=>text.replace(/^\uFEFF/,'').replaceAll('\r\n','\n');
const hash=text=>createHash('sha256').update(normalize(text)).digest('hex');
async function verify(path) {
  const url=new URL(path,base);url.searchParams.set('audit',String(Date.now()));
  const response=await fetch(url,{headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(25000)});
  assert.equal(response.status,200,`${path}: HTTP ${response.status}`);
  if(path.split('?')[0].endsWith('.js'))assert(/javascript/.test(response.headers.get('content-type')||''),`${path}: wrong MIME type`);
  const remote=await response.text(),local=fs.readFileSync('dist/'+path.split('?')[0],'utf8');
  assert.equal(hash(remote),hash(local),`${path}: deployed contents differ from the checked local file`);
  return remote;
}
const htmlLocal=fs.readFileSync('dist/index.html','utf8');
const appPath=htmlLocal.match(/src="(assets\/app\.js\?v=\d+)"/)[1];
const appLocal=fs.readFileSync('dist/assets/app.js','utf8');
const questionsPath='assets/'+appLocal.match(/from "\.\/(questions\.js\?v=\d+)"/)[1];
const source=fs.readFileSync('dist/assets/questions.js','utf8');
const paths=['index.html','sw.js',appPath,questionsPath,...[...source.matchAll(/from '\.\/(matematica-[^']+)'/g)].map(m=>'assets/'+m[1])];
for(let start=0;start<paths.length;start+=4)await Promise.all(paths.slice(start,start+4).map(verify));
console.log(JSON.stringify({status:'passed',origin:base.href,files:paths.length,app:appPath,questions:questionsPath,verification:'HTTP status, JavaScript MIME types and SHA-256 of normalized source text'},null,2));
