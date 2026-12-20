import fs from 'node:fs/promises';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import {chromium} from 'playwright';
import path from 'node:path';

const BASE='https://ldnqxmwugtifjnwiurwp.supabase.co';
const ANON='sb_publishable_Fkdp1-uiLCAApWkvD8cSlw_A0VJHXlZ';
const VERSION=process.env.EW_GRAPH_VERSION||'v27.0';
const IG=process.env.EW_IG_ID||'',TOKEN=process.env.EW_META_TOKEN||'',ADMIN=process.env.EW_ADMIN_KEY||'';
const USER=(process.env.EW_IG_USERNAME||'earthwar.kr').toLowerCase();
const MODE=process.env.EW_MODE||'preview';
const OUT=path.resolve('earthwar-output');
const FPS=24,D=22, PIN='e6a718ada22cda0ffefc4a981f8f9db51e453d83';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const number=(n,name,max=100000000)=>{if(!Number.isSafeInteger(n)||n<0||n>max)throw Error('Invalid/missing '+name+'; no automatic zero substitution');return n};
const id=(n,name)=>{if(typeof n!=='string'||!/^\d{5,40}$/.test(n))throw Error('Missing/invalid '+name);return n};
const safeError=e=>{let msg=String(e?.message||e);for(let s of [TOKEN,ADMIN])if(s)msg=msg.replaceAll(s,'[redacted]');return msg.slice(0,600)};
const koreanClock=()=>{let p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());let v=Object.fromEntries(p.map(x=>[x.type,x.value]));return {date:v.year+'-'+v.month+'-'+v.day,minutes:+v.hour*60+(+v.minute)}};
async function json(url,opts={},label='request'){
 const res=await fetch(url,{...opts,signal:AbortSignal.timeout(60000),redirect:'error'});let value;
 try{value=await res.json()}catch{throw Error(label+' invalid response ('+res.status+')')}
 if(!res.ok||value?.error)throw Error(label+' failed ('+res.status+') '+String(value?.error?.message||value?.message||value?.error||'').slice(0,220));
 return value
}
async function rpc(op,p={}){return json(BASE+'/rest/v1/rpc/ew_automation',{method:'POST',headers:{apikey:ANON,'Content-Type':'application/json'},body:JSON.stringify({k:ADMIN,op,p})},'EARTH WAR '+op)}
async function graph(endpoint,fields={},method='GET'){
 if(!/^v\d+\.\d+$/.test(VERSION)||!/^(\d+)(\/[a-z_]+)?$/.test(endpoint))throw Error('Invalid Graph API endpoint');
 const u=new URL('https://graph.facebook.com/'+VERSION+'/'+endpoint);
 const form=new URLSearchParams(fields);
 if(method==='GET')u.search=form.toString();
 return json(u,{method,headers:{Authorization:'Bearer '+TOKEN,...(method==='POST'?{'Content-Type':'application/x-www-form-urlencoded'}:{})},...(method==='POST'?{body:form}:{})},'Meta '+endpoint)
}
async function ownedMedia(){
 let out=[],after='';for(let page=0;page<6;page++){
  let r=await graph(IG+'/media',{fields:'id,caption,media_product_type,timestamp',limit:'50',...(after?{after}:{})});
  if(!Array.isArray(r.data))throw Error('Meta media list unavailable');
  out.push(...r.data);if(!r.paging?.next||!r.paging?.cursors?.after)break;after=r.paging.cursors.after
 }return out
}
async function findMarker(marker){
 let list=await ownedMedia(),matches=list.filter(m=>m.media_product_type==='REELS'&&String(m.caption||'').split('\n').some(l=>l.trim()===marker));
 if(matches.length>1)throw Error('Duplicate publication marker detected; stop for operator review');
 return matches.length?id(matches[0].id,'published media'):null
}
async function readReelCounts(graph,source){
 const valid=v=>Number.isSafeInteger(v)&&v>=0&&v<=100000000;
 let m;
 try{m=await graph(source,{fields:'id,media_product_type,like_count,reposts_count,saved_count'});}
 catch{m=await graph(source,{fields:'id,media_product_type,like_count'});}
 if(m.id!==source||m.media_product_type!=='REELS')throw new Error('조회 대상이 이전 공식 릴스와 일치하지 않습니다.');
 async function metric(field,name,label){
  if(valid(m[field]))return m[field];
  const response=await graph(source+'/insights',{metric:name});
  const rows=Array.isArray(response?.data)?response.data.filter(x=>x.name===name&&x.period==='lifetime'):[];
  if(rows.length===1){
   const row=rows[0];
   const values=Array.isArray(row.values)&&row.values.length===1?row.values[0].value:undefined;
   const total=row.total_value?.value;
   if(valid(values)&&valid(total)&&values!==total)throw new Error(label+' 통계값 불일치');
   if(valid(values))return values;
   if(valid(total))return total;
  }
  throw new Error(label+' 수치가 게시물 필드와 Insights API 모두에서 제공되지 않았습니다. 0으로 대체하지 않습니다.');
 }
 return {likes:await metric('like_count','likes','좋아요'),reposts:await metric('reposts_count','reposts','리포스트'),saves:await metric('saved_count','saved','저장')};
}
async function metrics(state){
 let acct=await graph(IG,{fields:'id,username,followers_count'});
 if(String(acct.id)!==IG||String(acct.username).toLowerCase()!==USER)throw Error('Wrong Instagram account; expected '+USER);
 let f=number(acct.followers_count,'followers',2147483647),w=state.world;
 const desired=w.day===1?'EARTH WAR · S'+String(w.season).padStart(2,'0')+' / SEASON TEASER':'EARTH WAR · S'+String(w.season).padStart(2,'0')+' / DAY '+String(w.day-1).padStart(2,'0');
 let list=await ownedMedia(),source=state.previous_media_id;
 if(!source){let matches=list.filter(m=>m.media_product_type==='REELS'&&String(m.caption||'').split('\n')[0].trim()===desired);if(matches.length===1)source=matches[0].id;else if(process.env.EW_SEED_MEDIA_ID)source=process.env.EW_SEED_MEDIA_ID;else throw Error('Set EW_SEED_MEDIA_ID to the exact previous EARTH WAR reel (not a shortcode). No unique previous reel was found.');}
 id(source,'previous reel');
 if(!list.some(m=>m.id===source&&m.media_product_type==='REELS'))throw Error('Previous reel is not an owned Instagram Reel');
 return {...await readReelCounts(graph,source),followers:f,source_media_id:source}
}
function studioHTML(){
 let html=execFileSync('git',['show',PIN+':earth-war/index.html'],{encoding:'utf8',maxBuffer:4*1024*1024});
 let js=execFileSync('git',['show',PIN+':earth-war/studio-074.js'],{encoding:'utf8',maxBuffer:4*1024*1024});
 const at=js.lastIndexOf('records=[];try{history()}');
 if(at<0||!html.includes('<script src="./studio-074.js"></script>'))throw Error('Renderer contract changed');
 js=js.slice(0,at)+`window.earthwar={ready:imageReady};
 window.__ewAuto={
  async setup(job){
   await imageReady();await document.fonts.ready;
   cloud=job.snapshot;for(let [key,value] of Object.entries({season:job.season,day:job.day,hp:job.snapshot.hp,event:job.snapshot.event,likes:job.likes,reposts:job.reposts,saves:job.saves,lang:'both',mode:'battle',directionSeed:job.season*1000+job.day,musicVolume:85,fxVolume:55}))$(key).value=String(value);
   data=calc();return {...data}
  },
  frame(t){render(t,data,false);return reelCv.toDataURL('image/png').split(',')[1]},
  cover(){return makeCoverCanvas(data).toDataURL('image/jpeg',.95).split(',')[1]},
  copy(){return makePostCopy(data,'both')},
  audio(){const a=new OfflineAudioContext(1,D*44100,44100),v=audioTrack(a,data).getChannelData(0),ab=new ArrayBuffer(44+v.length*2),dv=new DataView(ab);
    const str=(i,s)=>{for(let j=0;j<s.length;j++)dv.setUint8(i+j,s.charCodeAt(j))};
    str(0,'RIFF');dv.setUint32(4,36+v.length*2,true);str(8,'WAVE');str(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,44100,true);dv.setUint32(28,88200,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);str(36,'data');dv.setUint32(40,v.length*2,true);
    for(let i=0;i<v.length;i++)dv.setInt16(44+2*i,Math.round(Math.max(-1,Math.min(1,v[i]))*32767),true);
    const u=new Uint8Array(ab);let s='';for(let i=0;i<u.length;i+=16384)s+=String.fromCharCode(...u.subarray(i,i+16384));return btoa(s)
  }
 };})();`;
 return html.replace('<script src="./studio-074.js"></script>',()=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>')
}
function verifyVideo(file){
 const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',file],{encoding:'utf8'}));
 const v=probe.streams.find(x=>x.codec_type==='video'),a=probe.streams.find(x=>x.codec_type==='audio');
 if(!v||v.codec_name!=='h264'||v.pix_fmt!=='yuv420p'||v.width!==1080||v.height!==1920||Number(v.nb_frames)!==FPS*D||!a||a.codec_name!=='aac'||Math.abs(Number(probe.format.duration)-D)>.1)throw Error('MP4 quality validation failed');
 const md5=execFileSync('ffmpeg',['-v','error','-i',file,'-an','-vf','fps=1,scale=96:170','-f','framemd5','-'],{encoding:'utf8'}).split('\n').filter(l=>l&&!l.startsWith('#')).map(l=>l.split(',').at(-1).trim());
 if(md5.length<21||new Set(md5).size<10||md5[0]===md5.at(-1))throw Error('Frozen or incomplete timeline detected');
 execFileSync('ffmpeg',['-v','error','-xerror','-i',file,'-f','null','-'],{stdio:'pipe'});
 return {duration:Number(probe.format.duration),frames:Number(v.nb_frames),uniqueSamples:new Set(md5).size,video:v.codec_name,audio:a.codec_name}
}
async function renderJob(job){
 await fs.mkdir(OUT,{recursive:true});const frames=path.join(OUT,'frames');await fs.mkdir(frames,{recursive:true});
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 let d,caption,cover;
 try{
  const page=await browser.newPage({viewport:{width:1280,height:1000},deviceScaleFactor:1});
  // The original studio is self-contained. Keep its renderer isolated from production data.
  await page.route('**/*',r=>r.abort());await page.setContent(studioHTML(),{waitUntil:'load'});
  await page.waitForFunction(()=>!!window.__ewAuto,undefined,{timeout:15000});
  d=await page.evaluate(j=>window.__ewAuto.setup(j),job);
  if(d.hp!==job.snapshot.hp||d.season!==job.season||d.day!==job.day||d.event!==job.snapshot.event||d.likes!==job.likes||d.reposts!==job.reposts||d.saves!==job.saves)throw Error('Renderer data mismatch');
  let audio=await page.evaluate(()=>window.__ewAuto.audio());await fs.writeFile(path.join(OUT,'audio.wav'),Buffer.from(audio,'base64'));
  cover=path.join(OUT,'cover.jpg');await fs.writeFile(cover,Buffer.from(await page.evaluate(()=>window.__ewAuto.cover()),'base64'));
  let post=await page.evaluate(()=>window.__ewAuto.copy());caption=post.caption+'\n\n'+post.tags+'\n\n'+job.marker;
  if([...caption].length>2200)throw Error('Caption exceeds platform limit');
  await fs.writeFile(path.join(OUT,'caption.txt'),caption);
  for(let i=0;i<FPS*D;i++){
   const frame=await page.evaluate(t=>window.__ewAuto.frame(t),i/FPS);
   await fs.writeFile(path.join(frames,String(i).padStart(4,'0')+'.png'),Buffer.from(frame,'base64'));
   if(i%120===0)console.log('Rendered frames '+i+'/'+(FPS*D));
  }
 }finally{await browser.close()}
 const file=path.join(OUT,'reel.mp4');
 execFileSync('ffmpeg',['-v','error','-y','-framerate',String(FPS),'-i',path.join(frames,'%04d.png'),'-i',path.join(OUT,'audio.wav'),'-c:v','libx264','-preset','fast','-crf','17','-maxrate','12M','-bufsize','24M','-pix_fmt','yuv420p','-g','48','-flags','+cgop','-c:a','aac','-b:a','128k','-ar','44100','-t',String(D),'-movflags','+faststart','-use_editlist','0',file],{stdio:'inherit'});
 const qc=verifyVideo(file);await fs.writeFile(path.join(OUT,'quality.json'),JSON.stringify({data:d,qc},null,2));
 await fs.rm(frames,{recursive:true,force:true});await fs.rm(path.join(OUT,'audio.wav'),{force:true});console.log('Quality verified',qc);
 return {file,cover,caption}
}
async function uploadCover(file,job){
 const result=await json(BASE+'/functions/v1/earthwar-cover',{method:'POST',headers:{apikey:ANON,'x-ew-admin':ADMIN,'x-ew-job-id':job.job_id,'Content-Type':'image/jpeg'},body:await fs.readFile(file)},'Cover upload');
 const u=new URL(result.url);if(u.origin!==BASE||!u.pathname.includes('/earthwar-auto-covers/'))throw Error('Invalid signed cover URL');return u.href
}
async function uploadVideo(container,uri,file){
 const u=new URL(uri);if(u.origin!=='https://rupload.facebook.com'||!u.pathname.endsWith('/'+container))throw Error('Invalid Meta upload URI');
 const bytes=await fs.readFile(file);
 let res=await json(u,{method:'POST',headers:{Authorization:'OAuth '+TOKEN,offset:'0',file_size:String(bytes.length),'Content-Type':'application/octet-stream'},body:bytes},'Reels binary upload');
 if(res.success!==true)throw Error('Meta upload not confirmed');
}
async function waitContainer(container){
 for(let i=0;i<30;i++){let s=await graph(container,{fields:'status_code'});
  if(s.status_code==='FINISHED')return;
  if(['ERROR','EXPIRED','PUBLISHED'].includes(s.status_code))throw Error('Container '+s.status_code+'; review job before retry');
  await sleep(10000)
 }throw Error('Meta processing timed out; same container retained')
}
async function main(){
 if(MODE==='preview'){
  const job={season:1,day:1,likes:1200,reposts:70,saves:140,marker:'EW-S01-D01-PREVIEW',snapshot:{hp:150000,event:'none',season:1,day:1,featured:[]}};
  await renderJob(job);console.log('Preview only: no SNS access or database mutation');return
 }
 if(!['check','publish'].includes(MODE))throw Error('Unknown mode');
 id(IG,'IG account ID');if(!TOKEN||!ADMIN)throw Error('Configure EW_META_TOKEN and EW_ADMIN_KEY as GitHub Actions secrets');
 let state=await rpc('status'),w=state.world,job=state.job;
 // Never publish to a different account, including recovery runs.
 let acct=await graph(IG,{fields:'id,username,followers_count'});if(acct.id!==IG||String(acct.username).toLowerCase()!==USER)throw Error('Account verification failed');
 if(MODE==='check'){
  if(!state.job&&w.status==='active')await metrics(state);
  console.log('Account, admin access and current media access verified. No writes.');return
 }
 if(w.status!=='active'){console.log('Season ended; no publication');return}
 const keys={season:w.season,day:w.day,...(job?{job_id:job.job_id}:{})};
 if(job?.stage==='committed'){console.log('Already committed');return}
 if(job?.stage==='posted'){await rpc('finish',keys);console.log('Recovered database settlement');return}
 if(job?.stage==='publishing'){
  const found=await findMarker(job.marker);
  if(!found)throw Error('Previous publish outcome uncertain. No duplicate upload attempted; check account and rerun reconciliation.');
  await rpc('posted',{...keys,media_id:found});await rpc('finish',keys);console.log('Reconciled published reel');return
 }
 if(!job){
  let now=koreanClock();if(process.env.EW_SCHEDULED==='true'&&now.minutes>=18*60&&now.minutes<19*60+50){await sleep(Math.max(0,new Date(now.date+'T19:50:00+09:00').getTime()-Date.now()));now=koreanClock()}if(now.minutes<18*60||now.minutes>=21*60)throw Error('New daily job must be reserved 18:00–21:00 KST');
  if(w.rounds?.some(r=>r.vote_close_date===now.date)){console.log('Today already settled');return}
  // The exact source is validated against this account and never counted twice.
  const m=await metrics(state);job=await rpc('reserve',{...keys,...m});keys.job_id=job.job_id;
 }
 if(job.close_date!==koreanClock().date)throw Error('Previous-day unpublished job retained for operator review; no stale automatic publication');
 if(job.stage==='reserved'){
  let pack=await renderJob(job);
  let cover=await uploadCover(pack.cover,job);
  let container=await graph(IG+'/media',{media_type:'REELS',upload_type:'resumable',caption:pack.caption,cover_url:cover,share_to_feed:'true'},'POST');
  let cid=id(container.id,'container ID');await uploadVideo(cid,container.uri,pack.file);
  job=await rpc('container',{...keys,container_id:cid})
 }
 if(job.stage!=='container')throw Error('Unexpected job state');
 await waitContainer(job.container_id);
 // Scheduled runs may prepare early, but must never publish before 20:00 KST.
 if(process.env.EW_SCHEDULED==='true'){
  let now=koreanClock();if(now.date===job.close_date&&now.minutes<1200){
   let target=new Date(job.close_date+'T20:00:00+09:00').getTime();await sleep(Math.max(0,target-Date.now()))
  }
 }
 // Check caption marker before any publish operation, and persist intent before the non-idempotent call.
 let previous=await findMarker(job.marker);
 await rpc('publishing',keys);
 if(previous){await rpc('posted',{...keys,media_id:previous})}
 else{
  const posted=await graph(IG+'/media_publish',{creation_id:job.container_id},'POST');
  const mediaId=id(posted.id,'published media ID');
  // API confirmation is durable before public HP changes.
  await rpc('posted',{...keys,media_id:mediaId})
 }
 await rpc('finish',keys);console.log('Published and committed');
}
main().catch(e=>{console.error(safeError(e));process.exitCode=1});
