'use strict';
// UI enhancement for the already isolated practice game mode.
if (process.argv[1] && /(?:^|[/\\])server\.js$/.test(process.argv[1])) {
  const fs=require('node:fs'),path=require('node:path');
  const file=path.join(__dirname,'index.html');
  const html=fs.readFileSync(file,'utf8');
  const target='<button class="wide outline" data-do="join-modal">방 참여하기</button></section>';
  const replacement='<button class="wide outline" data-do="join-modal">방 참여하기</button><button class="wide practice-home" data-do="practice">혼자 연습하기</button></section>';
  if (!html.includes(target) && !html.includes('practice-home')) throw new Error('Practice home UI could not be located');
  if (!html.includes('practice-home')) fs.writeFileSync(file,html.replace(target,replacement).replace('</style>', '.home .practice-home{background:#dbf2ee;color:#236a60;border-color:#b7e4e0;}\n</style>'));
  // Content expansion: situation and card RNG are independent.
  const server=path.join(__dirname,'server.js');
  const src=fs.readFileSync(server,'utf8');
  if (!src.includes('const INDEPENDENT_WORDS_V2=')) {
    const scenarios=["친구가 어젯밤 어디 있었는지 숨기고 있어요.","친구가 생일 선물을 잃어버렸어요.","여행 중 숙소 예약이 사라졌어요.","친구가 이상한 소문을 듣고 찾아왔어요.","친구가 빌려 간 돈을 돌려주지 않아요.","친구가 약속 시간에 세 시간이나 늦었어요.","냉장고에 넣어 둔 음식을 누군가 먹었어요.","친구가 내 우산을 잃어버렸어요.","친구가 갑자기 새벽에 집 앞에 찾아왔어요.","택배 상자를 열었더니 주문하지 않은 물건이 들어 있어요.","친구가 단톡방에서 갑자기 나갔어요.","친구가 내 비밀을 다른 사람에게 말했어요.","친구가 모임에 못 나온 이유를 숨기고 있어요.","친구가 내 흑역사 사진을 가지고 있어요.","친구가 약속 장소를 혼자 바꿨어요.","친구가 내 이름으로 음식을 주문했어요.","친구가 며칠째 연락을 받지 않아요.","친구가 갑자기 엄청난 돈을 자랑해요.","친구가 내 생일을 전혀 다른 날짜로 기억해요.","친구가 나와 똑같은 옷을 입고 나타났어요.","친구가 전 애인에게 연락을 받았어요.","소개팅 장소에 친구가 나타났어요.","친구가 몰래 연애하고 있다는 소문이 돌아요.","친구가 고백하려다가 엉뚱한 사람에게 문자를 보냈어요.","친구가 데이트 비용을 전부 나에게 빌리려 해요.","친구가 소개팅 상대의 이름을 잊어버렸어요.","친구가 연애 상담을 요청했는데 이야기가 이상해요.","친구가 커플 사진 속 사람을 모른다고 주장해요.","친구가 짝사랑 상대에게 보낼 편지를 나에게 줬어요.","친구가 첫 데이트에 지각한 이유를 설명하고 있어요.","시험지가 공개되기 전에 답안이 사라졌어요.","조별 과제 발표 자료가 통째로 사라졌어요.","친구가 학교에 잠옷을 입고 왔어요.","회의에서 엉뚱한 파일이 화면에 떴어요.","친구가 면접관에게 이상한 자기소개를 했어요.","과제를 제출했는데 친구 이름이 적혀 있어요.","친구가 수업 시간에 갑자기 박수를 쳤어요.","점심시간에 도시락이 서로 바뀌었어요.","선생님이 교실에서 주인 없는 가방을 발견했어요.","친구가 퇴근한 뒤 다시 회사에 들어간 이유를 설명해요.","친구가 식당에서 갑자기 주인 행세를 하기 시작했어요.","친구가 내 휴대폰으로 엉뚱한 사람에게 전화를 걸었어요.","친구가 내 얼굴을 그린 그림을 경매에 내놨어요.","친구가 반려동물 생일 파티에 정장을 입고 오라고 해요.","친구가 노래방에서 예약한 곡이 전부 동요예요.","친구가 한 달 동안 배달 음식만 먹은 이유를 설명해요.","친구가 길에서 처음 본 사람에게 자기 생일 선물을 받았어요.","친구가 동네 축제에 몰래 참가해 상을 받아 왔어요.","친구가 장바구니에 똑같은 물건만 열 개 담았어요.","친구가 갑자기 자기 집의 규칙을 스무 개나 만들었어요.","공항에서 친구의 캐리어만 바뀌었어요.","여행 중 친구가 지도와 반대 방향으로 안내해요.","친구가 기차에서 내릴 역을 놓쳤어요.","친구가 여행 경비를 전부 기념품에 썼어요.","호텔 방에 들어갔는데 이상한 환영 메시지가 있어요.","친구가 바닷가에서 주운 물건을 보물이라고 해요.","친구가 예약한 식당이 실제로 존재하지 않아요.","무인도에 도착했는데 친구가 여유롭게 웃고 있어요.","친구가 여행 사진을 전부 엉뚱한 곳에서 찍었어요.","친구가 해외에서 자신이 유명인이라고 주장해요.","현관 앞에 보낸 사람 없는 편지가 도착했어요.","친구의 가방에서 정체불명의 열쇠가 나왔어요.","밤마다 빈방에서 음악이 들려요.","가족사진에 처음 보는 사람이 찍혀 있어요.","친구가 길에서 주운 일기장을 읽지 말라고 해요.","엘리베이터가 존재하지 않는 층에 멈췄어요.","친구가 모두의 생일을 정확히 예언하고 있어요.","시계가 모두 같은 시각에 멈췄어요.","집 앞에 똑같은 신발 한 짝이 매일 놓여 있어요.","친구가 어제 본 사람이 오늘은 존재하지 않는다고 해요.","친구가 자신은 미래에서 왔다고 주장해요.","친구가 고양이와 대화할 수 있다고 주장해요.","길을 걷다가 친구가 왕으로 임명됐어요.","친구가 갑자기 냉장고에게 사과하고 있어요.","친구가 자신을 닮은 로봇을 데려왔어요.","친구가 갑자기 모든 음식이 말한다고 주장해요.","친구가 달을 샀다는 계약서를 보여 줘요.","친구가 자신이 어제 투명 인간이었다고 해요.","친구가 비둘기에게 중요한 약속을 했어요.","친구가 세탁기 안에서 다른 세계를 발견했다고 해요.","마법 학교에서 친구의 마법봉이 사라졌어요.","용이 집 앞에 찾아와 빚을 갚으라고 해요.","친구가 소원을 하나 들어주는 동전을 주웠어요.","친구가 시간을 되돌렸다는데 모두 기억이 달라요.","친구가 저주받은 모자를 벗지 못하고 있어요.","요정이 친구의 이름을 가져갔어요.","친구가 꿈에서 만난 사람을 현실에서 발견했어요.","마법 상점에서 산 물건이 갑자기 말을 걸어요.","친구가 왕국의 비밀 지도를 가지고 있어요.","친구가 하루 동안 동물로 변했었다고 주장해요.","모임 회비가 사라졌는데 아무도 모른다고 해요.","친구가 사총사 단체 사진을 혼자 편집했어요.","모임 장소에 네 명이 전부 다른 시간에 도착했어요.","친구가 다 같이 먹기로 한 음식을 혼자 먹었어요.","친구가 사총사 여행 계획을 몰래 바꿨어요.","친구가 단톡방에 올린 사진을 급하게 삭제했어요.","친구가 노래방에서 부른 노래를 기억하지 못해요.","친구가 모임에서 벌칙을 피하려고 변명하고 있어요.","친구가 다 같이 찍은 영상의 마지막 부분을 숨겼어요.","친구가 사총사에게 정체불명의 선물을 하나씩 줬어요."];
    const words=["사진","어제","노래방","전화","약속","회사","택시","집","가족","동생","엄마","친구","카페","새벽","지갑","문자","영화","버스","비밀","시간","편의점","게임","우산","알바","배터리","지도","비밀번호","잠옷","경찰","거짓말","선물","생일","케이크","상자","편지","가방","노래","포장","택배","학교","열쇠","반지","신발","서랍","공원","고양이","예약","호텔","여행","비행기","캐리어","여권","숙소","돈","카드","바다","밤","모래","사장님","소문","영상","시험","운동장","선생님","책상","배달","커피","냉장고","세탁기","전자레인지","청소기","선풍기","에어컨","리모컨","텔레비전","충전기","이어폰","양말","베개","이불","커튼","거울","비누","칫솔","치약","수건","휴지","샴푸","드라이기","빗자루","빨래","건전지","가위","테이프","포스트잇","물티슈","안경","렌즈","손목시계","모자","장갑","슬리퍼","운동화","목도리","단추","지퍼","주머니","옷걸이","신문","달력","형광등","전구","창문","문고리","수도꼭지","쓰레기통","김치","라면","떡볶이","순대","튀김","피자","치킨","햄버거","감자튀김","고구마","초콜릿","사탕","젤리","수박","바나나","딸기","포도","귤","망고","파인애플","멜론","오이","당근","양파","마늘","버섯","감자","양배추","깻잎","고추장","간장","식초","설탕","소금","후추","우유","요구르트","치즈","버터","계란","삼겹살","소시지","두부","김밥","초밥","만두","짜장면","짬뽕","붕어빵","호떡","아이스크림","솜사탕","팝콘","빙수","식빵","도넛","국밥","미역국","갈비탕","도시락","소금빵","와플","딸기잼","꿀","탄산수","주스","콜라","빨대","강아지","햄스터","비둘기","펭귄","기린","코끼리","사자","호랑이","판다","너구리","여우","늑대","곰","토끼","고릴라","원숭이","낙타","하마","악어","거북이","도마뱀","뱀","개구리","문어","오징어","해파리","상어","고래","돌고래","금붕어","물고기","참새","독수리","까마귀","올빼미","앵무새","오리","백조","공작","타조","모기","개미","벌","나비","메뚜기","잠자리","거미","달팽이","지렁이","바퀴벌레","달","태양","별","무지개","구름","안개","벼락","번개","눈사람","얼음","폭포","강","산","언덕","사막","숲","동굴","화산","섬","정글","벚꽃","장미","튤립","해바라기","선인장","소나무","낙엽","조개","진주","보석","유성","우주","행성","은하수","블랙홀","지구","외계인","우주선","로봇","공룡","유령","마법사","용","요정","왕관","보물","지도책","마법봉","수정구슬","타임머신","투명인간","좀비","인어","미라","거인","트롤","괴물","기차","지하철","자전거","오토바이","헬리콥터","트럭","구급차","소방차","유람선","잠수함","킥보드","스케이트보드","신호등","횡단보도","정류장","주유소","터널","다리","고속도로","교차로","운전면허","교통카드","영수증","주차장","고속버스","공항","여객선","관람차","케이블카","병원","약국","도서관","미술관","박물관","놀이공원","동물원","수족관","빵집","시장","식당","화장실","욕실","체육관","수영장","정육점","미용실","세탁소","은행","우체국","경찰서","소방서","교무실","창고","옥상","지하실","엘리베이터","계단","분수대","분식집","찜질방","목욕탕","캠핑장","회전문","대기실","회의실","방송국","의사","간호사","약사","변호사","판사","소방관","마술사","광대","과학자","배우","가수","작가","기자","화가","요리사","정비사","우체부","경비원","탐정","기사","감독","댄서","군인","동기","후임","선임","교장선생님","동창","사촌","할머니","할아버지","부모님","이웃","손님","배달원","면접관","친구들","조교","축구","농구","야구","배구","탁구","테니스","배드민턴","줄넘기","아령","철봉","등산","달리기","팔굽혀펴기","수영","스노보드","보드게임","주사위","바둑","체스","퍼즐","트럼프","종이접기","만화","애니메이션","소설","일기장","악보","베이스","기타","드럼","피아노","바이올린","트럼펫","마이크","오디션","콘서트","응원봉","마라톤","메달","트로피","휘슬","골대","유니폼","박수","웃음","눈물","재채기","하품","딸꾹질","코골이","악수","포옹","사과","고백","변명","부탁","소원","꿈","추억","도전","모험","운명","기적","우연","사건","실수","오해","수상함","질투","용기","겁쟁이","침묵","박자","리듬","계획","비상금","회비","용돈","통장","계산기","동전","복권","쿠폰","할인","세일","벌금","계약서","신청서","증명사진","서명","도장","명함","알람","시간표","성적표","학급일지","숙제","답안지","칠판","분필","지우개","필통","연필","볼펜","자","노트","공책","풍선","비눗방울","색종이","꽃다발","장난감","레고","인형","곰인형","로켓","연","꼬리표","스티커","손전등","자물쇠","망원경","돋보기","나침반","돗자리","텐트","침낭","모닥불","바구니","양동이","물총","보온병","도시락통","빨간펜","테니스공","골프공","축구공","고무줄","리본","종이컵","머그컵","프라이팬","냄비","국자","젓가락","숟가락","접시","포크","도마","믹서기","가스레인지","번지점프","딱지치기","고무장갑","전투화","생활관","점호","휴가","점호방송","PX","전투복","세면백","팔각모","보급품","손톱깎이","깔창","군번줄","세탁망","소화기","심폐소생술","비상구","확성기","호루라기","구명조끼","낚싯대","고무보트","산소통","왕복표","식권","기념품","스노클","캠코더","셀카봉","스피커","블루투스","손풍기","보조배터리","액자","포스터","간판","전단지","간식통","해적기사","해적","망토","투구","갑옷","왕자","공주","기사단","성문","탑","왕국","호박마차","빗자루질","도깨비","용왕","별자리","부적","두루마리","망원렌즈","타로카드","수정","목걸이","팔찌","귀걸이","머리핀","머리띠","가발","콧수염","분장","물감","스케치북","크레파스","색연필","팔레트","앞치마","스팽글","종이비행기","종이학","풍차","회전목마","장화","우비","우체통","벨소리","고장","경보음","진동","무전기","초인종","종소리","기적소리","풍선껌"];
    const marker='const colors=';
    const drawMarker="r.words=s[1].split(' ');";
    if (!src.includes(marker)||!src.includes(drawMarker)) throw Error('Game content integration point not found');
    const next=src.replace(marker,'const INDEPENDENT_WORDS_V2='+JSON.stringify(words)+'; scenarios.splice(0,scenarios.length,...'+JSON.stringify(scenarios.map(s=>[s,""]))+');\n'+marker).replace(drawMarker,'r.words=INDEPENDENT_WORDS_V2;');
    fs.writeFileSync(server,next);
    console.log('Game content V2: '+scenarios.length+' situations, '+words.length+' independent words');
  }

  // V1.3: readiness, replay, complete result recap, isolated self-tests.
  const serverText=fs.readFileSync(server,'utf8');
  const replaceRequired=(str,from,to)=>{if(!str.includes(from))throw Error('Missing integration: '+from.slice(0,80));return str.replace(from,to)};
  if(!serverText.includes('function runGameSelfTestsV3(')){
    let v=serverText;
    v=replaceRequired(v,"name,bot,hand:[]","name,bot,ready:!!bot,hand:[]");
    v=replaceRequired(v,"r.round=1;r.turn=0;r.history=[];","r.round=1;r.turn=0;r.history=[];r.resultPlayers=null;r.pending=null;");
    v=replaceRequired(v,"r.phase='result';r.deadline=0;return","r.phase='result';r.deadline=0;r.resultPlayers=r.players.map((p,i)=>({name:p.name,score:p.score,color:colors[i]}));return");
    v=replaceRequired(v,"discarded:!!x.discard})),scenario:","discarded:!!x.discard,ready:!!x.ready})),resultPlayers:r.resultPlayers||null,scenario:");
    v=replaceRequired(v,"case 'start':if(r.phase!=='lobby'||r.host!==token||r.players.length!==r.capacity)throw Error('모든 참가자가 모이면 시작할 수 있어요.');","case 'ready':if(r.phase!=='lobby'||r.practice)throw Error('대기실에서만 준비할 수 있어요.');p.ready=!p.ready;break;case 'start':if(r.phase!=='lobby'||r.host!==token||r.players.length!==r.capacity||!r.players.every(x=>x.ready))throw Error('모든 참가자가 준비 완료해야 시작할 수 있어요.');");
    v=replaceRequired(v,"else{r.phase='lobby';r.history=[];r.deadline=0;}","else{r.phase='lobby';r.history=[];r.resultPlayers=null;r.deadline=0;r.selectDeadline=0;r.round=1;r.turn=0;r.pending=null;r.locked=false;r.scenario=null;for(const x of r.players){x.ready=false;x.score=0;x.hand=[];x.selected=[];x.draft='';x.discard=null;}}");
    v=replaceRequired(v,"p.draft=String(a.text||'').slice(0,1000);if(!r.locked&&p.selected.length!==r.round)","p.draft=String(a.text||'').slice(0,1000);if(!r.locked&&Array.isArray(a.cards)){const cards=[...new Set(a.cards)];if(cards.length===r.round&&cards.every(x=>p.hand.includes(x)))p.selected=cards;}if(!r.locked&&p.selected.length!==r.round)");
    const testCode = String.raw`
function runGameSelfTestsV3(){
 const assert=(x,m)=>{if(!x)throw Error('V1.3 self-test: '+m)};
 const reject=(f,m)=>{let ok=false;try{f()}catch{ok=true}assert(ok,m)};
 const results=[];
 for(const n of [2,3,4]){
  let a=action({type:'create',name:'QA host',capacity:n},''),host=a.token,r=shared,ids=[host];
  for(let i=1;i<n;i++)ids.push(action({type:'join',name:'QA '+i},'').token);
  reject(()=>action({type:'join',name:'overflow'},''),'capacity');
  reject(()=>action({type:'start'},host),'not ready');
  ids.forEach(t=>action({type:'ready'},t));
  assert(view(r,host).players.every(p=>p.ready),'ready view');
  reject(()=>action({type:'start'},ids[1]),'host only');
  action({type:'ready'},ids[1]);reject(()=>action({type:'start'},host),'unready');
  action({type:'ready'},ids[1]);action({type:'start'},host);
  assert(r.words.length>=400&&scenarios.length===100,'content');
  for(let round=1;round<=5;round++){
   for(let j=0;j<n;j++){
    const p=active(r),q=next(r);assert(r.phase==='speak'&&r.round===round&&p.hand.length===5,'turn / hand');
    assert(view(r,p.id).hand.length===5&&!view(r,'bad').hand,'private hand');
    let cards=p.hand.slice(0,round);action({type:'select',cards},p.id);
    if(round===1&&j===0){reject(()=>action({type:'submit',text:'',cards},p.id),'invalid manual');r.deadline=0;tick(r);assert(r.pending.invalid,'automatic failure');}
    else action({type:'submit',text:cards.join(' '),cards},p.id);
    assert(r.phase==='judge','judge');reject(()=>action({type:'judge',yes:true},p.id),'judge auth');
    if(round===2&&j===0){r.deadline=0;tick(r)}else action({type:'judge',yes:j!==1},q.id);
   }
   if(round<5){assert(r.phase==='discard','discard stage');for(const p of r.players){assert(p.hand.length===6,'refill');action({type:'discard',word:p.hand[0]},p.id)}assert(r.players.every(p=>p.hand.length===5),'discard count')}
  }
  assert(r.phase==='result'&&r.history.length===n*5&&r.resultPlayers.length===n,'result transcript');
  assert(r.resultPlayers.reduce((a,p)=>a+p.score,0)===r.history.filter(m=>m.verdict==='실패').length,'score agrees');
  const members=r.players.map(p=>p.id).sort().join(',');
  action({type:'again'},host);assert(r.phase==='lobby'&&r.players.map(p=>p.id).sort().join(',')===members&&r.players.every(p=>!p.ready),'same room rematch');
  action({type:'close'},host);assert(!shared,'close');results.push(n+'P five rounds ready/replay/score/timeouts');
 }
 const t=action({type:'practice',name:'QA solo'},'').token,r=privateRooms.get(t);
 let limit=0;
 while(r.phase!=='result'&&limit++<80){
  if(r.phase==='speak'){const p=active(r);if(p.bot){r.botAt=0;tick(r)}else{const cards=p.hand.slice(0,r.round);action({type:'submit',cards,text:cards.join(' ')},t)}}
  else if(r.phase==='judge'){if(next(r).bot){r.botAt=0;tick(r)}else action({type:'judge',yes:true},t)}
  else if(r.phase==='discard'){if(!r.players.find(p=>p.id===t).discard)action({type:'discard',word:r.players.find(p=>p.id===t).hand[0]},t);r.botAt=0;tick(r)}
 }
 assert(r.phase==='result'&&r.history.length===10,'solo result');
 action({type:'again'},t);assert(r.phase==='speak'&&r.round===1,'solo replay');action({type:'leave'},t);assert(!privateRooms.has(t),'solo cleanup');
 console.log('V1.3 SELFTEST PASS: '+results.join('; ')+'; solo 5 rounds / replay');
}
runGameSelfTestsV3();
`;
    v=replaceRequired(v,'http.createServer(async(req,res)=>',testCode+'\nhttp.createServer(async(req,res)=>');
    fs.writeFileSync(server,v);
  }
  let page=fs.readFileSync(file,'utf8');
  if(!page.includes('function renderRoomSummaryV3(')){
    const css = '.lobby.summary{min-height:0;overflow-y:auto;justify-content:flex-start;padding-bottom:calc(20px + env(safe-area-inset-bottom));}.lobby.summary .notice{text-align:center}.result-person{background:white;border:1px solid var(--line);border-radius:12px;padding:12px}.result-person h3{margin:0 0 7px;font-size:16px}.result-person p{margin:0;line-height:1.7;color:#51657a;font-size:13px}.result-row{border-bottom:1px solid var(--line);padding:11px 3px;overflow-wrap:anywhere}.result-row p{white-space:pre-wrap;margin:7px 0;line-height:1.6}.result-row small{color:#617188}.ready-yes{color:#21836b!important;font-weight:750}.ready-no{color:#8492a4!important}.summary .wide{flex-shrink:0}.report-image{display:block;max-width:100%;height:auto;margin:12px auto;border-radius:8px;border:1px solid var(--line)}.report-download{display:flex;align-items:center;justify-content:center;color:white;text-decoration:none;border-radius:10px;padding:13px;background:var(--blue);font-weight:700;margin:10px 0}.result-actions{display:grid;gap:8px}';
    page=replaceRequired(page,'</style>',css+'\n</style>');
    page=replaceRequired(page,"s.players?.map(p=>p.discarded).join(',')","s.players?.map(p=>[p.discarded,p.ready,p.name].join(':')).join(',')");
    page=replaceRequired(page,"await api('submit',{text:localDraft})","await api('submit',{text:localDraft,cards:localSelected})");
    page=replaceRequired(page,"if(d==='close-modal'){closeModal();return}","if(d==='close-modal'){closeModal();return}if(d==='export-result'){showResultImageV3();return}if(d==='share-result'){shareResultV3();return}");
    const a=page.indexOf("if(s.phase==='lobby'||s.phase==='result'){"),b=page.indexOf('const mine=s.turn===s.me',a);
    if(a<0||b<0)throw Error('Room renderer unavailable');
    page=page.slice(0,a)+"if(s.phase==='lobby'||s.phase==='result'){renderRoomSummaryV3(s);return}"+page.slice(b);
    const browserCode = String.raw`
let resultBlobV3=null,resultUrlV3=null;
function statsV3(s){
 const players=(s.resultPlayers||s.players).map(p=>{const ms=s.history.filter(m=>m.name===p.name),accepted=ms.filter(m=>m.verdict==='납득').length;return {...p,total:ms.length,accepted,failed:ms.length-accepted,cards:ms.reduce((a,m)=>a+m.cards.length,0),chars:ms.reduce((a,m)=>a+m.text.length,0)}});
 players.sort((a,b)=>a.score-b.score);const best=players[0]?.score||0,worst=players.at(-1)?.score||0;
 return players.map(p=>({...p,rank:1+players.filter(x=>x.score<p.score).length,best:p.score===best,worst:p.score===worst,rate:p.total?Math.round(p.accepted*100/p.total):0}));
}
function renderRoomSummaryV3(s){
 const result=s.phase==='result',top='<div class="top"><button data-do="leave">나가기</button><b>'+(result?'게임 결과':'대기실')+'</b><button data-do="help">방법</button><span></span></div>';
 if(!result){
  const me=s.players[s.me],ready=s.players.length===s.capacity&&s.players.every(p=>p.ready);
  app.innerHTML=top+'<section class="lobby summary"><h2>사총사 대기실</h2><div class="notice">'+s.players.length+' / '+s.capacity+'명 참여 · '+s.players.filter(p=>p.ready).length+'명 준비 완료</div>'+s.players.map((p,i)=>'<div class="person"><span class="avatar" style="background:'+p.color+'">'+esc(p.name[0])+'</span><span class="name">'+esc(p.name)+(i===s.me?' (나)':'')+'</span><span class="score '+(p.ready?'ready-yes':'ready-no')+'">'+(p.ready?'✓ 준비 완료':'준비 중')+'</span></div>').join('')+'<button class="wide '+(me?.ready?'outline':'blue')+'" data-do="ready">'+(me?.ready?'준비 취소':'준비 완료')+'</button>'+(s.host?'<button class="wide blue" data-do="start" '+(ready?'':'disabled')+'>게임 시작</button><button class="wide" data-do="close">방 종료</button>':'<div class="notice">모두 준비하면 방장이 게임을 시작해요.</div>')+'</section>';return;
 }
 const stats=statsV3(s),ties=stats.every(p=>p.score===stats[0]?.score),winners=stats.filter(p=>p.best).map(p=>p.name).join(', ');
 const rows=s.history.map((m,i)=>'<div class="result-row">'+(i===0||s.history[i-1].round!==m.round?'<div class="round">ROUND '+String(m.round).padStart(2,'0')+'</div>':'')+'<b>'+esc(m.name)+'</b> <small>'+esc(m.verdict||'')+'</small><p>'+esc(m.text)+'</p><div class="tags">'+m.cards.map(w=>'<span class="tag">'+esc(w)+'</span>').join('')+'</div><small>판정: '+esc(m.judge)+'</small></div>').join('');
 app.innerHTML=top+'<section class="lobby summary"><h2>게임 종료!</h2><div class="scenario"><span class="tag">상황</span>'+esc(s.scenario)+'</div><div class="notice"><b>'+(ties?'전원 동점!':'최고의 대화왕 · '+esc(winners))+'</b><br>총 '+s.history.length+'회 발언 · 5라운드</div>'+stats.map(p=>'<div class="result-person"><h3>'+p.rank+'위　'+esc(p.name)+(ties?' · 공동 순위':p.best?' · 대화왕':p.worst?' · 패배':'')+'</h3><p>실패 '+p.score+'점 · 납득률 '+p.rate+'%<br>납득 '+p.accepted+'회 · 발언 '+p.total+'회 · 사용 카드 '+p.cards+'장 · '+p.chars+'글자</p></div>').join('')+'<div class="result-actions"><button class="wide blue" data-do="export-result">결과 및 전체 대화 이미지 저장</button>'+(s.host?'<button class="wide" data-do="again">'+(s.practice?'다시 연습하기':'같은 방에서 다시 하기')+'</button><button class="wide" data-do="close">방 종료</button>':'<div class="notice">방장이 다시 하기를 누르면 같은 대기실로 돌아가요.</div>')+'</div><h2>전체 대화 기록</h2>'+rows+'</section>';
}
function showResultImageV3(){
 if(state.phase!=='result')return;const s=state,stats=statsV3(s),ties=stats.every(p=>p.score===stats[0]?.score);
 const c=document.createElement('canvas'),ctx=c.getContext('2d'),W=850,pad=42,lines=[];let y=45;
 const font=(size,bold)=> (bold?'700 ':'500 ')+size+'px "Apple SD Gothic Neo","Noto Sans KR",sans-serif';
 function line(text,size=24,bold=false,color='#243650',indent=0){
   ctx.font=font(size,bold);const width=W-2*pad-indent;let row='';
   const push=()=>{lines.push({text:row,x:pad+indent,y,size,bold,color});y+=Math.ceil(size*1.5);row=''};
   for(const ch of String(text)){if(ch==='\n'){push();continue}if(row&&ctx.measureText(row+ch).width>width)push();row+=ch}push();
 }
 function gap(n=14){y+=n}
 line('너 지금 무슨말을 하는거야?',36,true,'#3867d9');line('사총사 · 게임 결과',28,true);gap();line('상황  '+s.scenario,25,true,'#26766a');gap();
 line(ties?'전원 동점':'대화왕  '+stats.filter(p=>p.best).map(p=>p.name).join(', '),27,true);line('5라운드 · 전체 발언 '+s.history.length+'회');gap();
 for(const p of stats){line(p.rank+'위  '+p.name+(ties?' · 공동 순위':p.best?' · 대화왕':p.worst?' · 패배':''),27,true);line('실패 '+p.score+'점 · 납득률 '+p.rate+'% · 납득 '+p.accepted+'회',23);line('발언 '+p.total+'회 · 사용 카드 '+p.cards+'장 · '+p.chars+'글자',23);gap(12)}
 gap(10);line('전체 대화 기록',32,true,'#3867d9');gap();
 let round=0;for(const m of s.history){if(round!==m.round){round=m.round;line('ROUND '+String(round).padStart(2,'0'),25,true,'#3867d9');gap(6)}line(m.name+'  ·  '+m.verdict,25,true,m.verdict==='실패'?'#a13a43':'#26766a');line(m.text,24,false,'#243650',12);line('카드: '+m.cards.join(' · '),21,false,'#51657a',12);line('판정: '+m.judge,21,false,'#51657a',12);gap(14)}
 line('사총사 에디션',20,false,'#73849a');const H=y+35,scale=Math.min(1,15000/H,Math.sqrt(12000000/(W*H)));
 c.width=Math.floor(W*scale);c.height=Math.floor(H*scale);ctx.scale(scale,scale);ctx.fillStyle='#f1f8fc';ctx.fillRect(0,0,W,H);ctx.fillStyle='#ffffff';ctx.fillRect(18,18,W-36,H-36);ctx.textBaseline='top';for(const l of lines){ctx.font=font(l.size,l.bold);ctx.fillStyle=l.color;ctx.fillText(l.text,l.x,l.y)}
 c.toBlob(blob=>{if(!blob){toast('이미지를 만들 수 없어요.');return}if(resultUrlV3)URL.revokeObjectURL(resultUrlV3);resultBlobV3=blob;resultUrlV3=URL.createObjectURL(blob);modal='result-image';modalRoot.innerHTML='<div class="overlay"><section class="modal" role="dialog" aria-modal="true"><header><h2>결과 이미지</h2><button data-do="close-modal">닫기</button></header><a class="report-download" download="사총사-게임결과.png" href="'+resultUrlV3+'">PNG 이미지 다운로드</a><button class="wide" data-do="share-result">공유 또는 사진에 저장</button><p>다운로드가 안 되면 아래 이미지를 길게 눌러 저장하세요.</p><img class="report-image" alt="전체 게임 결과 및 대화 기록" src="'+resultUrlV3+'"></section></div>'},'image/png');
}
function shareResultV3(){if(!resultBlobV3)return;const f=new File([resultBlobV3],'사총사-게임결과.png',{type:'image/png'});if(navigator.canShare?.({files:[f]}))navigator.share({files:[f],title:'사총사 게임 결과'}).catch(()=>{});else toast('이미지를 다운로드하거나 길게 눌러 저장하세요.')}
`;
    page=replaceRequired(page,"document.addEventListener('click',handle);",browserCode+'\ndocument.addEventListener(\'click\',handle);');
    const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];new (require('node:vm').Script)(script,{filename:'index.html'});fs.writeFileSync(file,page);
  }

  // V1.4: make send feedback explicit and serialize client mutations.
  page=fs.readFileSync(file,'utf8');
  if(!page.includes('function sendFeedbackV4(')){
    page=replaceRequired(page,"let offset=0;","let offset=0, requestVersionV4=0, actionQueueV4=Promise.resolve(), queuedV4=0;");
    page=replaceRequired(page,"async function api(type,data={},quiet=false){","function api(type,data={},quiet=false){const snapshot=JSON.parse(JSON.stringify(data));requestVersionV4++;queuedV4++;const run=()=>apiNowV4(type,snapshot,quiet);const job=actionQueueV4.then(run,run).finally(()=>{queuedV4--});actionQueueV4=job.catch(()=>{});return job}\nasync function apiNowV4(type,data={},quiet=false){");
    page=replaceRequired(page,"if(polling||busy)return;polling=true;","if(polling||busy||queuedV4)return;polling=true;const requestAt=requestVersionV4,tokenAt=token;");
    page=replaceRequired(page,"if(r.ok)apply(await r.json())","if(r.ok){const data=await r.json();if(requestAt===requestVersionV4&&tokenAt===token&&!queuedV4&&!busy)apply(data)}");
    page=replaceRequired(page,"if(old!==next){localDraft=","if(old!==next){clearTimeout(draftTimer);localDraft=");
    page=replaceRequired(page,"<button id=\"submit\" class=\"wide blue\" data-do=\"submit\">발언 전송</button>","<div id=\"sendFeedbackV4\" role=\"status\" aria-live=\"polite\" style=\"font-size:12px;color:#536985;min-height:17px;margin:2px 0 4px;line-height:1.4;overflow-wrap:anywhere\"></div><button id=\"submit\" type=\"button\" class=\"wide blue\" data-do=\"submit\">발언 전송</button>");
    page=replaceRequired(page,"if(b)b.disabled=localSelected.length!==state.round||!localDraft.trim()||!localSelected.every(w=>localDraft.includes(w));","if(b){b.disabled=false;const hint=document.getElementById('sendFeedbackV4');if(hint)hint.textContent=sendFeedbackV4(localDraft)||'선택한 카드를 모두 사용했어요. 발언을 전송할 수 있어요.';}");
    const helper=String.raw`function sendFeedbackV4(text){if(localSelected.length!==state.round)return '카드를 '+state.round+'장 선택해주세요. (현재 '+localSelected.length+'장)';if(!String(text).trim())return '대사를 입력해주세요.';const missing=localSelected.filter(w=>!String(text).includes(w));return missing.length?'대사에 넣을 카드: '+missing.join(' · '):'';}
`;
    page=replaceRequired(page,"function updateControls(){",helper+"function updateControls(){");
    page=replaceRequired(page,"await api('submit',{text:localDraft,cards:localSelected})","clearTimeout(draftTimer);const input=document.getElementById('draft');localDraft=input?input.value:localDraft;const error=sendFeedbackV4(localDraft);if(error){updateControls();toast(error);return}b.disabled=true;b.textContent='전송 중…';try{await api('submit',{text:localDraft,cards:[...localSelected]})}finally{if(b.isConnected){b.disabled=false;b.textContent='발언 전송';updateControls()}}");
    page=replaceRequired(page,"draftTimer=setTimeout(()=>api('draft',{text:localDraft},true),150)","const draftScope=[token,state.phase,state.round,state.turn].join('|');draftTimer=setTimeout(()=>{if(draftScope===[token,state.phase,state.round,state.turn].join('|')&&!busy)api('draft',{text:localDraft},true)},150)");
    const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];new (require('node:vm').Script)(script,{filename:'index.html'});fs.writeFileSync(file,page);
    console.log('V1.4 send UX and serialized requests installed');
  }

  // V1.5: humans judge natural card usage; conversation-style verdict bubbles.
  let v5=fs.readFileSync(server,'utf8');
  if(!v5.includes('V1.5 HUMAN JUDGMENT')){
    v5=replaceRequired(v5,"p.selected.length===r.round&&p.selected.every(w=>text.includes(w))","p.selected.length===r.round");
    v5=replaceRequired(v5,"if(!p.draft.trim()||!p.selected.every(w=>p.draft.includes(w)))throw Error('선택한 카드를 모두 대사에 넣어주세요.');","if(!p.draft.trim())throw Error('대사를 입력해주세요.');");
    v5=replaceRequired(v5,"if(!valid&&!force)throw Error('선택한 카드를 모두 대사에 넣어주세요.');","if(!valid&&!force)throw Error('카드를 선택하고 대사를 입력해주세요.');");
    v5=replaceRequired(v5,"judge:next(r).name,invalid:!valid","judge:next(r).name,judgePlayer:(r.turn+1)%r.players.length,speakerColor:colors[r.turn],judgeColor:colors[(r.turn+1)%r.players.length],invalid:!valid,rejected:false");
    v5=replaceRequired(v5,"const msg=r.pending;msg.verdict=","const msg=r.pending;msg.rejected=!yes;msg.verdict=");
    v5=replaceRequired(v5,"else action({type:'submit',text:cards.join(' '),cards},p.id);","else {const text='자연스럽게 활용했어. 걸어서 왔는데?';action({type:'submit',text,cards},p.id);assert(!r.pending.invalid&&r.pending.text===text,'free inflection / no literal match');}");
    v5=replaceRequired(v5,"else action({type:'judge',yes:j!==1},q.id);","else {const m=r.pending;action({type:'judge',yes:j!==1},q.id);assert(m.rejected===(j===1),'judge reaction persisted');}");
    v5=replaceRequired(v5,"action({type:'submit',cards,text:cards.join(' ')},t)","action({type:'submit',cards,text:'걸어서 왔어. 내가 설명해 볼게.'},t)");
    const extraWords=["걷다","뛰다","헤어지다","공모하다","도망치다","숨기다","사라지다","숨다","잡다","놓치다","찾다","잃어버리다","줍다","버리다","먹다","마시다","잠들다","깨어나다","웃다","울다","춤추다","노래하다","놀다","기다리다","약속하다","취소하다","빌리다","갚다","사다","팔다","훔치다","돌려주다","사과하다","고백하다","거절하다","수락하다","도와주다","의심하다","믿다","속이다","착각하다","잊다","기억하다","말하다","듣다","보다","읽다","쓰다","그리다","만들다","부수다","고치다","열다","닫다","잠그다","풀다","던지다","받다","밀다","당기다","넘어지다","미끄러지다","달리다","날다","수영하다","올라가다","내려가다","찍다","지우다","보내다","전화하다","연락하다","출발하다","도착하다","돌아오다","여행하다","이사하다","청소하다","요리하다","주문하다","배달하다","계산하다","축하하다","변명하다","화해하다","초대하다","부탁하다","결혼하다","이별하다","위장하다","발견하다","신고하다","구조하다","도전하다","포기하다","바꾸다","바뀌다","뒤집다","나타나다","변신하다","예언하다","상상하다","놀라다","당황하다","긴장하다","고민하다","망설이다","착각","목격자","몰래카메라","첫사랑","비밀","약속","금지구역","유통기한","편지","가다","오다","떠나다","만나다","헤매다","달아나다","쫓다","쫓기다","따라가다","따라오다","붙잡다","피하다","피해가다","숨어들다","들키다","들춰내다","밝히다","털어놓다","폭로하다","캐묻다","추궁하다","따지다","오해하다","해명하다","설득하다","인정하다","반박하다","동의하다","부인하다","어기다","배신하다","용서하다","의지하다","속삭이다","외치다","소리치다","중얼거리다","떨다","농담하다","장난치다","놀리다","비웃다","칭찬하다","내다","흥얼거리다","부르다","박수치다","응원하다","사귀다","좋아하다","사랑하다","그리워하다","질투하다","자랑하다","뽐내다","양보하다","고르다","선택하다","바꿔치기하다","엿듣다","지켜보다","감시하다","추적하다","조사하다","수상해하다","확인하다","증명하다","증언하다","실토하다","고발하다","숨겨두다","뒤지다","뒤따라가다","주워오다","덮다","펼치다","찢다","접다","붙이다","떼다","묶다","자르다","깎다","다듬다","긁다","문지르다","씻다","닦다","헹구다","말리다","널다","굽다","튀기다","삶다","끓이다","섞다","젓다","따르다","쏟다","흘리다","깨뜨리다","떨어뜨리다","쌓다","치우다","정리하다","옮기다","운반하다","들다","내려놓다","꺼내다","집어넣다","건네다","바르다","입다","벗다","신다","벗기다","빨다","빨아들이다","불다","불어넣다","켜다","끄다","누르다","돌리다","흔들다","두드리다","차다","찌르다","뛰어넘다","기어가다","기어오르다","건너다","돌아다니다","산책하다","구경하다","관광하다","타다","내리다","환승하다","예약하다","구매하다","판매하다","교환하다","환불하다","저축하다","지불하다","모으다","기부하다","선물하다","나누다","훔쳐보다","복사하다","붙여넣다","삭제하다","저장하다","공유하다","검색하다","업로드하다","재생하다","멈추다","시작하다","끝내다","참가하다","탈락하다","승리하다","패배하다","경쟁하다","연습하다","공부하다","가르치다","배우다","설명하다","질문하다","대답하다","복습하다","외우다","잊어버리다","생각하다","추측하다","판단하다","결정하다","추천하다","비교하다","평가하다","선택받다","성공하다","실패하다","포옹하다","악수하다","인사하다","초대받다","방문하다","이끌다","구하다","살리다","회복하다","다치다","치료하다","검사하다","진찰하다","재채기하다","기침하다","하품하다","졸다","꿈꾸다","깨다","자다","쉬다","참다","견디다","버티다","두려워하다","걱정하다","기대하다","감탄하다","실망하다","기뻐하다","즐거워하다","슬퍼하다","화내다","토라지다","삐지다","울먹이다","웃어넘기다","진정하다","후회하다","결심하다","준비하다","적응하다","성장하다","변화하다","빌다","마주치다","재회하다","헤어나다","물어보다","알려주다","알아차리다","알아보다","이해하다","떠올리다","대피하다","협력하다","다투다","싸우다","달래다","속상해하다","걷어차다","나가다","들어오다","기다려주다","보내주다","데려오다","데려가다","가져오다","가져가다","배웅하다","마중하다","숨겨진 자식","도주 당일","가짜 이름","마지막 기회","잘못 배달된 편지","약속을 어기다","몰래 보다","수다를 떨다","흉내 내다","노래를 부르다","들고 가다","낮잠 자다","숨을 쉬다","소원을 빌다"];
    v5=replaceRequired(v5,"; scenarios.splice(0,scenarios.length,","; INDEPENDENT_WORDS_V2.push(..."+JSON.stringify(extraWords)+".filter(x=>!INDEPENDENT_WORDS_V2.includes(x))); scenarios.splice(0,scenarios.length,");
    v5=replaceRequired(v5,"console.log('V1.3 SELFTEST PASS:","console.log('V1.5 HUMAN JUDGMENT SELFTEST PASS:");
    fs.writeFileSync(server,v5);
  }
  page=fs.readFileSync(file,'utf8');
  if(!page.includes('function conversationMessageV5(')){
    page=replaceRequired(page,"const missing=localSelected.filter(w=>!String(text).includes(w));return missing.length?'대사에 넣을 카드: '+missing.join(' · '):'';","return '';");
    page=replaceRequired(page,"'선택한 카드를 모두 사용했어요. 발언을 전송할 수 있어요.'","''");
    page=replaceRequired(page,"style=\"font-size:12px;color:#536985;min-height:17px;margin:2px 0 4px;line-height:1.4;overflow-wrap:anywhere\"","class=\"send-feedback\"");
    page=replaceRequired(page,"if(b){b.disabled=false;const hint=","if(b){b.disabled=localSelected.length!==state.round||!localDraft.trim();const hint=");
    page=replaceRequired(page,"<span id=\"selectclock\"></span>","<span id=\"selectclock\" class=\"selection-clock\"></span>");
    page=replaceRequired(page,"<button data-do=\"help\">방법</button><span id=\"clock\"","<button data-do=\"help\">'+(s.practice?'방법':'방 정보')+'</button><span id=\"clock\"");
    page=replaceRequired(page,"(s.practice?'연습 종료':'나가기')","(s.practice?'연습 종료':'방 나가기')");
    page=replaceRequired(page,"(s.practice?'튜토리얼 · ':'라운드 · ')+s.round+'/5","(s.practice?'튜토리얼 · ':'')+String(s.round).padStart(2,'0')+' / 05");
    page=replaceRequired(page,"<div class=\"tip\"><b>'+(s.practice?'연습 ':'라운드 ')+s.round+' / 5</b> '+esc(tip)+'</div><div class=\"scenario\"><span class=\"tag\">상황</span>","'+(s.practice?'<div class=\"tip\"><b>연습 '+s.round+' / 5</b> '+esc(tip)+'</div>':'')+'<div class=\"scenario\"><span class=\"tag\">환경</span>");
    page=replaceRequired(page,"<div class=\"players\">'+s.players.map","<div class=\"players\" style=\"--seats:'+s.players.length+'\">'+s.players.map");
    const cssV5 = '.players{grid-template-columns:repeat(var(--seats,2),minmax(0,1fr));gap:5px}.players .person{gap:4px;padding:6px 5px}.players .avatar{width:24px;height:24px}.players .name{font-size:clamp(10px,2.9vw,13px)}.scenario{margin-bottom:7px;min-height:48px}.chat{padding:0 0 8px}.round{font-size:12px;letter-spacing:2.5px;margin:12px 0}.message{gap:7px;margin:12px 0 16px}.message .avatar{width:30px;height:30px;font-size:13px}.message b{font-size:14px}.message-body{max-width:83%;gap:4px}.bubble,.mine .bubble{background:var(--bubble,#dceafb);padding:10px 12px;border-radius:12px;font-size:15px;line-height:1.45}.reaction .bubble,.reaction.mine .bubble{background:#efb6b5;color:#523e46}.message .tag{padding:4px 7px;font-size:11px}.message .accepted-v6{font-size:12px;color:#706b62;line-height:1.4;margin-top:2px}.mine .accepted-v6{text-align:right}.mine .tags{justify-content:flex-end}.panel{padding:10px;gap:10px}.panel h3{font-size:14px;margin:1px 0 5px}.selection-clock{display:none}.send-feedback:empty{display:none}.send-feedback{font-size:11px;color:#536985;line-height:1.4;overflow-wrap:anywhere}.result-row{border-bottom:none;padding:0}.result-row .message{margin:10px 0}.result-row .round{margin:16px 0}.summary .result-row .message-body{max-width:84%}.summary .result-row .message{width:100%}';
    page=replaceRequired(page,'</style>',cssV5+'\n</style>');
    const begin=page.indexOf("let p=s.players[m.player];chat+="),end=page.indexOf("if(!chat)chat=",begin);
    if(begin<0||end<0)throw Error('Chat integration missing');
    page=page.slice(0,begin)+"chat+=conversationMessageV5(s,m)}"+page.slice(end);
    const helperV5 = String.raw`
const REJECT_V5='너 지금 무슨말을 하는거야?';
function conversationMessageV5(s,m){
 const p=s.players[m.player],j=m.judgePlayer??((m.player+1)%s.players.length);
 const color=m.speakerColor||p?.color||'#dceafb',jc=m.judgeColor||s.players[j]?.color||'#dceafb';
 function bubble(name,seat,bg,body,tags,reaction=false,acceptedBy=''){
  return '<div class="message '+(seat===s.me?'mine ':'')+(reaction?'reaction':'')+'"><span class="avatar" style="background:'+esc(bg)+'">'+esc(String(name||'?')[0])+'</span><div class="message-body"><b>'+esc(name)+'</b><div class="bubble" style="--bubble:'+esc(bg)+'">'+esc(body)+'</div>'+(tags.length?'<div class="tags">'+tags.map(w=>'<span class="tag">'+esc(w)+'</span>').join('')+'</div>':'')+(acceptedBy?'<div class="accepted-v6">'+esc(acceptedBy)+' · 납득</div>':'')+'</div></div>';
 }
 return bubble(m.name,m.player,color,m.text,m.cards||[],false,!m.rejected&&m.verdict==='납득'?m.judge:'')+(m.rejected?bubble(m.judge,j,jc,REJECT_V5,[],true):'');
}
`;
    page=replaceRequired(page,"let resultBlobV3=null",helperV5+"\nlet resultBlobV3=null");
    const start=page.indexOf("const rows=s.history.map((m,i)=>"),finish=page.indexOf(" app.innerHTML=top+",start);
    if(start<0||finish<0)throw Error('Result chat integration missing');
    page=page.slice(0,start)+"const rows=s.history.map((m,i)=>'<div class=\"result-row\">'+(i===0||s.history[i-1].round!==m.round?'<div class=\"round\">ROUND '+String(m.round).padStart(2,'0')+'</div>':'')+conversationMessageV5(s,m)+'</div>').join('');\n"+page.slice(finish);
    // Export the actual conversation bubbles rather than a textual failure label.
    const canvasStart=page.indexOf(" let round=0;for(const m of s.history)"),canvasEnd=page.indexOf(" line('사총사 에디션'",canvasStart);
    if(canvasStart<0||canvasEnd<0)throw Error('Report chat integration missing');
    const canvasChat=String.raw`
 function chatBubble(name,body,seat,bg,tags,reaction=false,acceptedBy=''){
  const mine=seat===s.me, max=600;ctx.font=font(24,false);
  const parts=[];let row='';for(const ch of String(body)){if(ch==='\n'){parts.push(row);row='';continue}if(row&&ctx.measureText(row+ch).width>max){parts.push(row);row=''}row+=ch}parts.push(row);
  const bw=Math.max(110,Math.min(max+36,Math.max(...parts.map(t=>ctx.measureText(t).width))+36)),x=mine?W-pad-48-bw:pad+48;
  const nameX=mine?W-pad-48:pad+48, avatarX=mine?W-pad-20:pad+20;
  lines.push({avatar:true,x:avatarX,y:y+16,text:String(name||'?')[0],color:bg});
  lines.push({text:name,x:nameX,y,size:24,bold:true,color:'#243650',align:mine?'right':'left'});
  y+=36;lines.push({rect:true,x,y,w:bw,h:parts.length*36+20,color:reaction?'#efb6b5':bg});
  parts.forEach((text,i)=>lines.push({text,x:x+18,y:y+10+i*36,size:24,bold:false,color:'#243650'}));
  y+=parts.length*36+25;
  if(tags.length){const old=y;const text=tags.join(' · ');ctx.font=font(21,false);const chunks=[];let a='';for(const w of tags){if(a&&ctx.measureText(a+' · '+w).width>max){chunks.push(a);a=''}a+=(a?' · ':'')+w}if(a)chunks.push(a);for(const t of chunks){lines.push({text:t,x:nameX,y,size:21,bold:false,color:'#345b91',align:mine?'right':'left'});y+=32}if(old===y)y+=12}
  if(acceptedBy){lines.push({text:acceptedBy+' · 납득',x:nameX,y,size:21,bold:false,color:'#706b62',align:mine?'right':'left'});y+=32}
  gap(20);
 }
 let round=0;for(const m of s.history){if(round!==m.round){round=m.round;gap(8);lines.push({text:'ROUND '+String(round).padStart(2,'0'),x:W/2,y,size:25,bold:true,color:'#897f6b',align:'center'});y+=45}const j=m.judgePlayer??((m.player+1)%s.players.length);chatBubble(m.name,m.text,m.player,m.speakerColor||s.players[m.player]?.color||'#dceafb',m.cards||[],false,!m.rejected&&m.verdict==='납득'?m.judge:'');if(m.rejected)chatBubble(m.judge,REJECT_V5,j,m.judgeColor||s.players[j]?.color||'#dceafb',[],true)}
`;
    page=page.slice(0,canvasStart)+canvasChat+page.slice(canvasEnd);
    page=replaceRequired(page,"for(const l of lines){ctx.font=font(l.size,l.bold);ctx.fillStyle=l.color;ctx.fillText(l.text,l.x,l.y)}","for(const l of lines){if(l.rect){ctx.fillStyle=l.color;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(l.x,l.y,l.w,l.h,16);else ctx.rect(l.x,l.y,l.w,l.h);ctx.fill();continue}if(l.avatar){ctx.fillStyle=l.color;ctx.beginPath();ctx.arc(l.x,l.y,19,0,Math.PI*2);ctx.fill();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#243650';ctx.font=font(20,true);ctx.fillText(l.text,l.x,l.y);ctx.textBaseline='top';continue}ctx.textAlign=l.align||'left';ctx.font=font(l.size,l.bold);ctx.fillStyle=l.color;ctx.fillText(l.text,l.x,l.y)}");
    // Verify the user-facing submit validation in isolation, then compile all client JS.
    const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];const vm=require('node:vm');new vm.Script(script,{filename:'index.html'});
    const sendFn=script.match(/function sendFeedbackV4\(text\)\{[^\n]*\}/)[0];
    const ctx=vm.createContext({localSelected:['걷다'],state:{round:1}});
    if(vm.runInContext(sendFn+";sendFeedbackV4('걸어서 왔어.')",ctx)!=='')throw Error('V1.5 inflected client submission failed');
    if(!vm.runInContext("sendFeedbackV4(' ')",ctx))throw Error('V1.5 blank check failed');
    const chatFn=script.slice(script.indexOf('const REJECT_V5='),script.indexOf('let resultBlobV3='));
    const chatContext=vm.createContext({esc:v=>String(v??''),s:{me:1,players:[{color:'#d5f2eb'},{color:'#dceafb'}]},m:{name:'A',player:0,judge:'B',judgePlayer:1,text:'걸어서 왔어',cards:['걷다'],rejected:true}});
    const testChat=vm.runInContext(chatFn+";conversationMessageV5(s,m)",chatContext);
    if(!testChat.includes('너 지금 무슨말을 하는거야?')||!testChat.includes('reaction')||testChat.includes('실패'))throw Error('V1.5 judge bubble test failed');
    const acceptedChat=vm.runInContext("m.rejected=false;m.verdict='납득';conversationMessageV5(s,m)",chatContext);
    if(!acceptedChat.includes('B · 납득')||acceptedChat.includes('너 지금 무슨말을 하는거야?'))throw Error('V1.6 accepted name missing');
    const pendingChat=vm.runInContext("m.verdict='';conversationMessageV5(s,m)",chatContext);
    if(pendingChat.includes('B · 납득')||pendingChat.includes('너 지금 무슨말을 하는거야?'))throw Error('V1.6 unjudged message rendered as judged');
    fs.writeFileSync(file,page);console.log('V1.6 UI SELFTEST PASS: accepted judge name, rejected chat bubble, pending state, free speech, client syntax');
  }

  // V1.7: every non-speaking participant has exactly one independent vote.
  let v7=fs.readFileSync(server,'utf8');
  if(!v7.includes('function eligibleJudgesV7(')){
    v7=replaceRequired(v7,"invalid:!valid,rejected:false","invalid:!valid,rejected:false,votes:[]");
    const oldJudge="function judge(r,yes){const msg=r.pending;msg.rejected=!yes;msg.verdict=msg.invalid?'실패':yes?'납득':'실패';if(!yes&&!msg.invalid)active(r).score++;r.pending=null;";
    const newJudge=String.raw`
function eligibleJudgesV7(r){return r.players.map((p,i)=>i).filter(i=>i!==r.turn)}
function judge(r,yes,seat,auto=false){
 const msg=r.pending;if(r.phase!=='judge'||!msg||!eligibleJudgesV7(r).includes(seat))throw Error('발언자는 자기 발언을 판정할 수 없어요.');
 if(msg.votes.some(v=>v.player===seat))throw Error('이미 판정했어요.');
 const p=r.players[seat];msg.votes.push({player:seat,name:p.name,color:colors[seat],yes:!!yes,auto:!!auto});
 msg.rejected=msg.votes.some(v=>!v.yes);
 if(msg.votes.length<r.players.length-1)return;
 msg.verdict=msg.invalid||msg.rejected?'실패':'납득';
 if(msg.rejected&&!msg.invalid)active(r).score++;
 r.pending=null;`;
    v7=replaceRequired(v7,oldJudge,newJudge);
    v7=replaceRequired(v7,"if(next(r).bot&&now>=r.botAt){judge(r,!r.pending.invalid)}else if(now>=r.deadline)judge(r,true)","const pending=r.pending;for(const seat of eligibleJudgesV7(r)){if(r.pending!==pending)break;if(!pending.votes.some(v=>v.player===seat)){if(r.players[seat].bot&&now>=r.botAt)judge(r,!pending.invalid,seat);else if(now>=r.deadline)judge(r,true,seat,true);}}");
    v7=replaceRequired(v7,"case 'judge':if(r.phase!=='judge'||next(r)!==p)throw Error('판정 차례가 아니에요.');judge(r,!!a.yes);break;","case 'judge':if(r.phase!=='judge'||active(r)===p||a.round!==r.round||a.turn!==r.turn)throw Error('현재 판정할 수 있는 발언이 없어요.');if(typeof a.yes!=='boolean')throw Error('판정 버튼을 선택해주세요.');judge(r,a.yes,r.players.indexOf(p));break;");
    const testStart=v7.indexOf("    assert(r.phase==='judge','judge');reject(");
    const testEnd=v7.indexOf("\n   }\n   if(round<5)",testStart);
    if(testStart<0||testEnd<0)throw Error('V1.7 server test integration missing');
    const votesTest=String.raw`
    assert(r.phase==='judge','judge');
    const message=r.pending,ballot={type:'judge',round:r.round,turn:r.turn};
    const voters=r.players.filter(x=>x!==p),before=p.score;
    reject(()=>action({...ballot,yes:true},p.id),'speaker cannot vote');
    reject(()=>action({...ballot,turn:(r.turn+1)%n,yes:true},voters[0].id),'stale ballot');
    if(round===2&&j===0){
      if(n>2){action({...ballot,yes:false},voters[0].id);assert(r.phase==='judge'&&message.votes.length===1,'partial before timeout')}
      r.deadline=0;tick(r);assert(message.votes.length===n-1&&message.votes.filter(v=>v.auto).length===(n>2?n-2:n-1),'auto accept unvoted only');
      assert(message.votes.filter(v=>v.auto).every(v=>v.yes),'timeout acceptance');
    }else{
      for(let i=0;i<voters.length;i++){
        const yes=j!==1&&(j!==2||i%2===0);
        action({...ballot,yes},voters[i].id);
        assert(message.votes.length===i+1,'one independent vote per other player');
        if(i<voters.length-1){assert(r.phase==='judge'&&r.pending===message&&r.turn===ballot.turn,'wait for all voters');reject(()=>action({...ballot,yes:!yes},voters[i].id),'duplicate ballot');assert(view(r,voters[i].id).history.at(-1).votes.length===i+1,'vote visible');}
      }
    }
    assert(r.pending!==message,'all votes complete');
    assert(new Set(message.votes.map(v=>v.player)).size===n-1&&!message.votes.some(v=>v.player===message.player),'all non-speakers only');
    assert(message.rejected===message.votes.some(v=>!v.yes),'rejection recorded independently');
    assert(p.score-before===Number(!message.invalid&&message.rejected),'at most one failure per utterance');`;
    v7=v7.slice(0,testStart)+votesTest+v7.slice(testEnd);
    v7=replaceRequired(v7,"else action({type:'judge',yes:true},t)","else action({type:'judge',yes:true,round:r.round,turn:r.turn},t)");
    v7=replaceRequired(v7,"V1.5 HUMAN JUDGMENT SELFTEST PASS:","V1.5 HUMAN JUDGMENT / V1.7 ALL-PARTICIPANT VOTING SELFTEST PASS:");
    fs.writeFileSync(server,v7);
  }
  page=fs.readFileSync(file,'utf8');
  if(!page.includes('function canJudgeV7(')){
    page=replaceRequired(page,"s.history?.at(-1)?.verdict,s.discard","s.history?.at(-1)?.verdict,s.history?.at(-1)?.votes?.length,s.discard");
    page=replaceRequired(page,"judger=(s.turn+1)%s.players.length===s.me","judger=canJudgeV7(s)");
    page=replaceRequired(page,"await api('judge',{yes:d==='yes'})","await api('judge',{yes:d==='yes',round:state.round,turn:state.turn})");
    page=replaceRequired(page,"<h3>대화가 자연스럽게 이어졌나요? <span>30초 후 자동 납득</span></h3>","<h3>대화가 자연스럽게 이어졌나요?</h3><div class=\"vote-progress\">'+voteProgressV7(s)+' · 30초 후 자동 납득</div>");
    page=replaceRequired(page,"s.phase==='judge'?'상대의 판정을 기다리는 중…'","s.phase==='judge'?(s.turn===s.me?'다른 참가자의 판정을 기다리는 중… ':'판정 완료 · 다른 참가자를 기다리는 중… ')+voteProgressV7(s)");
    page=replaceRequired(page,"</style>",".vote-progress{text-align:center;color:#617188;font-size:12px;line-height:1.4}.accepted-v6{overflow-wrap:anywhere}\n</style>");
    const helperV7=String.raw`
function voteListV7(m){
 if(Array.isArray(m.votes))return m.votes;
 if(m.rejected||m.verdict==='납득')return [{name:m.judge,player:m.judgePlayer,yes:!m.rejected,color:m.judgeColor,auto:false}];
 return [];
}
function canJudgeV7(s){return s.phase==='judge'&&s.me>=0&&s.me!==s.turn&&!voteListV7(s.history.at(-1)||{}).some(v=>v.player===s.me);}
function voteProgressV7(s){return voteListV7(s.history.at(-1)||{}).length+' / '+(s.players.length-1)+'명 판정 완료';}
function acceptLinesV7(m){return voteListV7(m).filter(v=>v.yes).map(v=>v.name+' · '+(v.auto?'자동 납득':'납득'));}
`;
    page=replaceRequired(page,"function conversationMessageV5(s,m){",helperV7+"\nfunction conversationMessageV5(s,m){");
    page=replaceRequired(page,"function bubble(name,seat,bg,body,tags,reaction=false,acceptedBy=''){","function bubble(name,seat,bg,body,tags,reaction=false,acceptedBy=[]){");
    page=replaceRequired(page,"(acceptedBy?'<div class=\"accepted-v6\">'+esc(acceptedBy)+' · 납득</div>':'')","acceptedBy.map(label=>'<div class=\"accepted-v6\">'+esc(label)+'</div>').join('')");
    page=replaceRequired(page,"return bubble(m.name,m.player,color,m.text,m.cards||[],false,!m.rejected&&m.verdict==='납득'?m.judge:'')+(m.rejected?bubble(m.judge,j,jc,REJECT_V5,[],true):'');","return bubble(m.name,m.player,color,m.text,m.cards||[],false,acceptLinesV7(m))+voteListV7(m).filter(v=>!v.yes).map(v=>bubble(v.name,v.player??j,v.color||s.players[v.player]?.color||jc,REJECT_V5,[],true)).join('');");
    page=replaceRequired(page,"function chatBubble(name,body,seat,bg,tags,reaction=false,acceptedBy=''){","function chatBubble(name,body,seat,bg,tags,reaction=false,acceptedBy=[]){");
    page=replaceRequired(page,"if(acceptedBy){lines.push({text:acceptedBy+' · 납득',x:nameX,y,size:21,bold:false,color:'#706b62',align:mine?'right':'left'});y+=32}","for(const label of acceptedBy){lines.push({text:label,x:nameX,y,size:21,bold:false,color:'#706b62',align:mine?'right':'left'});y+=32}");
    page=replaceRequired(page,"chatBubble(m.name,m.text,m.player,m.speakerColor||s.players[m.player]?.color||'#dceafb',m.cards||[],false,!m.rejected&&m.verdict==='납득'?m.judge:'');if(m.rejected)chatBubble(m.judge,REJECT_V5,j,m.judgeColor||s.players[j]?.color||'#dceafb',[],true)","chatBubble(m.name,m.text,m.player,m.speakerColor||s.players[m.player]?.color||'#dceafb',m.cards||[],false,acceptLinesV7(m));for(const v of voteListV7(m).filter(v=>!v.yes))chatBubble(v.name,REJECT_V5,v.player??j,v.color||s.players[v.player]?.color||'#dceafb',[],true)");
    const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];const vm=require('node:vm');new vm.Script(script,{filename:'index.html'});
    const chat=script.slice(script.indexOf('const REJECT_V5='),script.indexOf('let resultBlobV3='));
    const test=vm.createContext({esc:v=>String(v??''),s:{phase:'judge',turn:0,me:1,players:[{color:'#d5f2eb'},{color:'#dceafb'},{color:'#f9e5cc'},{color:'#e9dff8'}],history:[{name:'A',player:0,text:'걸어서 왔어',cards:['걷다'],votes:[{name:'B',player:1,yes:true},{name:'C',player:2,yes:false}]}]}});
    const output=vm.runInContext(chat+";conversationMessageV5(s,s.history[0])",test);
    if(!output.includes('B · 납득')||!output.includes('C')||!output.includes('너 지금 무슨말을 하는거야?')||output.includes('실패'))throw Error('V1.7 mixed vote chat failed');
    if(vm.runInContext("canJudgeV7(s)",test)!==false||vm.runInContext("s.me=0;canJudgeV7(s)",test)!==false||vm.runInContext("s.me=3;canJudgeV7(s)",test)!==true)throw Error('V1.7 vote UI eligibility failed');
    if(vm.runInContext("voteProgressV7(s)",test)!=='2 / 3명 판정 완료')throw Error('V1.7 vote progress failed');
    const all=vm.runInContext("s.history[0].votes.push({name:'D',player:3,yes:true,auto:true});conversationMessageV5(s,s.history[0])",test);
    if(!all.includes('D · 자동 납득')||!all.includes('B · 납득'))throw Error('V1.7 auto acceptance UI failed');
    fs.writeFileSync(file,page);console.log('V1.7 UI SELFTEST PASS: mixed votes, all names, eligibility, progress, automatic acceptance');
  }

  // V1.8: fail clearly for stale pages, prevent caching, resync rejected ballots.
  let v8=fs.readFileSync(server,'utf8');
  if(!v8.includes('V1.8 BALLOT COMPATIBILITY')){
    v8=replaceRequired(v8,"case 'judge':if(r.phase!=='judge'||active(r)===p||a.round!==r.round||a.turn!==r.turn)throw Error('현재 판정할 수 있는 발언이 없어요.');","case 'judge':if(!Number.isInteger(a.round)||!Number.isInteger(a.turn))throw Error('이전 버전 화면이에요. 모든 참가자가 새로고침한 뒤 다시 판정해주세요.');if(r.phase!=='judge'||active(r)===p||a.round!==r.round||a.turn!==r.turn)throw Error('판정 대상이 바뀌었어요. 최신 화면에서 다시 확인해주세요.');");
    v8=replaceRequired(v8,"reject(()=>action({...ballot,yes:true},p.id),'speaker cannot vote');","reject(()=>action({...ballot,yes:true},p.id),'speaker cannot vote');reject(()=>action({type:'judge',yes:true},voters[0].id),'old client missing ballot');assert(message.votes.length===0,'old client did not change votes');");
    v8=replaceRequired(v8,"http.createServer(async(req,res)=>{","http.createServer(async(req,res)=>{\n// V1.8 BALLOT COMPATIBILITY: never retain an old HTML/API response across releases.\nres.setHeader('Cache-Control','no-store, no-cache, must-revalidate, max-age=0');res.setHeader('Pragma','no-cache');res.setHeader('Expires','0');res.setHeader('X-Game-Version','1.8');");
    fs.writeFileSync(server,v8);
  }
  page=fs.readFileSync(file,'utf8');
  if(!page.includes('function ballotRequestV8(')){
    page=replaceRequired(page,"await api('judge',{yes:d==='yes',round:state.round,turn:state.turn})","const ballot=ballotRequestV8(state,d==='yes');if(!ballot){toast('이미 판정했거나 발언이 바뀌었어요.');return}b.disabled=true;try{await api('judge',ballot)}finally{if(b.isConnected)b.disabled=false}");
    page=replaceRequired(page,"if(!res.ok)throw Error(j.error);","if(!res.ok){if(type==='judge'){try{const latest=await fetch('/api/state',{headers:{'x-player-token':token},cache:'no-store'});if(latest.ok)apply(await latest.json())}catch{} }throw Error(j.error);}");
    page=replaceRequired(page,"function canJudgeV7(s){","function ballotRequestV8(s,yes){if(!canJudgeV7(s)||!Number.isInteger(s.round)||!Number.isInteger(s.turn))return null;return {yes:!!yes,round:s.round,turn:s.turn};}\nfunction canJudgeV7(s){");
    page=replaceRequired(page,"다음 순서의 상대가 30초 안에 판정해요.","발언자를 제외한 모든 참가자가 30초 안에 각각 판정해요.");
    page=replaceRequired(page,"빈칸 또는 카드 누락이면 실패 1점이에요.","빈 대사는 실패 1점이에요. 카드 사용 여부는 참가자가 직접 판정해요.");
    page=replaceRequired(page,"<div class=\"vote-progress\">'+voteProgressV7(s)+' · 30초 후 자동 납득</div>","<div class=\"vote-progress\">'+voteProgressV7(s)+' · 30초 후 자동 납득 · V1.8</div>");
    const script=page.match(/<script>([\s\S]*?)<\/script>/)[1],vm=require('node:vm');new vm.Script(script,{filename:'index.html'});
    const helpers=script.slice(script.indexOf('function voteListV7('),script.indexOf('function conversationMessageV5('));
    const tc=vm.createContext({s:{phase:'judge',round:1,turn:2,me:0,players:[{},{},{},{}],history:[{votes:[]}]}});
    const ballot=vm.runInContext(helpers+";JSON.stringify(ballotRequestV8(s,false))",tc);
    if(ballot!=='{"yes":false,"round":1,"turn":2}')throw Error('V1.8 ballot payload failed');
    if(vm.runInContext("s.history[0].votes.push({player:0,yes:false});ballotRequestV8(s,true)",tc)!==null)throw Error('V1.8 duplicate client ballot failed');
    fs.writeFileSync(file,page);console.log('V1.8 UI SELFTEST PASS: exact ballot payload, stale request resync, duplicate client guard, updated help');
  }

  // V1.9: synchronized three-second reveal after the last independent vote.
  let v9=fs.readFileSync(server,'utf8');
  if(!v9.includes('function finishJudgmentV9(')){
    v9=replaceRequired(v9,"if(msg.votes.length<r.players.length-1)return;\n msg.verdict=", "if(msg.votes.length<r.players.length-1)return;\n r.deadline=Math.min(r.deadline,Date.now()+3000);\n if(r.deadline<=Date.now())finishJudgmentV9(r);\n}\nfunction finishJudgmentV9(r){\n const msg=r.pending;if(r.phase!=='judge'||!msg||msg.votes.length!==r.players.length-1)return;\n msg.verdict=");
    v9=replaceRequired(v9,"const pending=r.pending;for(const seat of eligibleJudgesV7(r)){","const pending=r.pending;if(pending.votes.length===r.players.length-1){if(now>=r.deadline)finishJudgmentV9(r);}else for(const seat of eligibleJudgesV7(r)){");
    v9=replaceRequired(v9,"const voters=r.players.filter(x=>x!==p),before=p.score;","const voters=r.players.filter(x=>x!==p),before=p.score;let originalDeadline=r.deadline;");
    v9=replaceRequired(v9,"const yes=j!==1&&(j!==2||i%2===0);\n        action({...ballot,yes},voters[i].id);","const yes=j!==1&&(j!==2||i%2===0);\n        if(i===voters.length-1&&round===3){r.deadline=Date.now()+1500;originalDeadline=r.deadline;}\n        const voteAt=Date.now();action({...ballot,yes},voters[i].id);\n        if(i===voters.length-1){assert(r.phase==='judge'&&r.pending===message,'show final reactions before next turn');assert(r.deadline<=Math.min(originalDeadline,voteAt+3050)&&r.deadline>voteAt,'shortened countdown');if(round===3)assert(r.deadline===originalDeadline,'never extend a countdown below 3 seconds');else assert(r.deadline>=voteAt+2950,'full three-second reveal');assert(view(r,voters[i].id).deadline===r.deadline,'shared deadline');reject(()=>action({...ballot,yes:!yes},voters[i].id),'duplicate after all votes');}");
    v9=replaceRequired(v9,"if(i<voters.length-1){assert(r.phase==='judge'","if(i<voters.length-1){assert(r.deadline===originalDeadline,'partial vote keeps original deadline');assert(r.phase==='judge'");
    v9=replaceRequired(v9,"    assert(r.pending!==message,'all votes complete');","    if(r.pending===message){const finishAt=r.deadline;tick(r);assert(r.pending===message&&r.deadline===finishAt,'no premature turn change');r.deadline=0;tick(r);}\n    assert(r.pending!==message,'all votes complete');");
    v9=replaceRequired(v9,"else if(r.phase==='judge'){if(next(r).bot){r.botAt=0;tick(r)}else action({type:'judge',yes:true,round:r.round,turn:r.turn},t)}","else if(r.phase==='judge'){if(r.pending.votes.length===r.players.length-1){r.deadline=0;tick(r)}else if(next(r).bot){r.botAt=0;tick(r)}else action({type:'judge',yes:true,round:r.round,turn:r.turn},t)}");
    v9=replaceRequired(v9,"V1.7 ALL-PARTICIPANT VOTING SELFTEST PASS:","V1.7 ALL-PARTICIPANT VOTING / V1.9 THREE-SECOND REVEAL SELFTEST PASS:");
    v9=replaceRequired(v9,"res.setHeader('X-Game-Version','1.8')","res.setHeader('X-Game-Version','1.9')");
    fs.writeFileSync(server,v9);
  }
  page=fs.readFileSync(file,'utf8');
  if(!page.includes('function judgeWaitV9(')){
    page=replaceRequired(page,"s.phase==='judge'?(s.turn===s.me?'다른 참가자의 판정을 기다리는 중… ':'판정 완료 · 다른 참가자를 기다리는 중… ')+voteProgressV7(s)","s.phase==='judge'?judgeWaitV9(s)");
    page=replaceRequired(page,"function voteProgressV7(s){","function judgeWaitV9(s){const count=voteListV7(s.history.at(-1)||{}).length;return (count===s.players.length-1?'전원 판정 완료 · 잠시 후 다음 차례로 이동해요. ':s.turn===s.me?'다른 참가자의 판정을 기다리는 중… ':'판정 완료 · 다른 참가자를 기다리는 중… ')+voteProgressV7(s);}\nfunction voteProgressV7(s){");
    page=replaceRequired(page," · 30초 후 자동 납득 · V1.8"," · 30초 후 자동 납득 · V1.9");
    const script=page.match(/<script>([\s\S]*?)<\/script>/)[1],vm=require('node:vm');new vm.Script(script,{filename:'index.html'});
    const helpers=script.slice(script.indexOf('function voteListV7('),script.indexOf('function conversationMessageV5('));
    const tc=vm.createContext({s:{phase:'judge',turn:0,me:1,players:[{},{},{},{}],history:[{votes:[{player:1,yes:true},{player:2,yes:false},{player:3,yes:true}]}]}});
    const label=vm.runInContext(helpers+";judgeWaitV9(s)",tc);
    if(!label.includes('전원 판정 완료')||!label.includes('3 / 3명 판정 완료')||vm.runInContext("canJudgeV7(s)",tc)!==false)throw Error('V1.9 completed UI failed');
    fs.writeFileSync(file,page);console.log('V1.9 UI SELFTEST PASS: all votes complete, reveal state, client syntax');
  }

}
