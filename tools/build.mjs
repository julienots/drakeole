import * as es from 'esbuild';import fs from 'fs';
const dev=process.argv.includes('--dev');const out='android/assets';fs.mkdirSync(out,{recursive:true});
const entry=process.argv.find(a=>a.startsWith('--entry='))?.slice(8)||'src/main.js',name=process.argv.find(a=>a.startsWith('--out='))?.slice(6)||out+'/jeu.js';
await es.build({entryPoints:[entry],bundle:true,minify:!dev,format:'iife',outfile:name,target:'chrome80',loader:{'.woff2':'file'},logLevel:'warning'});
if(fs.existsSync('src/style.css'))await es.build({entryPoints:['src/style.css'],bundle:true,minify:!dev,outfile:out+'/style.css',loader:{'.woff2':'file'},assetNames:'[name]',target:'chrome80',logLevel:'warning'});
if(fs.existsSync('src/index.html'))fs.copyFileSync('src/index.html',out+'/index.html');
