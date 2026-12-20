(function(){
'use strict';

const ATLAS=["data:image/png;base64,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"];const images=ATLAS.slice(0,1).map(s=>{let i=new Image();i.src=s;return i});const $=id=>document.getElementById(id),previewCv=$('cv'),cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const ctx=cv.getContext('2d',{alpha:false})||cv.getContext('2d'),pix=document.createElement('canvas');pix.width=270;pix.height=480;const p=pix.getContext('2d',{alpha:false})||pix.getContext('2d');let previewCtx=null;try{previewCtx=previewCv.getContext('2d')}catch{}if(!ctx||!p)window.ewPreviewError('2D 캔버스 미지원');
const reelCv=cv;const SAFE_LAYOUT=Object.freeze({x:64,y:192,width:880,height:1440});
let previewReady=false,previewImageMode=!previewCtx,lastSnapshot=-Infinity;
function paintPreview(t,force=false){
 let screen=$('previewScreen'),fallback=$('previewFallback'),img=$('previewImage'),note=$('previewNote');
 try{
  if(previewImageMode||$('imagePreviewMode').checked||!previewCtx){screen.classList.add('image-mode');if(force||Math.abs(t-lastSnapshot)>=.10||!previewReady){img.src=reelCv.toDataURL('image/jpeg',.78);lastSnapshot=t;img.hidden=false}}
  else{screen.classList.remove('image-mode');img.hidden=true;previewCtx.imageSmoothingEnabled=true;previewCtx.drawImage(reelCv,0,0,previewCv.width,previewCv.height)}
  screen.classList.add('ready');fallback.hidden=true;
  if(!previewReady){previewReady=true;note.className='preview-note';note.textContent='미리보기 준비 완료 · ▶ 재생 또는 시즌 예고편을 눌러 주세요.'}
 }catch(e){if(!previewImageMode){previewImageMode=true;$('imagePreviewMode').checked=true;paintPreview(t,true)}else{fallback.hidden=false;note.className='preview-note error';note.textContent='화면 표시 실패: '+e.message}}
}
function imageReady(){return Promise.all(images.map(i=>{if(i.complete)return Promise.resolve();return new Promise(resolve=>{let timer=setTimeout(resolve,2500);const finish=()=>{clearTimeout(timer);resolve()};i.addEventListener('load',finish,{once:true});i.addEventListener('error',finish,{once:true})})}))}
const MAX=150000,D=22,W=270,H=480,KEY='earthwar-pixel-v4';const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,fmt=n=>Math.round(n).toLocaleString('en-US');function rng(seed){let x=seed>>>0;return()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296)};const n=(id,a,b)=>clamp(Math.floor(Number($(id).value)||0),a,b);let editRevision=0,frame=0,playing=false,exporting=false,raf=0,ac=null,previewAudio=null,records=[];try{records=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(records))records=[]}catch{};function calc(){let likes=n('likes',0,1e8),reposts=n('reposts',0,1e8),saves=n('saves',0,1e8),event=$('event').value,hp=n('hp',0,MAX),attack=Math.round((likes*5+40*reposts)*(event==='attack'?1.15:event==='moon'?.9:event==='flare'?1.20:1)),defense=Math.round(saves*25*(event==='shield'?1.15:event==='ion'?1.25:event==='repair'?1.10:1)),damage=Math.min(hp,Math.max(0,attack-defense));return {likes,reposts,saves,event,hp,attack,defense,damage,after:hp-damage,season:n('season',1,999),day:n('day',1,30),lang:$('lang').value,mode:$('mode').value,directionSeed:n('directionSeed',0,2147483647)}};let data=calc();function tr(d,a,b){return d.lang==='ko'?a:d.lang==='en'?b:b+'␟'+a}function rect(x,y,w,h,c){p.fillStyle=c;p.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}function disk(x,y,r,c){if(r<=0)return;p.fillStyle=c;for(let j=-Math.floor(r);j<=r;j++){let dx=Math.sqrt(Math.max(0,r*r-j*j));p.fillRect(Math.round(x-dx),Math.round(y+j),Math.ceil(dx*2),1)}}function ring(x,y,r,c,w=1){if(r<=0)return;let steps=Math.ceil(r*7);for(let i=0;i<steps;i++){let a=i/steps*Math.PI*2;rect(x+Math.cos(a)*r-w/2,y+Math.sin(a)*r-w/2,w,w,c)}}function seg(x1,y1,x2,y2,c,w=1){let steps=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)));for(let i=0;i<=steps;i++)rect(mix(x1,x2,i/steps)-w/2,mix(y1,y2,i/steps)-w/2,w,w,c)}function poly(pts,c){p.fillStyle=c;p.beginPath();pts.forEach(([x,y],i)=>i?p.lineTo(Math.round(x),Math.round(y)):p.moveTo(Math.round(x),Math.round(y)));p.closePath();p.fill()};const rr=rng(91),stars=Array.from({length:180},()=>({x:rr()*W,y:rr()*H,s:rr()<.07?2:1,a:rr()}));const C={dark:'#080c1a',white:'#f6f4dc',red:'#ff8069',blue:'#85ddff',lime:'#d0f38b',muted:'#98aac1'};
function battleStart(d){return d.event==='none'?6:7.6}
function battleTime(t,d){return battleStart(d)+(t-8.4)*(16.4-battleStart(d))/8}
function timeline(d){
 if(!d.attack||!d.hp)return [];
 const random=rng((Math.imul(d.season,2654435761)^Math.imul(d.day,1597334677)^Math.imul(d.directionSeed||0,2246822519))>>>0),heading=random()*Math.PI*2,rawSmall=d.likes*5,rawBig=d.reposts*40;
 const bigTotal=rawBig?Math.round(d.attack*rawBig/Math.max(1,rawSmall+rawBig)):0,smallTotal=d.attack-bigTotal;
 const smallN=smallTotal?Math.min(8,Math.max(1,Math.ceil(smallTotal/600))):0,bigN=bigTotal?Math.min(3,Math.max(1,Math.ceil(bigTotal/2400))):0;
 let shield=d.defense,hp=d.hp,arr=[];
 for(const [large,total,count,first,last] of [[false,smallTotal,smallN,9.0,bigN?12.1:15.15],[true,bigTotal,bigN,smallN?13.5:9.9,15.25]]){
  let remaining=total;
  for(let i=0;i<count&&hp>0;i++){
   let amount=i===count-1?remaining:Math.floor(remaining/(count-i));remaining-=amount;
   let absorbed=Math.min(shield,amount);shield-=absorbed;let hurt=Math.min(hp,amount-absorbed);hp-=hurt;
   let a=heading+(i+(large?2:0))*2.399963229728653+(random()-.5)*.52; if(large)a+=.37; a=((a+Math.PI*6)%(Math.PI*2))-Math.PI;
   arr.push({t:battleTime(count===1?(large?last:first):first+i*(last-first)/(count-1),d),a,large,amount,absorbed,hurt,seed:Math.floor(random()*1e7),hp,shield});
  }
 }
 return arr
}
function getState(t,d,shots){let done=shots.filter(m=>t>=m.t),last=done[done.length-1];return {hp:last?last.hp:d.hp,shield:last?last.shield:d.defense,damage:d.hp-(last?last.hp:d.hp),last}}
function planet(t,x,y,r,hp,face,rotation){let progress=1-hp/MAX;ring(x,y,r+2,'#274e84',2);ring(x,y,r+1,'#5699d5');let im=images[0];p.imageSmoothingEnabled=false;let spriteDrawn=false;if(im&&im.complete&&im.naturalWidth){try{p.drawImage(im,Math.round(x-r),Math.round(y-r),r*2,r*2);spriteDrawn=true}catch{}}if(!spriteDrawn){disk(x,y,r,'#3c83ba');p.save();p.beginPath();p.arc(x,y,r-1,0,Math.PI*2);p.clip();poly([[x-r*.8,y-r*.5],[x-r*.4,y-r*.75],[x-r*.1,y-r*.42],[x-r*.3,y-r*.1],[x-r*.65,y+r*.12],[x-r*.9,y-r*.12]],'#78af72');poly([[x-r*.14,y+r*.03],[x+r*.18,y-r*.03],[x+r*.33,y+r*.25],[x+r*.08,y+r*.74],[x-r*.1,y+r*.43]],'#76ad75');poly([[x+r*.32,y-r*.7],[x+r*.8,y-r*.41],[x+r*.7,y+r*.02],[x+r*.32,y-r*.18]],'#6a9f6d');p.restore()}if(progress>0){p.save();p.beginPath();p.arc(x,y,r-2,0,Math.PI*2);p.clip();p.fillStyle=`rgba(137,40,30,${progress*.36})`;p.fillRect(x-r,y-r,r*2,r*2);let z=rng(240);for(let i=0;i<24;i++){let a=z()*6.283,rad=Math.sqrt(z())*r*.79,xx=x+Math.cos(a)*rad,yy=y+Math.sin(a)*rad,base=3+z()*6,ang=z()*6.283,seed=Math.floor(z()*1e7);let level=clamp(progress*24-i,0,1);if(!level)continue;let s=base*(.6+level*.8+progress*.45),zz=rng(seed);disk(xx+1,yy+2,s+2,'#77434b');disk(xx,yy,s,'#342b42');disk(xx-1,yy-1,s*.67,'#201d31');for(let j=0;j<18;j++){let b=j/18*6.283;let rr=s*(.85+zz()*.24);rect(xx+Math.cos(b)*rr,yy+Math.sin(b)*rr,1+(j%3===0),1,j%3===0?'#ea9d68':'#9b695b')}for(let j=0;j<3;j++){let ax=xx,ay=yy,b=ang+j*2.094;for(let k=0;k<4;k++){b+=(zz()-.5)*.75;let len=(2+zz()*4)*(1+progress);let nx=ax+Math.cos(b)*len,ny=ay+Math.sin(b)*len;seg(ax+1,ay+1,nx+1,ny+1,'#1e2032',progress>.55?3:2);seg(ax,ay,nx,ny,progress>.4?'#f59455':'#89605c',1);if(k===1&&progress>.35)seg(nx,ny,nx+Math.cos(b+.9)*7,ny+Math.sin(b+.9)*7,'#69414b',1);ax=nx;ay=ny}}}p.restore()}if(face)drawEarthFace(t,x,y,r,hp,face)}
function drawEarthFace(t,x,y,r,hp,face){
 // All facial features use the same scale as the planet sprite (reference radius: 75).
 const k=r/75,blink=Math.floor(t*10)%37===0;
 function px(dx,dy,w,h,c){rect(x+dx*k,y+dy*k,Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k)),c)}
 function stroke(ax,ay,bx,by,c,w=2){seg(x+ax*k,y+ay*k,x+bx*k,y+by*k,c,Math.max(1,Math.round(w*k)))}
 for(const side of [-1,1]){
  const ex=side*18;
  px(ex-5,2,10,blink?2:12,'#0a1a32');
  if(!blink){px(ex-3,3,4,4,'#fbf9e8');px(ex+1,9,2,3,'#70c3e1')}
  px(side*27-4,17,8,3,'#e88983')
 }
 if(hp<MAX*.3){stroke(-7,28,0,23,'#10192a');stroke(0,23,7,28,'#10192a')}
 else if(face==='ouch'){px(-4,22,8,8,'#10192a');px(-2,26,4,2,'#f38e8c')}
 else{stroke(-6,23,-3,26,'#10192a');stroke(-3,26,3,26,'#10192a');stroke(3,26,6,23,'#10192a')}
}

