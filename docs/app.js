'use strict';
const $=q=>document.querySelector(q);
const input=$('#entry'), size=$('#size'), compare=$('#compare'), result=$('#result'), statusText=$('#status'), save=$('#save');
const samples=Object.entries(specimen.texts);
const baseline=$('#baseline');
const refs={Origin:['悠哉','原版 0.868'],Silk:['悠然黑','1.030 置底'],YOz:['Y.OzFont','YOzN 18.00']};
const coverage={}, sequences={};
for(const key of ['Origin','Silk','YOz','Bottom','Center','sample']){
  coverage[key]=new Set(specimen[key]);
  sequences[key]=new Set(specimen[key+'VS']||[]);
}
const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'grapheme'}):null;
const split=t=>segmenter?Array.from(segmenter.segment(t),s=>s.segment):Array.from(t);

const supported=(c,k)=>/^[\n\t\r]+$/.test(c)||sequences[k].has(c)||Array.from(c).every(x=>coverage[k].has(x));
let choice='Bottom', revision=0, rows=[], chosenSample=0;
const switchers=Array.from(document.querySelectorAll('.switch button'));
for(const [i,[label,text]] of samples.entries()){
  const b=document.createElement('button');
  b.textContent=label;
  if(label==='Chữ Nôm')b.title='Nguyễn Du · Truyện Kiều';
  if(i===1)b.title='王維《鳥鳴澗》';
  b.onclick=()=>{input.value=text;chosenSample=i;render()};
  $('#samples').append(b);
}
for(const b of switchers)b.onclick=()=>{choice=b.dataset.k;render()};
function reset(){
  choice='Bottom';chosenSample=0;input.value=samples[0][1];size.value=Math.min(48,Math.floor((result.clientWidth-(innerWidth<=780?34:184))/13.4));
  compare.checked=false;baseline.value='Origin';render();
}
$('#reset').onclick=reset;
$('#clear').onclick=()=>{input.value='';input.focus();render()};
input.oninput=()=>{chosenSample=-1;render()};
compare.onchange=()=>render();
baseline.onchange=()=>{compare.checked=true;render()};
size.oninput=()=>{
  $('#px').textContent=size.value+' px';
  for(const t of result.querySelectorAll('.text'))t.style.fontSize=size.value+'px';
};
async function render(){
  const id=++revision;
  const str=input.value.normalize('NFC').replace(/\t/g,'    '),parts=split(str);
  const fast=parts.every(c=>supported(c,'sample'));
  const keys=choice==='Both'?['Bottom','Center']:[choice];
  if(compare.checked)keys.unshift(baseline.value);
  for(const b of switchers)b.setAttribute('aria-pressed',String(choice===b.dataset.k));
  Array.from($('#samples').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(samples[i][1]===str)));
  $('#count').textContent=parts.filter(c=>c!=='\n').length+' 字';
  $('#px').textContent=size.value+' px';
  statusText.textContent='';
  save.disabled=true;rows=[];result.replaceChildren();
  if(!str.trim()){statusText.textContent='輸入文字或選擇一段範例，即可試排。';return}
  const missing=new Set();
  const next=keys.map(k=>{
    const name=refs[k]?k:fast?(k==='Bottom'?'Sample':'CenterSample'):k;
    const label=refs[k]||['悠然黑',k==='Bottom'?'1.050 置底':'1.050 置中'];
    const box=document.createElement('div');box.className='line'+(refs[k]?' original':'');
    const tag=document.createElement('div');tag.className='label';tag.append(label[0]);
    const sub=document.createElement('span');sub.textContent=label[1];tag.append(sub);
    const body=document.createElement('div');body.className='text';body.style.fontFamily=name;
    body.lang=specimen.langs[chosenSample]||'zh-Hant';
    body.style.fontSize=size.value+'px';
    let buf='';
    const flush=()=>{if(buf)body.append(document.createTextNode(buf));buf=''};
    for(const p of parts){
      if(supported(p,k))buf+=p;
      else{
        missing.add(p);flush();
        const m=document.createElement('span');m.className='miss';m.textContent='缺';m.title=p+' 未收錄';body.append(m);
      }
    }
    flush();box.append(tag,body);result.append(box);
    return {name,label,body};
  });
  let failed=false;
  if(next.some(r=>!document.fonts.check('500 32px '+r.name)))statusText.textContent='正在載入所需字型，首次載入可能需要一些時間。';
  await Promise.all(next.map(async r=>{
    r.body.hidden=true;
    try{
      const loaded=await document.fonts.load('500 32px '+r.name);
      if(!loaded.length)throw Error('Font unavailable');
      if(id===revision)r.body.hidden=false;
    }catch(e){failed=true}
  }));
  if(id!==revision)return;
  if(failed){statusText.textContent='無法載入字型，請檢查網路後重試，或下載字型安裝。';return}
  if(missing.size){statusText.textContent='虛線框標示本版未收錄的字元或組合（'+[...missing].slice(0,10).join('、')+'）。請更換文字或關閉對照後再儲存。';return}
  statusText.textContent='';rows=next;save.disabled=false;
}
save.onclick=()=>{
  if(!rows.length)return;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  const px=Number(size.value)*2,leading=Math.ceil(px*1.55),width=1960;
  const blocks=rows.map(({name,label,body})=>{
    ctx.font='500 '+px+'px '+name;
    const lines=[];
    for(const p of body.textContent.split('\n')){
      let line='';
      for(const ch of split(p)){
        if(line&&ctx.measureText(line+ch).width>width-180){lines.push(line);line=''}
        line+=ch;
      }
      lines.push(line);
    }
    return {lines,name,label};
  });
  const h=blocks.reduce((y,r)=>y+144+leading*r.lines.length,40);
  if(h>15000){statusText.textContent='圖片太長，請縮小字級或減少字數再儲存。';return}
  const scale=Math.min(1,Math.sqrt(15000000/(width*h)));
  canvas.width=Math.ceil(width*scale);canvas.height=Math.ceil(h*scale);ctx.scale(scale,scale);
  ctx.fillStyle='#faf9f2';ctx.fillRect(0,0,width,h);ctx.textBaseline='middle';
  let y=40;
  for(const {lines,name,label} of blocks){
    ctx.fillStyle=refs[name]?'#a9442a':'#09695e';
    ctx.font='500 36px system-ui';ctx.fillText(label.join('   /   '),90,y+46);
    y+=94;ctx.fillStyle='#153933';ctx.font='500 '+px+'px '+name;
    for(const line of lines){ctx.fillText(line,90,y+leading*.46);y+=leading}
    y+=50;
  }
  canvas.toBlob(blob=>{
    if(!blob){statusText.textContent='圖片生成失敗，請縮小字級後重試。';return}
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='YuranHan-1.050.png';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  });
};
reset();

