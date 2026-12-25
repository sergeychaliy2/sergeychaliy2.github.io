// Запуск из любой директории через node src/build.mjs. Зависимостей нет.
import { readFile, readdir, writeFile } from 'node:fs/promises';
const local = file => new URL(file,import.meta.url);
const source = name => readFile(local(name),'utf8');

const files = await readdir(local('assets/'));
const assets = {};
const licenses = [];
for (const name of files) {
  const path = 'assets/'+name;
  if (name.endsWith('.txt')) {
    licenses.push(await source(path));
    continue;
  }
  const format=name.endsWith('.woff2')?'font/woff2':'image/webp';
  assets[path]='data:'+format+';base64,'+await readFile(local(path),'base64');
}

let html=await source('index.html');
for (const css of ['style.css','game.css']) {
  const text=await source(css);
  html=html.replace('<link rel="stylesheet" href="'+css+'">',()=>'<style>\n'+text+'\n</style>');
}
html=html.replace(/assets\/[\w-]+\.(?:webp|woff2)/g,name=>{
  if (!assets[name]) throw Error(name);
  return assets[name];
});
const scripts=[];
for (const [,name] of html.matchAll(/<script defer src="(.+?)"><\/script>/g)) {
  scripts.push(await source(name));
}
html=html.replace(/  <script defer src=".+?"><\/script>\r?\n/g,'');
const staticArt = ['beach','island','logo','splash','cup','slice','cloud'];
const map=Object.fromEntries(Object.entries(assets).filter(([k])=>k.endsWith('.webp') && !staticArt.includes(k.slice(7,-5)))
  .map(([k,v])=>[k.slice(7,-5),v]));
const js=scripts.join('\n').replace("const file = name => 'assets/' + name + '.webp';",
  ()=> 'const sprites='+JSON.stringify(map)+';\n  const file = name => sprites[name];');
if (!js.includes('const sprites=')) throw Error('Проверьте загрузчик ресурсов');
const bundle='<!--\n'+licenses.join('\n')+'\n-->\n<script>\n(()=>{\n'+js+'\n})();\n</script>\n';
await writeFile(local('../index.html'),html.replace('</body>',()=>bundle+'</body>'));