function meteor(x,y,a,r,seed,t){
 let z=rng(seed),large=r>=13,ux=Math.cos(a),uy=Math.sin(a),vx=-uy,vy=ux;
 const point=(u,v)=>[x+ux*u+vx*v,y+uy*u+vy*v],shape=(coords,c)=>poly(coords.map(([u,v])=>point(u,v)),c);
 if(large){
  shape([[-r*.9,0],[-r*.25,-r*1.18],[r*1.2,-r*.98],[r*5.7,-r*.45],[r*4.3,r*.02],[r*6.7,r*.38],[r*1.3,r*.91],[-r*.3,r*1.12]],'#6f2945');
  shape([[-r*.9,0],[-r*.25,-r*.91],[r*1.3,-r*.76],[r*5.5,-r*.12],[r*3.1,r*.06],[r*4.6,r*.42],[r*.7,r*.79]],'#ed6540');
  shape([[-r*.7,0],[-r*.15,-r*.77],[r*.9,-r*.54],[r*3.9,-r*.15],[r*2.3,r*.09],[r*3.3,r*.35],[r*.7,r*.62]],'#ffad4e');
  shape([[-r*.6,0],[r*.1,-r*.48],[r*2.8,-r*.04],[r*.3,r*.48]],'#ffe7a0');
  for(let j=0;j<18;j++){let u=r*(.8+z()*5),v=(z()-.5)*r*2.3,[xx,yy]=point(u,v);rect(xx,yy,1+Math.floor(z()*3),1+Math.floor(z()*2),j%3?'#e97748':'#ffe3a0')}
  let outline=[];for(let j=0;j<12;j++){let ang=j*Math.PI/6,rr=r*(.84+z()*.2);outline.push([x+Math.cos(ang)*rr,y+Math.sin(ang)*rr])}poly(outline,'#eb995d');poly(outline.map(([xx,yy])=>[x+(xx-x)*.88,y+(yy-y)*.88]),'#60394c');
  shape([[-r*.73,-r*.22],[-r*.45,-r*.76],[r*.22,-r*.72],[r*.63,-r*.17],[r*.08,r*.21],[-r*.51,r*.05]],'#b77960');shape([[r*.12,r*.21],[r*.65,-r*.14],[r*.72,r*.43],[r*.13,r*.78],[-r*.12,r*.51]],'#422d43');
  disk(x-r*.21,y-r*.12,r*.23,'#463041');disk(x+r*.23,y+r*.35,r*.15,'#33273a');seg(x-r*.5,y-r*.43,x-r*.13,y-r*.56,'#f4b376',2);
 }else{
  shape([[-r*.75,0],[0,-r*.8],[r*3.2,-r*.14],[r*1.3,r*.35],[0,r*.7]],'#d65a43');shape([[-r*.6,0],[0,-r*.5],[r*2.25,0],[0,r*.5]],'#ffd681');
  disk(x,y,r*.82,'#57394a');disk(x-1,y-1,r*.6,'#ab725b');rect(x-r*.4,y-r*.5,r*.48,r*.26,'#efb27a');rect(x+r*.13,y+r*.12,r*.28,r*.28,'#704754');
 }
}
function impact(x,y,age,m){
 let blocked=m.hurt===0,large=m.large,sc=large?1.72:.62,z=rng(m.seed),c=blocked?['#f4ffff','#a7f5ff','#58c6fa','#3984cb']:['#fffbe2','#ffdf8e','#ff9850','#c74738'];
 const life=large?2.1:.88;if(age<0||age>life)return;let q=Math.floor(age*30)/30,burst=q<.16?Math.min(1,.3+q/.15):Math.max(0,1-(q-.16)/(large?.68:.32));
 if(q<(large?.85:.46)){
  let rad=(7+28*burst)*sc,points=[];
  for(let k=0;k<24;k++){let a=k/24*6.28,r=rad*(k%2?.55:1)*(.82+z()*.36);points.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}
  poly(points,c[3]);disk(x,y,rad*.72,c[2]);disk(x-1,y-1,rad*.47,c[1]);if(q<.22)disk(x,y,rad*.27,c[0]);
  ring(x,y,(6+q*(large?95:55))*sc,c[1],large&&q<.3?3:1);
  if(large&&q>.08){ring(x,y,(q*75)*sc,c[3],2);if(q>.2)ring(x,y,(q*50)*sc,c[2],1)}
  if(q<.32)for(let j=0;j<(large?14:5);j++){let a=j*Math.PI*2/(large?14:5)+z()*.3;seg(x+Math.cos(a)*rad*.66,y+Math.sin(a)*rad*.66,x+Math.cos(a)*(rad+(large?22:5)),y+Math.sin(a)*(rad+(large?22:5)),c[0],large?2:1)}
 }
 for(let i=0;i<(large?65:18);i++){let a=z()*6.28,speed=(large?35:18)+z()*(large?95:48),dist=speed*q*sc,xx=x+Math.cos(a)*dist,yy=y+Math.sin(a)*dist+q*q*8,ttl=(large?.65:.25)+z()*(large?1.05:.45);if(q<ttl){let k=1+Math.floor(z()*(large?5:2));rect(xx,yy,k,k,c[i%4]);if(q<.35&&i%4===0)seg(xx,yy,xx-Math.cos(a)*(large?12:4),yy-Math.sin(a)*(large?12:4),c[2],large?2:1)}}
 if(!blocked&&q>.18){for(let i=0;i<(large?18:5);i++){let a=z()*6.28,dist=(6+z()*24)*q*sc,xx=x+Math.cos(a)*dist,yy=y+Math.sin(a)*dist-8*q,r=(2+z()*(large?7:3))*(1+q*.4);if(q<(large?1.5:.5)+z()*.5){p.globalAlpha=Math.max(0,(large?.75:.45)-q*(large?.34:.5));disk(xx,yy,r,i%2?'#4d3a52':'#75606a');p.globalAlpha=1}}}
}
function fragments(t,x,y,r,m){let z=rng(m.seed+11),q=Math.max(0,t-m.t);for(let i=0;i<62;i++){let a=z()*6.28,rr=Math.sqrt(z())*r*.85,vel=18+z()*95,xx=x+Math.cos(a)*(rr+q*vel),yy=y+Math.sin(a)*(rr+q*vel),sz=2+z()*10;poly([[xx-sz,yy],[xx,yy-sz],[xx+sz,yy-2],[xx+sz*.4,yy+sz]],['#244b79','#4988b1','#62856d','#a76850','#e68b52'][i%5]);if(q<.75&&i%4===0)rect(xx,yy,2,2,'#ffcb70')}if(q<.8){ring(x,y,r+q*150,'#ffc276',2);ring(x,y,r*.7+q*120,'#fff2bf',2);disk(x,y,r*Math.max(0,1-q*1.5),'#f7a34e');disk(x,y,r*.6*Math.max(0,1-q*2),'#fff5be')}}
function world(t,d,shots){p.imageSmoothingEnabled=false;rect(0,0,W,H,'#090d1c');for(let i=0;i<7;i++)rect(0,62+i*29,W,29,['#0b1022','#0c1428','#101a31','#131e35','#10182b','#0c1425','#0a1020'][i]);for(let s of stars){let y=(s.y+Math.floor(t*s.s*.7))%H;rect(s.x,y,s.s,s.s,s.a>.88?'#9aafca':s.a>.5?'#4b6183':'#253750')};let intro=d.mode==='intro',state=getState(t,d,shots),focus=shots.filter(m=>t-m.t>=-(m.large?1.30:.48)&&t-m.t<(m.large?1.1:.32)).slice(-1)[0],age=focus?t-focus.t:9,shake=focus&&age>=0&&age<(focus.large?.48:.15)?(1-age/(focus.large?.48:.15))*(focus.large?12:2.5):0,zoom=focus&&age>=-.1&&age<.28?1+Math.max(0,1-Math.abs(age)/.28)*(focus.large?.18:.035):1;let anchors=[];let x=135+Math.round(Math.sin(t*78)*shake),y=220+Math.round(Math.cos(t*83)*shake),r=Math.round(75*zoom);if(intro){state={hp:d.hp,shield:0,damage:0};focus=null;age=9;x=135;y=220;r=72;let k=Math.min(4,Math.floor(t/4));if(k===1||k===2){let u=(t%4)/4;meteor(x+Math.cos(-1)*(r+130*(1-u)),y+Math.sin(-1)*(r+130*(1-u)),-1,k===2?19:6,43,t)}if(k===3){ring(x,y,r+8,'#83e0ff',2);ring(x,y,r+12,'#325f9b',1)}}if(!intro&&t>=battleStart(d)&&t<16.5&&d.event!=='none')eventWorld(d.event,t,x,y,r,state,false);if(state.hp>0){planet(t,x,y,r,state.hp,age>=0&&age<.45?'ouch':'normal',0);if(!intro&&state.shield>0&&t>=battleStart(d)){let grow=clamp((t-battleStart(d))/.6,0,1);ring(x,y,r+8,'#69c9f5',2);ring(x,y,r+12,'#356caa',1);for(let i=0;i<12;i++){let a=i/12*6.28+t*.12;rect(x+Math.cos(a)*(r+12),y+Math.sin(a)*(r+12),2,2,'#b7f3ff')}if(grow<1)ring(x,y,(r+8)*grow,'#b9f4ff',2);if(d.event!=='none')eventWorld(d.event,t,x,y,r,state,true)}}else if(!intro){let dead=shots.find(m=>m.hp===0);if(dead)fragments(t,x,y,r,dead);else{let m={seed:91,t:0};fragments(1.3,x,y,r,m)}}if(!intro){for(let m of shots){let a=m.a,age=t-m.t,blocked=m.hurt===0;let ir=r+(blocked?8:0),ix=x+Math.cos(a)*ir,iy=y+Math.sin(a)*ir;let lead=m.large?1.30:.48,mr=m.large?19:6;if(age>=-lead&&age<0){let u=clamp((age+lead)/lead,0,1),dist=ir+mr*.7+155*(1-Math.pow(u,m.large?3.6:1.8));let xx=x+Math.cos(a)*dist,yy=y+Math.sin(a)*dist;meteor(xx,yy,a,mr,m.seed,t);anchors.push({m,x:xx,y:yy,age,flight:true})}if(age>=0&&age<2.2){impact(ix,iy,age,m);if(age<1.2)anchors.push({m,x:ix,y:iy,age,flight:false})}}if(focus&&age>=0&&age<.055){let dead=focus.hp===0;if(dead||focus.large){rect(0,0,W,H,dead?'#e9e4cd':'#d8d4c0');let radius=dead?70:42;disk(x,y,radius,'#101528');let ix=x+Math.cos(focus.a)*r,iy=y+Math.sin(focus.a)*r;for(let i=0;i<12;i++){let a=i/12*6.28;seg(ix+Math.cos(a)*4,iy+Math.sin(a)*4,ix+Math.cos(a)*80,iy+Math.sin(a)*80,'#111624',2)}disk(ix,iy,8,'#f9f6e1')}else{p.globalAlpha=.13;rect(0,0,W,H,'#f8e7b2');p.globalAlpha=1}}}return {state,focus,age,x,y,r,anchors}}
// Draw text at output resolution, world remains hard-edged 4x pixels.
function txt(s,x,y,size=26,color=C.white,align='center',weight=800){s=String(s);if(s.includes('␟')){let [en,ko]=s.split('␟');let small=Math.min(size,Math.max(20,size*.76));txt(en,x,y-size*.12,size,color,align,weight);txt(ko,x,y+size*.16,small,color,align,650);return}ctx.font=`${weight} ${size}px system-ui,'Malgun Gothic','Apple SD Gothic Neo',sans-serif`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.lineJoin='round';ctx.strokeStyle='#080d1b';ctx.lineWidth=size*.16;ctx.strokeText(s,x*4,y*4);ctx.fillStyle=color;ctx.fillText(s,x*4,y*4)}function box(x,y,w,h,fill,stroke){ctx.fillStyle=fill;ctx.fillRect(x*4,y*4,w*4,h*4);if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=4;ctx.strokeRect(x*4+2,y*4+2,w*4-4,h*4-4)}}
const EVENT_INFO={
 none:{ko:'기본 전투',en:'BASE BATTLE',effectKo:'기본 공격·방어 규칙 적용',effectEn:'STANDARD BATTLE RULES',c:'#9aaec7',icon:'none'},
 attack:{ko:'운석 폭풍',en:'METEOR STORM',effectKo:'공격력 +15%',effectEn:'ATTACK +15%',c:'#ff9563',icon:'attack'},
 shield:{ko:'방어 위성 활성화',en:'DEFENSE SATELLITES',effectKo:'방어력 +15%',effectEn:'DEFENSE +15%',c:'#83dbff',icon:'shield'},
 moon:{ko:'달의 방어',en:'LUNAR GUARD',effectKo:'적 공격력 −10%',effectEn:'ATTACK −10%',c:'#c7b8ff',icon:'moon'},
 flare:{ko:'태양 플레어',en:'SOLAR FLARE',effectKo:'공격력 +20%',effectEn:'ATTACK +20%',c:'#ffcd69',icon:'flare'},
 ion:{ko:'이온 보호막',en:'ION SHIELD',effectKo:'방어력 +25%',effectEn:'DEFENSE +25%',c:'#6df3e6',icon:'ion'},
 repair:{ko:'궤도 수리 드론',en:'REPAIR DRONES',effectKo:'방어력 +10% · HP 회복 없음',effectEn:'DEFENSE +10% · NO HP HEAL',c:'#a8f6a2',icon:'repair'}
};
function sat(x,y,c,drone=false){
 rect(x-11,y-3,8,6,'#274c6c');rect(x+3,y-3,8,6,'#274c6c');for(let j=-10;j<=8;j+=3)rect(x+j,y-2,1,4,c);rect(x-4,y-5,8,10,'#d1deeb');rect(x-2,y-3,4,6,'#394860');rect(x-1,y-2,2,3,c);if(drone){rect(x-5,y+4,3,4,c);rect(x+2,y+4,3,4,c)}else{seg(x,y-5,x+3,y-10,c,1);disk(x+3,y-10,2,c)}
}
function eventWorld(event,t,x,y,r,state,front){
 const c=EVENT_INFO[event]?.c||'#a6bfd8',q=t-8.4;
 if(!front){
  if(event==='attack'){for(let i=0;i<12;i++){let u=((q*.55+i*.23)%1+1)%1,xx=(i*47+u*145)%W,yy=115+(i*29)%185;seg(xx,yy,xx-13,yy-21,'#874638',2);rect(xx,yy,2,2,'#e8a36b')}}
  if(event==='moon'){let mx=x-82,my=y-57;disk(mx,my,29,'#77759c');disk(mx-5,my-4,25,'#bbb7d1');for(let i=0;i<7;i++){let a=i*2.4;disk(mx+Math.cos(a)*17,my+Math.sin(a)*17,3+i%4,'#8e8aa9')}ring(x,y,r+16,'#514e78',1)}
  if(event==='flare'){for(let i=0;i<6;i++){let a=-2.75+i*.22;seg(x+Math.cos(a)*110,y+Math.sin(a)*110,x+Math.cos(a)*180,y+Math.sin(a)*180,'#70413e',3)}disk(7,157,43,'#9c493d');disk(2,154,33,'#dd8246');disk(-3,150,25,'#ffd16d')}
 }
 if(front&&state.shield>0){
  if(event==='shield'||event==='repair'){for(let i=0;i<3;i++){let a=-2.5+i*2.1+Math.sin(t*.55)*.12,sx=x+Math.cos(a)*(r+22),sy=y+Math.sin(a)*(r+22);sat(sx,sy,c,event==='repair');p.globalAlpha=.55;seg(sx,sy,x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8),c,2);p.globalAlpha=1}}
  if(event==='ion'){ring(x,y,r+17,'#389ca5',2);for(let i=0;i<6;i++){let a=i*Math.PI/3,ax=x+Math.cos(a)*(r+11),ay=y+Math.sin(a)*(r+11),b=a+Math.PI/3;seg(ax,ay,x+Math.cos(b)*(r+11),y+Math.sin(b)*(r+11),'#62c4ca',1)}}
 }
}
function fit(s,x,y,size,color=C.white,align='center',max=810,weight=800){
 ctx.font=weight+' '+size+'px system-ui,sans-serif';let parts=String(s).split('␟'),width=Math.max(...parts.map((v,i)=>ctx.measureText(v).width*(i?Math.min(1,Math.max(20,size*.76)/size):1)));txt(String(s),x,y,Math.min(size,size*max/Math.max(1,width)),color,align,weight)
}
function drawHudHeader(d){
 box(17,52,236,19,'#101a2b','#3b516b');box(17,52,2,19,C.lime);
 txt('EARTH WAR',25,61.5,36,C.white,'left',900);
 txt('S'+String(d.season).padStart(2,'0')+' / D'+String(d.day).padStart(2,'0'),246,61.5,26,C.lime,'right',850)
}
function hpHud(d,state,y=312){
 let h=state.hp,percent=(h/MAX*100).toFixed(1),col=h>MAX*.6?C.lime:h>MAX*.3?'#ffd37c':C.red;
 box(38,y,194,29,'#101a2b','#35465f');txt('EARTH HP',46,y+8,24,C.muted,'left',750);txt(percent+'%',224,y+8,39,col,'right',900);
 box(46,y+17,178,7,'#26334a');if(h>0)box(46,y+17,178*h/MAX,7,col);for(let j=1;j<10;j++)box(46+j*17.8,y+17,.7,7,'#121b2b')
}
function tallyHud(t,d){
 const T=(a,b)=>tr(d,a,b);
 // Keep a visible, dim Earth behind the compact dashboard; no large empty container.
 ctx.fillStyle='rgba(5,10,22,.58)';ctx.fillRect(0,0,1080,1920);drawHudHeader(d);
 fit(T('전날 반응 집계','DAILY TALLY'),135,101,54,C.white,'center',850,900);
 fit(T('시청자 반응 결과','REACTION REPORT'),135,120,25,C.muted,'center',820);
 let rows=[['♥','LIKES','좋아요',d.likes,C.red,2.05],['↻','REPOSTS','리포스트',d.reposts,'#ffbe77',2.82],['◆','SAVES','저장',d.saves,C.blue,3.59]];
 rows.forEach(([icon,en,ko,value,c,at],i)=>{
  const y=141+i*38,q=clamp((t-at)/.28,0,1),u=clamp((t-at)/.45,0,1);
  box(38,y,194,33,'#152236','#394a62');box(38,y,2,33,q?c:'#46536a');txt(icon,51,y+16.5,37,q?c:C.muted);
  if(d.lang==='both'){txt(en,64,y+11,30,C.white,'left',800);txt(ko,64,y+22,24,C.muted,'left',700)}
  else txt(d.lang==='ko'?ko:en,64,y+16.5,32,C.white,'left',800);
  fit(q?fmt(Math.round(value*(1-(1-u)**3))):'—',223,y+16.5,55*(1+.045*Math.sin(q*Math.PI)),q?c:C.muted,'right',300,900);
 });
 const q=clamp((t-4.43)/.25,0,1);
 box(38,260,94,43,'#291d29','#72504e');box(138,260,94,43,'#142a39','#3b647b');
 fit(T('기본 공격','BASE ATTACK'),85,270,26,C.red,'center',335);fit(T('기본 방어','BASE DEFENSE'),185,270,26,C.blue,'center',335);
 fit(q?fmt(d.likes*5+d.reposts*40):'—',85,289,44,C.white,'center',335,900);fit(q?fmt(d.saves*25):'—',185,289,44,C.white,'center',335,900);
 hpHud(d,{hp:d.hp},313);fit(T('곧 전투가 시작됩니다','BATTLE INCOMING'),135,365,29,C.muted,'center',820);
}

