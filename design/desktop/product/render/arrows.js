/* «Как работает»: стрелки поверх чистых картинок (src/step-N.webp, 2000×1116, от пользователя) → ../img/step-N.webp 1344×756.
   Стиль стрелок один на все кадры, взят с кадра 3: оранжевая = тепло, белый контур, круглый хвост. Запуск: NODE_PATH=$(npm root -g) node arrows.js */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const OR='#F69633',W=50,HW=56,HL=74,L=6;
/* d — линия хвоста, (x,y) — остриё, a — направление в градусах (0 — вправо, −90 — вверх) */
const arrow=(d,x,y,a)=>{const h=`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0L${-HL} ${-HW}V${HW}Z"`;
 return `<g stroke-linejoin="miter" stroke-linecap="round" fill="none"><path d="${d}" stroke="#fff" stroke-width="${W+2*L}"/>${h} fill="#fff" stroke="#fff" stroke-width="${2*L}"/><path d="${d}" stroke="${OR}" stroke-width="${W}"/>${h} fill="${OR}"/></g>`};
const up=(x,y0,y1)=>arrow(`M${x} ${y0}V${y1+HL-4}`,x,y1,-90);
/* тепло ушло вниз в микросферы, развернулось и вернулось */
const turn=(x,y0,b,y1,r=66)=>arrow(`M${x} ${y0}V${b-r}A${r} ${r} 0 0 0 ${x+2*r} ${b-r}V${y1+HL-4}`,x+2*r,y1,-90);
/* дуга круга: от угла a0 до a1 по часовой */
const arc=(cx,cy,r,a0,a1)=>{const p=(a,q=r)=>[cx+q*Math.cos(a*Math.PI/180),cy+q*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1));
 const t=HL/r*180/Math.PI,[x0,y0]=p(a0),[x1,y1]=p(a1-t+3),[tx,ty]=p(a1);const ang=Math.atan2(ty-p(a1-t)[1],tx-p(a1-t)[0])*180/Math.PI;
 return arrow(`M${x0} ${y0}A${r} ${r} 0 ${a1-a0-t>180?1:0} 1 ${x1} ${y1}`,tx,ty,ang)};
const S={
 1:turn(1010,645,890,625)+turn(1290,645,890,625),
 /* тёплое пятно — только на теле: снизу граница по линии подушки */
 2:`<defs><radialGradient id="g"><stop offset="0" stop-color="#FF8A4C" stop-opacity=".8"/><stop offset=".5" stop-color="#FFA776" stop-opacity=".45"/><stop offset="1" stop-color="#FFC9A8" stop-opacity="0"/></radialGradient><clipPath id="c"><path d="M600 575L820 520 1080 485 1260 560 1330 690 1215 822 1130 782 1040 772 930 761 850 768 790 806 690 850 560 800Z"/></clipPath></defs><g clip-path="url(#c)" style="mix-blend-mode:multiply"><ellipse cx="990" cy="745" rx="300" ry="185" fill="url(#g)"/></g>`+up(860,860,650)+up(995,860,620)+up(1130,860,650),
 3:'',
 4:arc(1028,497,152,-165,-18)+arc(1028,497,152,15,162)};
(async()=>{const b=await chromium.launch(),out=process.argv[2]||path.join(__dirname,'../img');
await Promise.all(Object.keys(S).map(async n=>{const p=await b.newPage({viewport:{width:2000,height:1116},deviceScaleFactor:1});
 await p.setContent(`<style>*{margin:0}body{position:relative}img,svg{position:absolute;left:0;top:0}</style><img src="data:image/webp;base64,${fs.readFileSync(path.join(__dirname,`src/step-${n}.webp`)).toString('base64')}"><svg width="2000" height="1116">${S[n]}</svg>`);
 await p.waitForTimeout(200);const t=path.join(require('os').tmpdir(),`step-${n}.png`);await p.screenshot({path:t});
 execFileSync('python3',['-c','import sys;from PIL import Image,ImageOps;ImageOps.fit(Image.open(sys.argv[1]).convert("RGB"),(1344,756),Image.LANCZOS).save(sys.argv[2],quality=86,method=6)',t,path.join(out,`step-${n}.webp`)]);fs.unlinkSync(t)}));await b.close()})();
