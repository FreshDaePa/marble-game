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
}