function eventHud(t,d){
 if(d.event==='none')return;
 const T=(a,b)=>tr(d,a,b),e=EVENT_INFO[d.event],q=t-6;
 drawHudHeader(d);
 // Keep the planet visible: a short arcade-style interruption, not a separate information card.
 ctx.save();
 const flash=Math.max(0,1-q/.13);
 if(flash>0){ctx.fillStyle='rgba(255,227,193,'+(.31*flash)+')';ctx.fillRect(0,0,1080,1920)}
 const intro=clamp(q/.16,0,1),ease=1-(1-intro)**3,exit=clamp((1.6-q)/.14,0,1);
 const slide=(1-ease)*-105,shudder=q<.18?Math.sin(q*105)*(1-q/.18)*11:0;
 ctx.globalAlpha=exit;ctx.translate((slide+shudder)*4,0);
 // Jagged comic interruption behind a strongly slanted breaking-news strip.
 function shape(points,fill,stroke,width){ctx.beginPath();for(let i=0;i<points.length;i++){let [x,y]=points[i];i?ctx.lineTo(x*4,y*4):ctx.moveTo(x*4,y*4)}ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
 shape([[9,143],[36,128],[29,116],[69,122],[84,104],[111,118],[146,102],[169,117],[213,106],[214,124],[258,115],[245,144],[266,163],[246,179],[252,202],[217,195],[194,209],[167,193],[130,207],[110,194],[66,205],[55,187],[17,191],[24,171],[4,160]],'#150b19','#080a13',12);
 shape([[12,139],[39,126],[33,117],[77,123],[91,111],[120,122],[147,111],[175,122],[214,113],[214,129],[251,120],[244,143],[260,159],[242,175],[247,194],[216,188],[195,201],[168,188],[133,199],[111,187],[69,198],[58,182],[23,185],[29,169],[11,159]],'#f9b45b','#fff1d2',6);
 shape([[8,148],[255,125],[262,178],[15,199]],'#8b2338','#210f1c',8);
 ctx.save();ctx.translate(135*4,161*4);ctx.rotate(-.087);ctx.translate(-135*4,-161*4);
 if(d.lang==='both'){fit('SPECIAL EVENT!',135,151,69,'#fff5dd','center',930,950);fit('특수 이벤트 발생!',135,177,45,'#ffe4a0','center',930,900)}
 else{fit(T('특수 이벤트 발생!','SPECIAL EVENT!'),135,164,76,'#fff5dd','center',940,950)}
 ctx.restore();
 ctx.restore();
 if(q>=.34){ctx.save();ctx.globalAlpha=clamp((q-.34)/.12,0,1)*exit;const y=307;box(38,y,194,39,'#111c2b',e.c);box(38,y,3,39,e.c);fit(T(e.ko,e.en),135,y+10,32,C.white,'center',740,850);fit(T(e.effectKo,e.effectEn),135,y+29,27,e.c,'center',740,850);ctx.restore()}
}
function drawEventIcon(icon,x,y,c,q){ctx.save();ctx.translate(x*4,y*4);ctx.strokeStyle=c;ctx.lineWidth=6;ctx.fillStyle=c;const ring=(r)=>{ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke()};const circ=(a,b,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.fill()};function line(a,b,d,e,col,w){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(d,e);ctx.stroke()}
 if(icon==='attack'){for(let i=0;i<5;i++){let a=-100+i*46,b=-65+(i%3)*48;line(a+45,b-50,a,b,c,13);circ(a,b,12+i%2*7,'#e3a06c');circ(a-3,b-3,7,'#764552')}}
 else if(icon==='flare'){for(let i=0;i<12;i++){let a=i*Math.PI/6;line(Math.cos(a)*68,Math.sin(a)*68,Math.cos(a)*90,Math.sin(a)*90,c,7)}circ(0,0,57,'#d85f36');circ(-6,-7,45,'#ffbb54');circ(-12,-12,27,'#ffe4a2')}
 else if(icon==='moon'){circ(0,0,67,'#a7a0c6');circ(-15,-10,50,'#d1cce4');for(let i=0;i<7;i++){let a=i*2.4;circ(Math.cos(a)*42,Math.sin(a)*42,7+i%3*4,'#9086b0')}ctx.strokeStyle=c;ring(83)}
 else if(icon==='ion'){ctx.beginPath();for(let i=0;i<=6;i++){let a=i*Math.PI/3;let xx=Math.cos(a)*79,yy=Math.sin(a)*79;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke();ctx.strokeStyle='#b5fff6';ring(52);line(-30,0,-9,21,c,11);line(-9,21,35,-25,c,11)}
 else if(icon==='shield'||icon==='repair'){ctx.strokeStyle=c;ring(72);circ(0,0,39,'#356ca4');for(let i=0;i<3;i++){let a=i*Math.PI*2/3+q*.2,xx=Math.cos(a)*70,yy=Math.sin(a)*70;ctx.fillStyle='#4c7ea2';ctx.fillRect(xx-32,yy-9,64,18);ctx.fillStyle='#e1edf1';ctx.fillRect(xx-11,yy-15,22,30);ctx.fillStyle=c;ctx.fillRect(xx-5,yy-5,10,10);line(xx*.83,yy*.83,xx*.6,yy*.6,c,4)}if(icon==='repair'){line(-14,0,14,0,c,10);line(0,-14,0,14,c,10)}}
 else{ctx.strokeStyle=c;ring(64);line(-25,0,-3,22,c,11);line(-3,22,35,-28,c,11)}ctx.restore()
}
function nameTag(name,x,y,tx,ty,c){
 let size=30;ctx.font='850 '+size+'px system-ui,sans-serif';let width=Math.min(184,Math.max(42,ctx.measureText(name).width/4+12)),cx=clamp(tx,18+width/2,232-width/2),cy=clamp(ty,146,302);ctx.save();ctx.strokeStyle=c;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x*4,y*4);ctx.lineTo(cx*4,cy*4);ctx.stroke();box(cx-width/2,cy-8,width,16,'#111b2e',c);fit(name,cx,cy,size,c,'center',(width-7)*4,850);ctx.restore()
}
function namesHud(t,d,scene,shots){if(!cloud||cloud.season!==d.season||cloud.day!==d.day||!cloud.featured?.length||d.mode==='intro')return;let destroy=cloud.featured.filter(m=>m.team==='destroy'),defend=cloud.featured.filter(m=>m.team==='defend'),order=[...shots.filter(m=>m.large),...shots.filter(m=>!m.large)];let best=scene.anchors.filter(a=>order.indexOf(a.m)>=0&&order.indexOf(a.m)<destroy.length).sort((a,b)=>a.flight===b.flight?Math.abs(a.age)-Math.abs(b.age):a.flight?-1:1)[0];if(best){let name=destroy[order.indexOf(best.m)].name;nameTag(name,best.x,best.y,best.x,best.y-24,C.red)}
 if(scene.state.shield>0&&t>=battleStart(d)&&scene.state.hp>0){defend.slice(0,2).forEach((m,i)=>{let side=i===0?-1:1,a=i===0?2.45:.68,xx=scene.x+Math.cos(a)*(scene.r+9),yy=scene.y+Math.sin(a)*(scene.r+9);nameTag(m.name,xx,yy,135+side*64,291+i*17,C.blue)})}
}
function rulesHud(d,y=347){[
 ['♥','LIKE','좋아요','+5 ATK',C.red],['↻','REPOST','리포스트','+40 ATK',C.red],['◆','SAVE','저장','+25 DEF',C.blue]
].forEach((r,i)=>{const yy=y+i*18;box(38,yy,194,16,'#111c2f','#34465e');txt(r[0],49,yy+8,28,r[4]);if(d.lang==='both'){txt(r[1],60,yy+8,28,C.white,'left',800);txt(r[2],126,yy+8,25,'#c6d3e1','left',700)}else txt(d.lang==='ko'?r[2]:r[1],60,yy+8,29,C.white,'left',800);txt(r[3],224,yy+8,29,r[4],'right',850)})}
function hud(t,d,scene,shots){
 const {state,focus,age}=scene,T=(a,b)=>tr(d,a,b),phase=t<1.8?'HOOK':t<6?'TALLY':t<battleStart(d)?'EVENT':t<16.4?'BATTLE':t<19.2?'RESULT':'CTA';
 if(phase==='EVENT'){eventHud(t,d);return phase}
 if(phase==='TALLY'){tallyHud(t,d);return phase}
 drawHudHeader(d);
 let title='',sub='';
 if(phase==='HOOK'){title=T('오늘 지구는 살아남을까?','WILL EARTH SURVIVE?');sub=T('남은 전투 '+(31-d.day)+'회',(31-d.day)+' BATTLES LEFT')}
 else if(phase==='BATTLE'){
  title=focus?.large?T('대형 운석 접근!','GIANT METEOR!'):d.attack===0?T('지구는 안전하다','EARTH IS SAFE'):T('지구 방어전','EARTH UNDER ATTACK');
  sub=focus&&age>=0&&age<.55?(focus.hurt===0?T('완벽 방어!','BLOCKED!'):T('직격!','DIRECT HIT!')):focus?.large&&age<0?T('초대형 충돌 경보','HEAVY IMPACT WARNING'):d.event==='none'?(d.attack===0?T('공격 없음','NO INCOMING ATTACK'):T('운석 공격 진행 중','METEOR STRIKE IN PROGRESS')):T(EVENT_INFO[d.event].ko,EVENT_INFO[d.event].en);
  if(d.event!=='none'){let e=EVENT_INFO[d.event];box(59,125,152,14,'#172337',e.c);fit(T(e.effectKo,e.effectEn),135,132,22,e.c,'center',570)}
  namesHud(t,d,scene,shots);if(focus&&age>=0&&age<.55)fit(focus.hurt===0?T('방어 성공','BLOCKED'):('−'+fmt(focus.hurt)+' HP'),135,300-age*7,39,focus.hurt===0?C.blue:C.red)
 }else if(phase==='RESULT'){
  title=d.after===0?T('지구가 파괴됐다!','EARTH DESTROYED!'):d.day===30?T('지구 방어 성공!','EARTH SAVED!'):T('오늘의 전투 결과','BATTLE RESULT');
  sub=T('이번 피해 '+fmt(d.damage)+' HP','DAMAGE '+fmt(d.damage)+' HP');
  let q=clamp((t-16.4)/.6,0,1),before=d.hp/MAX*100,after=d.after/MAX*100;
  box(38,304,194,42,'#101929','#55647c');txt(T('전투 전 → 전투 후','BEFORE → AFTER'),135,314,25,C.muted);fit(before.toFixed(1)+'% → '+(before+(after-before)*(1-(1-q)**3)).toFixed(1)+'%',135,334,45,d.after===0?C.red:C.lime,'center',740,900)
 }else{title=T('다음 전투의 운명은?','WHAT HAPPENS NEXT?');sub=d.after===0||d.day===30?T('다음 시즌에서 계속','NEXT SEASON'):T('내일 오후 8시 결과 공개','NEXT · 11:00 UTC / 20:00 KST')}
 fit(title,135,94,48,phase==='BATTLE'&&focus?.large?'#ffd280':C.white,'center',915,900);
 fit(sub,135,115,27,phase==='BATTLE'?C.red:C.muted,'center',900);
 if(phase==='RESULT'){
  box(38,352,194,29,'#101a2b','#35465f');txt(T('누적 피해','TOTAL DAMAGE'),46,366,26,C.muted,'left',750);fit('−'+fmt(d.damage)+' HP',224,366,36,C.red,'right',410,900)
 }else{
  hpHud(d,state,312);
  if(phase==='CTA')rulesHud(d,347);
  else{
   box(38,348,94,34,'#2b1b26','#65414c');box(138,348,94,34,'#122737','#365b73');
   fit(T('공격','ATTACK'),85,356,24,C.red,'center',335);fit(fmt(d.attack),85,372,37,C.white,'center',335);
   fit(T('방어','DEFENSE'),185,356,24,C.blue,'center',335);fit(fmt(d.defense),185,372,37,C.white,'center',335);
  }
 }
 if(phase==='CTA')fit(T('프로필 링크에서 참전','JOIN VIA PROFILE'),135,410,26,C.lime,'center',750);
 else if(phase==='RESULT')fit(T('프로필 링크에서 참전 · 투표','JOIN & VOTE VIA PROFILE'),135,399,25,C.muted,'center',750);
 else fit(T('누적 피해 −'+fmt(state.damage)+' HP','DAMAGE −'+fmt(state.damage)+' HP'),135,396,27,C.red,'center',750);
 return phase
}

// The trailer is an independent promotional timeline: it never changes official season data.
function trailer(t,d){
 const T=(a,b)=>tr(d,a,b),q=t,rr=rng(7001);rect(0,0,W,H,'#090e1e');
 for(let j=0;j<7;j++)rect(0,66+j*37,W,37,['#10182c','#14213a','#19263d','#152137','#111b30','#0e1829','#0c1425'][j]);
 for(let j=0;j<145;j++){let x=rr()*W,y=rr()*H;rect(x,y,rr()>.94?2:1,1,j%4===0?'#96b9d5':'#374960')}
 function mystery(x,y,r,type,c){ring(x,y,r+2,c,1);disk(x,y,r,'#050810');if(type===1){for(let k=0;k<12;k++){let a=k*Math.PI/6;disk(x+Math.cos(a)*r*.88,y+Math.sin(a)*r*.88,4+(k%3)*2,'#050810')}ring(x,y,r+3,c,1)}
 if(type===2){let pts=[[x-r-14,y+9],[x-r-5,y-1],[x+r+15,y-18],[x+r+11,y-10],[x-r-12,y+17]];poly(pts,c);poly(pts.map(([xx,yy])=>[xx,yy+3]),'#050810');disk(x,y,r,'#050810');seg(x-r-12,y+10,x+r+12,y-13,c,1)}
 if(type===3){disk(x+r*.9,y-r*.8,9,'#050810');ring(x+r*.9,y-r*.8,10,c,1)}
 }
 let phase=q<3?'HOOK':q<9?'RULES':q<15?'SEASON TEASER':q<18?'BIG EVENT TEASER':'CTA';
 if(q<3){planet(q,135,226,83,MAX,'normal',0);ring(135,226,89,'#396d9c');}
 else if(q<9){let k=Math.min(2,Math.floor((q-3)/2)),u=(q-3-k*2)/2;planet(q,135,225,65,MAX,'normal',0);if(k<2){let a=(k===0?-2.3:.25)+(d.directionSeed||0)%11*.04,lead=k?1.05:.7,age=u*2-1.25;if(age<0){let dist=65+(k?19:6)*.7+126*(1-Math.pow(clamp(1+age/lead,0,1),2.7));meteor(135+Math.cos(a)*dist,225+Math.sin(a)*dist,a,k?19:6,12+k,q)}else impact(135+Math.cos(a)*65,225+Math.sin(a)*65,age,{large:k===1,hurt:1,seed:22})}else{ring(135,225,73,'#7ddfff',2);ring(135,225,79,'#397ab4',2);for(let j=0;j<8;j++){let a=j*Math.PI/4+q*.4;rect(135+Math.cos(a)*79,225+Math.sin(a)*79,3,3,'#b9f4ff')}}}
 else if(q<15){planet(q,78,178,39,MAX,'normal',0);mystery(192,178,39,1,'#7c819e');mystery(78,293,39,2,'#8d729b');mystery(192,293,39,3,'#6f92b1')}
 else if(q<18){let c='#cc8fe6';ring(135,224,83,'#382949',2);ring(135,224,71,'#70447f',2);for(let j=0;j<12;j++){let a=j*Math.PI/6+q*.15,rad=85;seg(135+Math.cos(a)*rad,224+Math.sin(a)*rad,135+Math.cos(a)*(rad+8),224+Math.sin(a)*(rad+8),'#a479c2',2)}let pts=[];for(let j=0;j<16;j++){let a=j*Math.PI/8,r=j%2?46:63;pts.push([135+Math.cos(a)*r,224+Math.sin(a)*r])}poly(pts,'#060811');for(let j=0;j<pts.length;j++){let a=pts[j],b=pts[(j+1)%pts.length];seg(a[0],a[1],b[0],b[1],c,1)}}
 else{planet(q,135,208,73,MAX,'normal',0);ring(135,208,81,'#5ab1db',2)}
 ctx.imageSmoothingEnabled=false;ctx.drawImage(pix,0,0,1080,1920);
 box(17,52,236,19,'#101b2e','#4b6079');box(17,52,2,19,C.lime);txt('EARTH WAR',25,61.5,36,C.white,'left',900);txt('SEASON TEASER',246,61.5,24,C.lime,'right',850);
 if(q<3){fit(T('지구는 30일을 버틸까?','CAN EARTH SURVIVE?'),135,96,53,C.white);fit(T('하나의 행성 · 두 개의 진영','ONE PLANET · TWO SIDES'),135,119,28,C.lime);fit(T('시즌 01 · 지구','SEASON 01 · EARTH'),135,327,34,C.lime,'center',750);txt('150,000 HP',135,352,58,C.white);fit(T('당신의 반응이 운명을 결정한다','YOUR REACTIONS DECIDE ITS FATE'),135,389,29,C.muted,'center',750)}
 else if(q<9){let k=Math.min(2,Math.floor((q-3)/2)),titles=[T('좋아요 = 소형 운석','LIKE = METEOR'),T('리포스트 = 대형 운석','REPOST = GIANT METEOR'),T('저장 = 보호막','SAVE = SHIELD')],col=k===2?C.blue:'#ffad78';fit(titles[k],135,99,49,col);txt(['+5 ATK','+40 ATK','+25 DEF'][k],135,331,79,col);fit([T('공격력 5','5 ATTACK POWER'),T('공격력 40','40 ATTACK POWER'),T('방어력 25','25 DEFENSE POWER')][k],135,362,33,C.muted,'center',750)}
 else if(q<15){fit(T('이것은 시작일 뿐','THIS IS ONLY THE BEGINNING'),135,91,44,C.white);fit(T('미공개 행성','MYSTERY WORLDS'),135,112,27,C.muted);let slots=[[78,178,'01',false],[192,178,'02',true],[78,293,'03',true],[192,293,'04',true]];for(let [x,y,n,locked] of slots){box(x-49,y-45,98,101,'rgba(0,0,0,0)','#3e4b66');if(locked)txt('?',x,y,84,'#d7c7e7');txt('SEASON '+n,x,y+45,28,locked?C.muted:C.lime);if(locked)txt('LOCKED',x,y+58,18,C.muted)}fit(T('다음 행성은 아직 비밀','WHAT WORLD COMES NEXT?'),135,383,33,C.muted,'center',750)}
 else if(q<18){fit(T('더 큰 사건이 온다','SOMETHING BIG IS COMING'),135,96,47,'#d8aaff');fit(T('초대형 이벤트 예고','BIG EVENT TEASER'),135,119,31,C.white);txt('?',135,224,145,'#e3c7ff');fit(T('정체는 아직 비밀','CLASSIFIED'),135,340,42,'#d8aaff','center',750,900);txt(T('향후 공개 예정','COMING SOON'),135,368,28,C.muted)}
 else{fit(T('파괴할까, 지켜낼까?','DESTROY OR DEFEND?'),135,96,49,C.white);txt(T('진영을 선택하고 참전하라','CHOOSE YOUR SIDE'),135,119,29,C.lime);rulesHud(d,300);fit(T('프로필 링크에서 참가','JOIN VIA PROFILE LINK'),135,371,32,C.white,'center',750);txt('20:00 KST · 11:00 UTC',135,391,25,C.muted)}
 return phase
}
function render(t,d=data,display=true){if(!ctx||!p)throw Error('2D 캔버스 미지원');t=clamp(t,0,D);let phase;if(d.mode==='intro'){phase=trailer(t,d)}else{const shots=timeline(d),scene=world(t,d,shots);ctx.imageSmoothingEnabled=false;ctx.drawImage(pix,0,0,1080,1920);phase=hud(t,d,scene,shots)}if(display)paintPreview(t);return phase}
function status(s){$('status').textContent=s}function show(t){frame=clamp(t,0,D);$('seek').value=frame;$('time').textContent=`00:${String(Math.floor(frame)).padStart(2,'0')} / 00:22`;$('phase').textContent=render(frame,data)}function update(){data=calc();$('attack').textContent=fmt(data.attack);$('defense').textContent=fmt(data.defense);$('after').textContent=(data.after/MAX*100).toFixed(1)+'%';$('outcome').textContent=data.mode==='intro'?'첫 영상은 안내 전용이며 결산하지 않습니다.':data.hp===0?'이미 파괴된 지구입니다. 새 시즌을 시작하세요.':data.after===0?'파괴 진영 승리!':data.day===30?'수호 진영 승리!':`이번 피해 ${fmt(data.damage)} HP · 남은 전투 ${30-data.day}회`;$('commit').disabled=exporting||data.mode==='intro'||data.hp===0;try{show(frame)}catch(e){window.ewPreviewError(e.message)}}function stop(){editRevision++;playTicket++;playing=false;cancelAnimationFrame(raf);$('play').textContent='▶ 재생';if(previewAudio){previewAudio.stop();previewAudio=null}}function getAudio(){if(!ac){let A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A()}return ac}function audioTrack(a,d,override=null){
 const rate=a.sampleRate,len=Math.ceil(D*rate),buf=a.createBuffer(1,len,rate),v=buf.getChannelData(0),music=new Float32Array(len),fx=new Float32Array(len),z=rng(d.season*91+d.day*7);
 const midi=n=>440*Math.pow(2,(n-69)/12),beat=60/132;
 const levels=override||{music:Number($('musicVolume').value)/100,fx:Number($('fxVolume').value)/100};
 function synth(target,at,dur,f0,f1,vol,kind='sine',noise=0,attack=.008,release=.065){
  let off=Math.round(at*rate),N=Math.ceil(dur*rate),ph=0;
  for(let i=0;i<N&&i+off<len;i++){if(i+off<0)continue;let s=i/rate,q=i/N,env=Math.min(1,s/attack)*Math.min(1,(dur-s)/release);ph+=2*Math.PI*mix(f0,f1,q)/rate;let p=ph/(2*Math.PI),u=p-Math.floor(p),wave=kind==='lead'?.68*Math.sin(ph)+.22*Math.sin(ph*3)+.1*Math.sin(ph*5):kind==='bass'?.78*Math.sin(ph)+.22*Math.sin(ph*2):kind==='triangle'?1-4*Math.abs(u-.5):kind==='pluck'?.8*Math.sin(ph)+.2*Math.sin(ph*2):Math.sin(ph);if(noise)wave=wave*(1-noise)+(z()*2-1)*noise;if(kind==='pluck')env*=Math.pow(1-q,1.3);target[i+off]+=wave*vol*env;
  }
 }
 const chords=[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,56,59,64]];
 const melody=[[76,0,76,79,81,79,76,72],[74,0,72,74,77,76,74,72],[74,79,79,81,83,81,79,74],[76,0,71,76,80,83,80,76]];
 for(let step=0;step<Math.ceil(D/(beat/2));step++){
  let t=step*beat/2,bar=Math.floor(step/8),k=step%8,ch=chords[bar%4],n=melody[bar%4][k],intensity=t>=battleStart(d)&&t<16.4?1.12:1;
  // A distinct lead melody, midrange arpeggio, audible bass harmonics and retro drums.
  if(n){synth(music,t,beat*.43,midi(n),midi(n),.19*intensity,'lead',0,.012,.045);synth(music,t+beat*.75,beat*.22,midi(n),midi(n),.035,'triangle',0,.008,.04)}
  let f=midi(ch[[0,2,1,3,0,2,1,3][k]]+12);synth(music,t+.025,beat*.39,f,f,.075,'pluck');
  if(k%2===0){let root=midi(ch[0]-12+(k===6?7:0));synth(music,t,beat*.8,root,root,.18,'bass',0,.014,.09);synth(music,t,.13,135,55,.12,'sine',0,.003,.07)}
  if(k===2||k===6)synth(music,t,.11,190,110,.085,'sine',.55,.002,.085);
  synth(music,t+.017,.043,6200,4600,.026,'sine',.92,.002,.032);
  if(k===0)for(let j=0;j<3;j++){let f=midi(ch[j]);synth(music,t,beat*3.6,f,f,.036,'triangle',0,.07,.18)}
 }
 const tone=(at,dur,f0,f1,vol,noise=0)=>synth(fx,at,dur,f0,f1,vol,'sine',noise,.004,Math.min(.24,dur*.8));
 if(d.mode==='intro'){for(let t of [3,5,7,9,11,13,15,18]){tone(t,.25,240,540,.15);if(t===9||t===15)tone(t,.8,105,38,.2,.2)}}
 else{for(let t of [2.05,2.82,3.59,4.43]){tone(t,.12,850,300,.15,.08);tone(t+.045,.12,520,760,.07)}if(d.event!=='none'){tone(6,.16,620,180,.35,.22);tone(6.035,.23,190,65,.29,.12);tone(6.18,.15,880,880,.21);tone(6.39,.23,1040,780,.16)}if(d.defense)tone(battleStart(d),.55,145,790,.14,.04);for(let m of timeline(d)){if(m.large){tone(m.t-1.05,1.05,170,42,.13,.35);tone(m.t-.35,.35,650,95,.08,.5);tone(m.t,.20,m.hurt?96:710,m.hurt?25:170,.32,.25);tone(m.t,1.05,m.hurt?65:440,m.hurt?21:95,.29,.6);tone(m.t+.02,.65,48,24,.22,.12)}else{tone(m.t-.24,.24,930,180,.045,.25);tone(m.t,.10,m.hurt?240:820,m.hurt?85:250,.16,.35);tone(m.t,.27,m.hurt?140:450,m.hurt?65:180,.11,.48)}if(m.hp===0){tone(m.t,.95,60,22,.28,.25);tone(m.t,.9,170,30,.19,.8)}}for(let i=0;i<4;i++)tone(16.5+i*.14,.4,[262,330,392,523][i],[262,330,392,523][i],.10)}
 // Independent mix buses, gentle music ducking only during loud FX, soft limiting.
 for(let i=0;i<len;i++){let t=i/rate,fade=Math.min(1,t/.045,(D-t)/.24),f=fx[i]*levels.fx,duck=1-.12*Math.min(1,Math.abs(f)*3);v[i]=Math.tanh((music[i]*levels.music*2.15*duck+f*1.28)*1.12)*.92*fade}
 return buf
}
function startAudio(d,offset=0,dest=null,override=null){let a=getAudio();if(!a||(!override&&!$('sound').checked))return null;let source=a.createBufferSource();source.buffer=audioTrack(a,d,override);source.connect(dest||a.destination);source.start(0,offset);return {stop:()=>{try{source.stop()}catch{}}}}
let testMusic=null;
function updateMixer(){for(let [slider,label] of [['musicVolume','musicLevel'],['fxVolume','fxLevel']])$(label).textContent=$(slider).value+'%';try{localStorage.setItem('ew-audio-mix-v1',JSON.stringify([$('musicVolume').value,$('fxVolume').value]))}catch{}}
function stopMusicTest(){if(testMusic){testMusic.stop();testMusic=null;}$('musicTest').textContent='♪ 음악만 듣기'}
try{let saved=JSON.parse(localStorage.getItem('ew-audio-mix-v1')||'null');if(Array.isArray(saved)&&saved.length===2){$('musicVolume').value=saved[0];$('fxVolume').value=saved[1]}}catch{}updateMixer();
async function changeMixer(){updateMixer();if(playing){stop();await play()}else if(testMusic){stopMusicTest();await musicOnly()}}
async function musicOnly(){if(exporting)return;if(testMusic){stopMusicTest();return}stop();try{let a=getAudio();if(!a)throw Error('오디오 미지원');await a.resume();testMusic=startAudio(calc(),0,null,{music:Number($('musicVolume').value)/100,fx:0});$('musicTest').textContent='■ 음악 정지';let current=testMusic;setTimeout(()=>{if(testMusic===current)stopMusicTest()},D*1000)}catch(e){status('음악 재생 실패: '+e.message)}}
$('musicVolume').onchange=changeMixer;$('fxVolume').onchange=changeMixer;$('musicTest').onclick=musicOnly;$('audioReset').onclick=()=>{$('musicVolume').value=85;$('fxVolume').value=55;changeMixer()};$('sound').onchange=()=>{stopMusicTest();if(playing){stop();play()}};
let playTicket=0;async function play(){if(exporting)return;stopMusicTest();if(playing){stop();return}if(frame>=D)frame=0;let ticket=++playTicket;try{show(frame)}catch(e){window.ewPreviewError(e.message);return}if($('sound').checked){try{let a=getAudio();if(a){await Promise.race([a.resume(),new Promise(resolve=>setTimeout(resolve,850))]);if(ticket!==playTicket||exporting)return;if(a.state==='running')previewAudio=startAudio(data,frame)}}catch{}}if(ticket!==playTicket||exporting)return;playing=true;$('play').textContent='Ⅱ 일시정지';let start=performance.now()-frame*1000;function tick(now){if(!playing)return;try{show((now-start)/1000);if(frame>=D){stop();return}raf=requestAnimationFrame(tick)}catch(e){stop();status('미리보기 오류: '+e.message)}}raf=requestAnimationFrame(tick)}function download(blob,name){let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}function save(){try{localStorage.setItem(KEY,JSON.stringify(records));return true}catch{return false}}function history(){let h=$('history');h.textContent='';if(!records.length){h.textContent='아직 결산 기록이 없습니다.';return}for(let d of [...records].reverse()){let row=document.createElement('div');row.className='record';let a=document.createElement('span'),b=document.createElement('b');a.textContent=`S${d.season} / DAY ${d.day}`;b.textContent=`${(d.hp/MAX*100).toFixed(1)}% → ${(d.after/MAX*100).toFixed(1)}%`;row.append(a,b);h.append(row)}}function setRound(season,day,hp){if(Number($('season').value)!==season||Number($('day').value)!==day)$('directionSeed').value=0;$('season').value=season;$('day').value=day;$('hp').value=hp;frame=0;update()}
for(let id of ['season','day','hp','lang','mode','likes','reposts','saves','event','directionSeed'])$(id).oninput=()=>{if(!exporting){stop();update()}};$('rerollDirection').onclick=()=>{if(exporting)return;stop();let v=new Uint32Array(1);crypto.getRandomValues(v);$('directionSeed').value=1+(v[0]%2147483646);frame=data.mode==='battle'?10:4;update();status('새 운석 방향 적용 · 시드 '+$('directionSeed').value)};$('previewRestart').onclick=()=>{if(exporting)return;stop();show(0);play()};$('previewTrailer').onclick=()=>{if(exporting)return;stop();$('mode').value='intro';frame=0;update();play()};$('safeGuideToggle').onchange=()=>{$('reelGuide').hidden=!$('safeGuideToggle').checked};$('imagePreviewMode').checked=previewImageMode;$('imagePreviewMode').onchange=()=>{previewImageMode=$('imagePreviewMode').checked||!previewCtx;lastSnapshot=-Infinity;paintPreview(frame,true);$('previewNote').textContent=previewImageMode?'호환 미리보기 사용 중 · 이미지 프레임으로 표시합니다.':'일반 캔버스 미리보기 사용 중'};$('play').onclick=play;$('seek').oninput=()=>{stop();show(Number($('seek').value))};$('poster').onclick=()=>reelCv.toBlob(b=>b&&download(b,`EARTH_WAR_S${data.season}_D${data.day}.png`),'image/png');function preset(l,r,s){stop();$('mode').value='battle';$('likes').value=l;$('reposts').value=r;$('saves').value=s;$('event').value='none';frame=0;update()}$('demo').onclick=()=>preset(1200,70,140);$('full').onclick=()=>preset(30000,200,0);$('blocked').onclick=()=>preset(1200,30,400);
let cloud=null,cloudBusy=false;const EW_API='https://ldnqxmwugtifjnwiurwp.supabase.co/rest/v1/rpc/',EW_KEY='sb_publishable_Fkdp1-uiLCAApWkvD8cSlw_A0VJHXlZ';async function rpc(name,args={}){let res=await fetch(EW_API+name,{method:'POST',headers:{apikey:EW_KEY,'Content-Type':'application/json'},body:JSON.stringify(args),cache:'no-store'});let j=await res.json();if(!res.ok)throw Error(j.message||'서버 연결 실패');return j}function adminKey(){let k=$('adminKey').value.trim();if(!k)throw Error('관리자 키를 입력해 주세요.');return k}function paintCloud(w){cloud=w;records=w.rounds||[];history();$('cloudStatus').textContent='ONLINE';$('cloudNote').textContent='공식 S'+w.season+' · DAY '+w.day+'/30 · '+fmt(w.hp)+' HP · '+(w.status==='active'?'진행 중':w.status==='destroy'?'파괴 진영 승리':'수호 진영 승리');$('featuredList').textContent='영상 출연 후보: '+(w.featured.map(m=>m.name+' ('+(m.team==='destroy'?'파괴':'수호')+')').join(' · ')||'아직 없음')+' / 오늘 투표: '+Object.values(w.votes).reduce((x,y)=>x+y,0)+'표';let el=$('moderation');el.textContent='';for(let m of w.members){let row=document.createElement('div'),name=document.createElement('span'),btn=document.createElement('button');row.className='record';name.textContent=m.name;btn.textContent='숨김';btn.onclick=async()=>{if(!confirm(m.name+' 닉네임을 공개 명단과 투표에서 제외할까요?'))return;try{paintCloud(await rpc('ew_hide',{k:adminKey(),mid:m.id}));status('숨김 처리 완료')}catch(e){status(e.message)}};row.append(name,btn);el.append(row)}if(w.status!=='active')$('commit').disabled=true}function loadRound(w){paintCloud(w);stop();setRound(w.season,w.day,w.hp);preset(0,0,0);$('event').value=w.event;update();if(w.status!=='active')$('commit').disabled=true}async function sync(){if(exporting||cloudBusy)return;cloudBusy=true;let revision=editRevision;try{let w=await rpc('ew_snapshot');if(exporting||playing||editRevision!==revision||$('mode').value==='intro'){paintCloud(w);return;}loadRound(w);status('공식 시즌 동기화 완료. 반응 수치를 입력하세요.')}catch(e){$('cloudStatus').textContent='OFFLINE';status('서버 연결 실패: '+e.message)}finally{cloudBusy=false}}$('sync').onclick=sync;$('commit').onclick=async()=>{if(exporting||cloudBusy)return;let d=calc();try{if(!cloud)throw Error('공식 시즌을 먼저 불러오세요.');if(cloud.status!=='active'||d.mode==='intro'||d.hp!==cloud.hp||d.season!==cloud.season||d.day!==cloud.day||d.event!==cloud.event)throw Error('공식 회차와 HP 또는 이벤트가 일치하지 않습니다. 동기화 후 다시 시도하세요.');let k=adminKey();if(!confirm('공식 DAY '+d.day+' 결산: '+fmt(d.hp)+' → '+fmt(d.after)+' HP. 모든 참가자에게 공개됩니다.'))return;cloudBusy=true;stop();let w=await rpc('ew_publish',{k,expected_season:d.season,expected_day:d.day,l:d.likes,r:d.reposts,b:d.saves});loadRound(w);status('서버 결산 완료 · '+(w.status==='active'?'다음 회차 시작':'시즌 종료'))}catch(e){status(e.message)}finally{cloudBusy=false}};$('newseason').onclick=async()=>{if(exporting||cloudBusy)return;try{if(!cloud||cloud.status==='active')throw Error('현재 30일 시즌 종료 후 새 시즌을 시작할 수 있습니다.');let k=adminKey();if(!confirm('공식 새 시즌을 시작할까요?'))return;cloudBusy=true;loadRound(await rpc('ew_next',{k,expected_season:cloud.season}));status('공식 새 시즌 시작')}catch(e){status(e.message)}finally{cloudBusy=false}};$('reset').onclick=()=>{if(exporting||cloudBusy)return;if(cloud)loadRound(cloud);else{setRound(1,1,MAX);preset(0,0,0)}status('미리보기 초기화 완료. 공식 기록은 유지됩니다.')};$('backup').onclick=()=>download(new Blob([JSON.stringify(cloud||records,null,2)],{type:'application/json'}),'earthwar-history.json');
let finishedVideo=null,finishedUrl=null;
let publishingData=null,coverFile=null,coverUrl=null,coverGeneration=0;
function postStatus(message){$('postStatus').textContent=message}
function postKey(d){return 'EARTH_WAR_S'+String(d.season).padStart(2,'0')+(d.mode==='intro'?'_TEASER':'_DAY_'+String(d.day).padStart(2,'0'))}
function makePostCopy(d,lang){
 const p=(hp)=>(hp/MAX*100).toFixed(1)+'%',day=String(d.day).padStart(2,'0'),season=String(d.season).padStart(2,'0'),intro=d.mode==='intro',over=d.after===0||d.day===30,delta=fmt(d.damage),e=EVENT_INFO[d.event]||EVENT_INFO.none;
 const title='EARTH WAR · S'+season+' / '+(intro?'SEASON TEASER':'DAY '+day);
 const enRules='❤️ LIKE = +5 ATK\n🔁 REPOST = +40 ATK\n🔖 SAVE = +25 DEF';
 const koRules='❤️ 좋아요 = 공격 +5\n🔁 리포스트 = 공격 +40\n🔖 저장 = 방어 +25';
 let en,ko;
 if(intro){
 en=['One planet. Two sides. 30 days.','Can the internet destroy Earth, or will you protect it?','Starting HP: 150,000. Your reactions decide the battle.',enRules,'Daily results at 11 AM UTC / 8 PM KST.','Choose your side and vote for special events via the link in bio.','More mysterious worlds and events are waiting.'].join('\n\n');
 ko=['하나의 행성, 두 개의 진영, 30일.','인터넷은 지구를 파괴할까, 지켜낼까?','시작 HP 150,000. 여러분의 반응이 전투를 결정합니다.',koRules,'매일 오후 8시 결과 공개.','프로필 링크에서 진영을 선택하고 특수 이벤트에 투표하세요.','미공개 행성과 새로운 이벤트도 기다리고 있습니다.'].join('\n\n');
 }else{
 const enHook=d.hp===0?'Earth has already fallen.':d.after===0?'Earth has fallen. The destroyers win!':d.day===30?'Earth survived all 30 days. The defenders win!':d.attack===0?'No attacks were recorded today.':d.damage===0?'Not a single HP was lost today.':d.damage>=d.hp*.3?'A devastating hit. Can Earth recover its defenses?':['Can Earth survive the next battle?','The internet decides what happens next.','One more battle is over. Which side will win?','The fate of Earth is in your hands.','Every reaction changes the battle.'][(d.day-1)%5];
 const koHook=d.hp===0?'이미 파괴된 지구입니다.':d.after===0?'지구가 파괴됐습니다. 파괴 진영 승리!':d.day===30?'지구가 30일을 버텼습니다. 수호 진영 승리!':d.attack===0?'오늘 집계된 공격은 없었습니다.':d.damage===0?'오늘 지구는 단 1 HP도 잃지 않았습니다.':d.damage>=d.hp*.3?'막대한 피해를 입은 지구. 다음 공격을 버틸 수 있을까요?':['지구는 다음 전투도 버틸 수 있을까요?','다음 운명은 여러분이 결정합니다.','오늘의 전투 종료. 어느 진영이 승리할까요?','지구의 운명은 여러분의 손에 있습니다.','여러분의 반응 하나하나가 전투를 바꿉니다.'][(d.day-1)%5];
 en=[enHook,'🌍 Earth HP: '+p(d.hp)+' → '+p(d.after)+'\n⚔️ Damage: '+delta+' HP'+(over?'':'\n⏳ '+(30-d.day)+' battles left'),d.event==='none'?'':'⚠️ Special event: '+e.en+' · '+e.effectEn,over?'Which side will you choose next season? Follow for the next chapter.':enRules+'\n\nNext result: 11 AM UTC / 8 PM KST.\nJoin your team and vote via the link in bio.'].filter(Boolean).join('\n\n');
 ko=[koHook,'🌍 지구 HP: '+p(d.hp)+' → '+p(d.after)+'\n⚔️ 피해: '+delta+' HP'+(over?'':'\n⏳ 남은 전투 '+(30-d.day)+'회'),d.event==='none'?'':'⚠️ 특수 이벤트: '+e.ko+' · '+e.effectKo,over?'다음 시즌에는 어떤 진영을 선택하시겠어요? 다음 이야기도 함께하세요.':koRules+'\n\n다음 결과: 오후 8시.\n프로필 링크에서 진영 선택 및 이벤트 투표!'].filter(Boolean).join('\n\n');
 }
 const enTag=intro?'#30DayChallenge':d.event!=='none'?'#'+({attack:'MeteorStorm',shield:'DefenseSatellites',moon:'LunarGuard',flare:'SolarFlare',ion:'IonShield',repair:'RepairDrones'}[d.event]||'EarthWar'):over?'#SeasonFinale':'#InteractiveGame';
 const koTag=intro?'#30일챌린지':d.event!=='none'?'#특수이벤트':over?'#시즌결말':'#참여형게임';
 const tags=lang==='ko'?['#EarthWar','#지구전쟁','#픽셀아트','#릴스',koTag]:lang==='en'?['#EarthWar','#PixelArt','#Reels','#Game',enTag]:['#EarthWar','#PixelArt','#지구전쟁',enTag,koTag];
 return {caption:title+'\n\n'+(lang==='en'?en:lang==='ko'?ko:en+'\n\n━━━━━━━━━━\n\n🇰🇷 '+ko),tags:[...new Set(tags)].join(' ')}
}
function refreshPostCopy(){if(!publishingData)return;let q=makePostCopy(publishingData,$('postLanguage').value);$('postCaption').value=q.caption;$('postTags').value=q.tags}
function fullPostText(){return [$('postCaption').value.trim(),$('postTags').value.trim()].filter(Boolean).join('\n\n')}
async function copyPost(value,field){if(!value.trim()){postStatus('복사할 문구가 없습니다.');return}try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(value);postStatus('복사 완료');return}}catch{}let temp=document.createElement('textarea');temp.value=value;temp.style.position='fixed';temp.style.left='0';temp.style.top='0';temp.style.opacity='0';document.body.append(temp);temp.focus();temp.select();temp.setSelectionRange(0,temp.value.length);let ok=false;try{ok=document.execCommand('copy')}catch{}temp.remove();if(ok)postStatus('복사 완료');else{if(field){field.focus();field.select();field.setSelectionRange(0,field.value.length)}postStatus('자동 복사가 제한되었습니다. 문구를 길게 눌러 복사하세요.')}}
function makeCoverCanvas(d){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');if(!g)throw Error('커버 캔버스 생성 실패');
 const intro=d.mode==='intro',seed=(Math.imul(d.season,2654435761)^Math.imul(d.day,1597334677)^Math.imul(d.directionSeed||0,2246822519)^0x1932)>>>0,r=rng(seed);
 const colors=[['#08152d','#254f85','#8adfff'],['#160f2c','#573a81','#e3b6ff'],['#071d25','#21616d','#8ff8e3'],['#2c101b','#813449','#ffb078'],['#10182e','#425d87','#c8e5ff'],['#0e201d','#32674d','#d9fca4']];
 const theme=colors[(d.day-1+d.season-1)%colors.length],dead=!intro&&d.after===0,win=!intro&&!dead&&d.day===30,blocked=!intro&&d.attack>0&&d.damage===0,quiet=!intro&&d.attack===0,ev=!intro&&d.event!=='none',accent=dead?'#ff745a':win||blocked?'#b5f8ff':ev?(EVENT_INFO[d.event]||{}).c||theme[2]:theme[2];
 const xx=135+Math.round((r()-.5)*12),yy=237+Math.round((r()-.5)*6),radius=77;
 rect(0,0,W,H,theme[0]);
 // Pixel-art spotlight, orbital rings, diagonal speed lines and day-specific stars.
 for(let i=12;i>0;i--)disk(xx,yy,105+i*8,i%2?theme[0]:theme[1]);
 p.globalAlpha=.73;rect(0,0,W,H,theme[0]);p.globalAlpha=1;
 for(let i=0;i<230;i++){let x=r()*W,y=r()*H,sz=r()>.95?3:1;rect(x,y,sz,sz,i%8===0?accent:theme[1])}
 const direction=(d.day*2.399963+r()*.55)%(Math.PI*2);
 for(let i=0;i<22;i++){let a=direction+(i-11)*.16,rr=112+r()*65;seg(xx+Math.cos(a)*rr,yy+Math.sin(a)*rr,xx+Math.cos(a)*(rr+14+r()*35),yy+Math.sin(a)*(rr+14+r()*35),theme[1],i%5===0?3:1)}
 ring(xx,yy,radius+13,theme[1],2);ring(xx,yy,radius+27,accent,1);
 if(dead){fragments(.48,xx,yy,radius,{seed,t:0});ring(xx,yy,radius-5,'#f08059',2);for(let i=0;i<9;i++){let a=i*6.283/9;seg(xx+Math.cos(a)*22,yy+Math.sin(a)*22,xx+Math.cos(a)*65,yy+Math.sin(a)*65,'#ffbc75',2)}}
 else{planet(1,xx,yy,radius,intro?MAX:d.after,'normal',0);if(!intro&&d.defense>0){ring(xx,yy,radius+7,'#7be7ff',3);ring(xx,yy,radius+12,'#396fa6',1);for(let i=0;i<8;i++){let a=i*Math.PI/4;rect(xx+Math.cos(a)*(radius+9)-2,yy+Math.sin(a)*(radius+9)-2,4,4,'#c9f9ff')}}}
 if(intro||d.attack>0){let a=direction,dist=radius+21;meteor(xx+Math.cos(a)*dist,yy+Math.sin(a)*dist,a,intro||d.reposts>0?20:12,seed,0);if(!intro&&d.reposts>0){let b=a+2.2;meteor(xx+Math.cos(b)*(radius+32),yy+Math.sin(b)*(radius+32),b,8,seed+19,0)}}
 if(ev&&!dead){eventWorld(d.event,9,xx,yy,radius,{hp:d.after,shield:d.defense},false);if(d.defense>0)eventWorld(d.event,9,xx,yy,radius,{hp:d.after,shield:d.defense},true)}
 g.imageSmoothingEnabled=false;g.drawImage(pix,0,0,1080,1920);
 const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x*4,y*4,w*4,h*4)};
 function label(v,x,y,size,color='#fff4db',max=940,weight=950){g.font=weight+' '+size+'px system-ui,-apple-system,sans-serif';let w=g.measureText(v).width;if(w>max){size*=max/w;g.font=weight+' '+size+'px system-ui,-apple-system,sans-serif'}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#060a15';g.lineWidth=Math.max(5,size*.15);g.strokeText(v,x*4,y*4);g.fillStyle=color;g.fillText(v,x*4,y*4)}
 // All essential copy lives in y=105..375 (center square), with large type for grid thumbnails.
 R(12,105,246,2,accent);label('EARTH WAR',135,116,49,'#fff5df');label(intro?'SEASON '+String(d.season).padStart(2,'0'):'DAY '+String(d.day).padStart(2,'0'),135,143,112,accent,960);R(17,159,236,2,accent);
 let lines=intro?['30 DAYS','ONE EARTH']:dead?['EARTH','DESTROYED']:win?['EARTH','SURVIVED']:blocked?['PERFECT','DEFENSE']:ev?['SPECIAL','EVENT']:quiet?['NO ATTACK']:d.damage>=d.hp*.3?['MASSIVE','IMPACT']:['EARTH HP'];
 if(d.lang==='ko')lines=intro?['30일','지구 전쟁']:dead?['지구 파괴']:win?['지구 생존']:blocked?['완벽 방어']:ev?['특수 이벤트']:quiet?['공격 없음']:d.damage>=d.hp*.3?['치명타']:['남은 HP'];
 R(12,315,246,58,'#0b1325');R(12,315,246,2,accent);R(12,371,246,2,accent);
 if(lines.length===2){label(lines[0],135,329,61,'#fff5df');label(lines[1],135,345,68,accent)}else label(lines[0],135,337,66,accent);
 label(intro?'150,000 HP':'HP '+(d.after/MAX*100).toFixed(1)+'%',135,362,42,'#fff5df');
 label(intro?'OFFICIAL TEASER':'SEASON '+String(d.season).padStart(2,'0'),135,399,27,'#a8bcd5');
 return c
}

