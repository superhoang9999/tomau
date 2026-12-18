import { readdir, mkdir, readFile, writeFile, rm, cp, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'), imagesDir=path.join(root,'images'), out=path.join(root,'dist');
const allowed=/\.(jpe?g|png|webp|bmp|gif|avif|svg)$/i;
const collator=new Intl.Collator('vi',{numeric:true,sensitivity:'base'});
async function list(dir,segments=[]){
  const entries=await readdir(dir,{withFileTypes:true}), files=[];
  for(const e of entries){
    if(e.name.startsWith('.'))continue;
    const rel=[...segments,e.name], target=path.join(dir,e.name);
    if(e.isDirectory())files.push(...await list(target,rel));
    else if(e.isFile()&&allowed.test(e.name)){
      files.push({name:e.name,category:segments.join(' / ')||'Tranh tô màu',path:'images/'+rel.map(encodeURIComponent).join('/')});
    }
  }
  return files;
}
await mkdir(imagesDir,{recursive:true});
const images=(await list(imagesDir)).sort((a,b)=>collator.compare(a.category,b.category)||collator.compare(a.name,b.name)||collator.compare(a.path,b.path));
const manifest=JSON.stringify({version:1,images},null,2)+'\n';
await writeFile(path.join(root,'images.json'),manifest);
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
await copyFile(path.join(root,'index.html'),path.join(out,'index.html'));
await writeFile(path.join(out,'images.json'),manifest);
await cp(imagesDir,path.join(out,'images'),{recursive:true,filter:source=>!path.basename(source).startsWith('.')});
console.log('Color Studio: generated '+images.length+' image(s) in dist/images.json.');