function generateCover(d){const ticket=++coverGeneration;coverFile=null;if(coverUrl){URL.revokeObjectURL(coverUrl);coverUrl=null}$('postCover').hidden=true;$('saveCover').disabled=true;$('shareCover').disabled=true;postStatus('커버 생성 중...');
 try{const canvas=makeCoverCanvas(d);canvas.toBlob(blob=>{canvas.width=1;canvas.height=1;if(ticket!==coverGeneration)return;if(!blob||!blob.size){postStatus('커버 이미지 저장 실패. 다시 생성해 주세요.');return}coverFile={blob,name:postKey(d)+'_COVER.png'};coverUrl=URL.createObjectURL(blob);$('postCover').src=coverUrl;$('postCover').hidden=false;$('saveCover').disabled=false;$('shareCover').disabled=false;postStatus('캡션 · 태그 · 커버 준비 완료')},'image/png')}catch(e){postStatus('커버 생성 실패: '+e.message)}
}
function preparePublishing(d,fromVideo=false){publishingData={...d};$('postContent').hidden=false;$('postRound').textContent=(fromVideo?'완성 영상 기준 · ':'현재 설정 미리 제작 · ')+postKey(d);$('postLanguage').value=d.lang==='ko'?'ko':d.lang==='en'?'en':'both';refreshPostCopy();generateCover(publishingData)}
$('preparePost').onclick=()=>{if(!exporting)preparePublishing(calc())};
$('postLanguage').onchange=refreshPostCopy;
$('copyCaption').onclick=()=>copyPost($('postCaption').value,$('postCaption'));
$('copyTags').onclick=()=>copyPost($('postTags').value,$('postTags'));
$('copyAll').onclick=()=>copyPost(fullPostText(),$('postCaption'));
$('savePostText').onclick=()=>{if(publishingData)download(new Blob([fullPostText()],{type:'text/plain;charset=utf-8'}),postKey(publishingData)+'_CAPTION.txt')};
$('saveCover').onclick=()=>{if(coverFile){let a=document.createElement('a');a.href=coverUrl;a.download=coverFile.name;document.body.append(a);a.click();a.remove()}};
$('shareCover').onclick=async()=>{if(!coverFile)return;try{let file=new File([coverFile.blob],coverFile.name,{type:'image/png'}),payload={files:[file],title:'EARTH WAR cover'};if(navigator.share&&navigator.canShare&&navigator.canShare(payload))await navigator.share(payload);else $('saveCover').click()}catch(e){if(e.name!=='AbortError')postStatus('공유 실패 · 커버 PNG 저장을 이용하세요.')}};

function bounded(p,ms,label){let timer;return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(label)),ms)})]).finally(()=>clearTimeout(timer))}
function recorderCandidates(format){const mp=['video/mp4','video/mp4;codecs=avc1.42001f,mp4a.40.2'],web=['video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm'];return format==='mp4'?mp:format==='webm'?web:[...mp,...web,'']}
function makeRecorder(stream,format,width){
 let errors=[];for(let mime of recorderCandidates(format)){
  if(mime&&typeof MediaRecorder.isTypeSupported==='function'&&!MediaRecorder.isTypeSupported(mime))continue;
  for(let options of [{...(mime?{mimeType:mime}:{}),videoBitsPerSecond:width>=1080?6000000:width>=720?3500000:2000000,audioBitsPerSecond:128000},mime?{mimeType:mime}:{}]){
   try{let rec=new MediaRecorder(stream,options);return {rec,mime}}catch(e){errors.push(e.message)}
  }
 }throw Error('지원하는 녹화 형식이 없습니다. 형식을 자동으로 바꾸거나 Safari/Chrome을 사용하세요. '+errors.slice(-1).join(''))
}
function videoEvent(video,events,action,ms=7000){
 return new Promise((resolve,reject)=>{let timer;const cleanup=()=>{clearTimeout(timer);for(let e of events)video.removeEventListener(e,ok);video.removeEventListener('error',fail)};const ok=()=>{cleanup();resolve()};const fail=()=>{cleanup();reject(Error('영상 디코딩 오류 '+(video.error?.code||'')))};for(let e of events)video.addEventListener(e,ok,{once:true});video.addEventListener('error',fail,{once:true});timer=setTimeout(()=>{cleanup();reject(Error('영상 확인 시간 초과'))},ms);try{action()}catch(e){cleanup();reject(e)}})
}
function sampleVideoFrame(source){const c=document.createElement('canvas');c.width=48;c.height=84;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(source,0,0,48,84);const data=g.getImageData(0,0,48,84).data;return Uint8Array.from(data)}
function frameDiff(a,b){if(!a||!b||a.length!==b.length)return Infinity;let sum=0;for(let i=0;i<a.length;i+=4)sum+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return sum/(a.length/4*3)}
function inspectSamples(early,late,expectedEarly,expectedLate){
 const expected=frameDiff(expectedEarly,expectedLate),actual=frameDiff(early,late),tail=frameDiff(late,expectedLate);
 if(expected>2.5&&actual<.35&&tail>1.6)return 'frozen';
 if(tail>Math.max(8,expected*1.5))return 'uncertain';
 return 'ok'
}
async function seekVideo(video,t){if(Math.abs(video.currentTime-t)<.05&&video.readyState>=2)return;await videoEvent(video,['seeked'],()=>{video.currentTime=t});await new Promise(resolve=>setTimeout(resolve,100))}
function videoClock(){const v=$('exportPreview'),fmt=t=>Number.isFinite(t)?'00:'+String(Math.floor(t)).padStart(2,'0'):'—';$('videoClock').textContent=fmt(v.currentTime)+' / '+fmt(v.duration)}
async function presentVideo(blob,name,width,height,expectedEarly,expectedLate){
 const v=$('exportPreview');v.pause();if(finishedUrl)URL.revokeObjectURL(finishedUrl);finishedVideo=null;finishedUrl=URL.createObjectURL(blob);
 $('exportResult').hidden=false;$('saveVideo').disabled=true;$('shareVideo').disabled=true;$('videoCheck').textContent='실제 영상 길이와 마지막 장면 확인 중...';$('exportDetails').textContent=width+' × '+height+' · '+(blob.size/1048576).toFixed(1)+' MB · '+(blob.type||'video');
 let result='unverified',duration=NaN;
 try{
  await videoEvent(v,['loadedmetadata'],()=>{v.src=finishedUrl;v.load()},10000);
  duration=v.duration;
  if(Number.isFinite(duration)&&(duration<D-.65||duration>D+2))throw Error('실제 영상 길이가 '+duration.toFixed(2)+'초입니다. 22초 영상이 아닙니다.');
  if(Number.isFinite(duration)){
   try{
    await seekVideo(v,1.0);const early=sampleVideoFrame(v);
    await seekVideo(v,Math.min(D-1.0,duration-.3));const late=sampleVideoFrame(v);
    result=inspectSamples(early,late,expectedEarly,expectedLate);
   }catch{result='unverified'}
  }
  if(result==='frozen')throw Error('앞부분과 마지막 장면이 같은 프레임으로 기록되었습니다. 다시 생성해 주세요.');
  finishedVideo={blob,name};$('videoCheck').textContent=result==='ok'?'영상 길이 및 마지막 장면 샘플 확인 완료': '영상은 생성됐지만 이 브라우저에서 마지막 장면 자동 검증을 완료하지 못했습니다. 처음부터 재생해 확인하세요.';
  $('exportDetails').textContent=width+' × '+height+' · '+(Number.isFinite(duration)?duration.toFixed(2)+'초 실제 길이':'길이 자동 확인 불가')+' · '+(blob.size/1048576).toFixed(1)+' MB · '+(blob.type||'video');
  try{await seekVideo(v,0)}catch{}videoClock();$('exportResult').scrollIntoView({block:'nearest',behavior:'smooth'});return result;
 }catch(e){$('videoCheck').textContent='영상 검증 실패: '+e.message;v.removeAttribute('src');v.load();URL.revokeObjectURL(finishedUrl);finishedUrl=null;throw e}
}
$('replayVideo').onclick=async()=>{if(!finishedVideo)return;const v=$('exportPreview');try{v.currentTime=0;await v.play()}catch(e){$('videoCheck').textContent='재생 실패: '+e.message}};
$('pauseVideo').onclick=async()=>{if(!finishedVideo)return;const v=$('exportPreview');try{if(v.paused)await v.play();else v.pause()}catch(e){$('videoCheck').textContent='재생 실패: '+e.message}};
$('exportPreview').addEventListener('timeupdate',videoClock);$('exportPreview').addEventListener('loadedmetadata',videoClock);
$('exportPreview').addEventListener('error',()=>{if(finishedVideo)$('videoCheck').textContent='이 브라우저에서 재생 오류가 발생했습니다. 저장 후 사진 앱에서 확인하거나 다시 생성해 주세요.'});
$('saveVideo').onclick=()=>{if(!finishedVideo)return;let a=document.createElement('a');a.href=finishedUrl;a.download=finishedVideo.name;document.body.append(a);a.click();a.remove()};
$('shareVideo').onclick=async()=>{if(!finishedVideo)return;try{let file=new File([finishedVideo.blob],finishedVideo.name,{type:finishedVideo.blob.type}),payload={files:[file],title:'EARTH WAR'};if(navigator.share&&navigator.canShare?.(payload))await navigator.share(payload);else{ $('saveVideo').click();status('파일 저장을 사용하세요. 이 브라우저는 영상 파일 공유를 지원하지 않습니다.')}}catch(e){if(e.name!=='AbortError')status('공유 실패: '+e.message+' · 파일 저장 버튼을 이용하세요.')}};
$('export').onclick=async()=>{
 if(exporting)return;stopMusicTest();stop();
 if(!HTMLCanvasElement.prototype.captureStream||!window.MediaRecorder){status('이 브라우저는 영상 녹화를 지원하지 않습니다. 아이폰 Safari 또는 PC Chrome/Edge에서 직접 열어 주세요.');return}
 exporting=true;data=calc();const lockedData={...data},wantSound=$('sound').checked,width=Number($('exportQuality').value)||720,height=Math.round(width*16/9),format=$('exportFormat').value,controls=[...document.querySelectorAll('input,select,button')],disabled=controls.map(x=>x.disabled);
 controls.forEach(x=>x.disabled=true);let stream,source,dest,rec,recordFrame=0,watchdog,visibilityHandler,output,done,recordFailure,audioBuffer,audioCtx;let expectedEarly,expectedLate;
 try{
  status('영상 준비 중 · '+width+' × '+height);
  // Resume audio immediately within the original click, before asynchronous image preparation.
  if(wantSound){let audio=getAudio();if(!audio)throw Error('오디오를 사용할 수 없습니다. 전체 소리를 끄거나 다른 브라우저를 사용하세요.');await bounded(audio.resume(),5000,'오디오 시작 실패 · 전체 소리를 끄거나 Safari에서 다시 시도하세요.');if(audio.state!=='running')throw Error('오디오가 시작되지 않았습니다. Safari에서 직접 열어 주세요.');dest=audio.createMediaStreamDestination();audioCtx=audio;audioBuffer=audioTrack(audio,lockedData)}
  await imageReady();
  output=document.createElement('canvas');output.width=width;output.height=height;output.style.cssText='display:block;width:100%;height:auto;border-radius:6px';$('recordCanvasHost').append(output);$('recordMonitor').hidden=false;let oc=output.getContext('2d',{alpha:false});if(!oc)throw Error('영상 캔버스 생성 실패');
  // Generate reference samples before recording, and keep recording canvas attached to the visible document.
  try{render(1,lockedData,false);expectedEarly=sampleVideoFrame(reelCv);render(D-1,lockedData,false);expectedLate=sampleVideoFrame(reelCv)}catch{}
  const fps=width>=1080?24:30;let track=null;function draw(t){frame=t;render(t,lockedData,false);oc.imageSmoothingEnabled=width!==1080;oc.drawImage(reelCv,0,0,width,height);if(track&&typeof track.requestFrame==='function')try{track.requestFrame()}catch{}}
  draw(0);stream=output.captureStream(fps);track=stream.getVideoTracks()[0];if(!stream.getVideoTracks().length)throw Error('영상 트랙이 생성되지 않았습니다.');if(dest)dest.stream.getAudioTracks().forEach(track=>stream.addTrack(track));
  let choice=makeRecorder(stream,format,width);rec=choice.rec;let chunks=[];
  let rejectRecording;done=new Promise((resolve,reject)=>{rejectRecording=reject;rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};rec.onstop=resolve;rec.onerror=e=>reject(e.error||Error('녹화기 오류'))});done.catch(()=>{});
  recordFailure=new Promise((_,reject)=>{visibilityHandler=()=>{if(document.hidden)reject(Error('앱 전환 또는 화면 잠금으로 녹화가 중단되었습니다. 다시 시도하세요.'))};document.addEventListener('visibilitychange',visibilityHandler);watchdog=setTimeout(()=>reject(Error('녹화 시간 초과 · 540p 호환 모드로 다시 시도하세요.')),42000);});recordFailure.catch(()=>{});
  // One continuous MP4 rather than concatenated 250ms slices (Safari compatibility).
  rec.start();if(dest&&audioBuffer){let node=audioCtx.createBufferSource();node.buffer=audioBuffer;node.connect(dest);node.start();source={stop:()=>{try{node.stop()}catch{}}}}let start=performance.now(),lastIndex=-1,lastProgress=-1;
  await Promise.race([new Promise((resolve,reject)=>{function tick(now){try{let t=Math.min(D,(now-start)/1000),idx=Math.floor(t*fps);if(idx!==lastIndex||t===D){draw(t);lastIndex=idx}let progress=Math.floor(t/D*100);if(progress!==lastProgress){lastProgress=progress;status('영상 생성 '+progress+'% · 화면을 유지하세요.')}if(t<D)recordFrame=requestAnimationFrame(tick);else setTimeout(resolve,160)}catch(e){reject(e)}}recordFrame=requestAnimationFrame(tick)}),recordFailure,done.then(()=>{throw Error('녹화가 예상보다 일찍 종료되었습니다.')})]);
  if(rec.state==='inactive')throw Error('녹화가 중단되었습니다.');rec.stop();await Promise.race([bounded(done,10000,'녹화 파일 마무리 실패 · 호환 모드로 재시도하세요.'),recordFailure]);
  let type=rec.mimeType||chunks[0]?.type||choice.mime||'video/webm',ext=type.includes('mp4')?'mp4':'webm',blob=new Blob(chunks,{type});if(blob.size<1024)throw Error('영상 파일이 비어 있습니다. 540p 또는 다른 파일 형식을 선택해 주세요.');
  stream.getTracks().forEach(t=>t.stop());source?.stop();$('recordMonitor').hidden=true;output.remove();status('녹화 완료 · 실제 영상 확인 중...');
  const verified=await presentVideo(blob,'EARTH_WAR_S'+lockedData.season+'_D'+lockedData.day+'_'+lockedData.mode+'.'+ext,width,height,expectedEarly,expectedLate);try{preparePublishing(lockedData,true)}catch(e){postStatus('게시물 준비 실패: '+e.message)}
  status(ext.toUpperCase()+(verified==='ok'?' 생성 및 확인 완료':' 생성 완료 · 재생 확인 권장')+' · 아래 파일 저장 또는 공유 버튼을 눌러 주세요.');
 }catch(e){status('영상 생성 실패: '+(e?.message||e)+' · 모바일은 540p / 자동 형식으로 재시도해 주세요.')}
 finally{cancelAnimationFrame(recordFrame);clearTimeout(watchdog);$('recordMonitor').hidden=true;output?.remove();if(visibilityHandler)document.removeEventListener('visibilitychange',visibilityHandler);if(rec&&rec.state!=='inactive'){try{rec.stop()}catch{}}source?.stop();stream?.getTracks().forEach(t=>t.stop());dest?.stream.getTracks().forEach(t=>t.stop());controls.forEach((x,i)=>x.disabled=disabled[i]);$('saveVideo').disabled=!finishedVideo;$('shareVideo').disabled=!finishedVideo;$('saveCover').disabled=!coverFile;$('shareCover').disabled=!coverFile;exporting=false;try{update()}catch(e){status('화면 갱신 실패: '+e.message)}}
};

records=[];try{history()}catch(e){window.ewPreviewError(e.message)}try{update()}catch(e){window.ewPreviewError(e.message)}sync();imageReady().then(()=>{try{show(frame)}catch(e){window.ewPreviewError(e.message)}});window.earthwar={ready:imageReady,renderAt:t=>show(t),getData:calc,getTimeline:()=>timeline(calc()),getSafeLayout:()=>({...SAFE_LAYOUT}),getAudio:()=>{let a=new OfflineAudioContext(1,D*44100,44100);return Array.from(audioTrack(a,calc()).getChannelData(0))}};

})();
