/* «Как работает»: стрелки поверх чистых картинок (src/step-N.webp, 2000×1116, от пользователя) → ../img/step-N.webp 1344×756.
   Стиль стрелок один на все кадры, взят с кадра 3: оранжевая = тепло, белый контур, круглый хвост. Запуск: NODE_PATH=$(npm root -g) node arrows.js */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const OR='#F69633';let W,HW,HL,L;const size=k=>{W=50*k;HW=56*k;HL=74*k;L=6*k;return ''}; /* 1 — как на кадре 3 */
/* тепло: пятно, видимое только внутри контура d; m — режим наложения, o — сила */
let gid=0;const glow=(d,cx,cy,rx,ry,m='multiply',o=1)=>{const i=++gid;return `<defs><radialGradient id="g${i}"><stop offset="0" stop-color="#FF6A2B" stop-opacity="${.85*o}"/><stop offset=".5" stop-color="#FF9A5C" stop-opacity="${.55*o}"/><stop offset="1" stop-color="#FFC9A8" stop-opacity="0"/></radialGradient><clipPath id="c${i}"><path d="${d}"/></clipPath></defs><g clip-path="url(#c${i})" style="mix-blend-mode:${m}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#g${i})"/></g>`};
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
/* кадр: [x, y, ширина] в пикселях исходника, высота 9/16 */
const CROP={4:[195,200,1150]};
const S={
 1:size(.62)+glow('M700 400H1540V600L1500 628 1430 684 1330 699 1200 694 1080 681 960 708 890 765 700 800Z',1200,705,360,230,'normal',.72)+glow('M870 840L940 772 1050 732 1200 724 1400 720 1600 724 1720 762 1805 840 1700 920 1500 945 1050 945 930 900Z',1200,735,390,200,'normal')
  +turn(960,655,872,632,37)+turn(1142,655,872,632,37)+turn(1324,655,872,632,37),
 2:size(.62)+glow('M600 575L820 520 1080 485 1260 560 1330 690 1215 822 1130 782 1040 772 930 761 850 768 790 806 690 850 560 800Z',990,760,330,220,'normal',.72)+glow('M775 840L830 792 920 783 1100 787 1180 802 1215 840 1170 885 1000 892 840 885Z',990,800,240,110,'normal')
  +up(890,845,695)+up(995,845,670)+up(1100,845,695),
 3:'',
 4:size(.56)+arc(1022,500,128,-165,-18)+arc(1022,500,128,15,162)};
(async()=>{const b=await chromium.launch(),out=process.argv[2]||path.join(__dirname,'../img');
await Promise.all(Object.keys(S).map(async n=>{const p=await b.newPage({viewport:{width:2000,height:1116},deviceScaleFactor:CROP[n]?1.5:1});
 await p.setContent(`<style>*{margin:0}body{position:relative}img,svg{position:absolute;left:0;top:0}</style><img src="data:image/webp;base64,${fs.readFileSync(path.join(__dirname,`src/step-${n}.webp`)).toString('base64')}"><svg width="2000" height="1116">${S[n]}</svg>`);
 await p.waitForTimeout(200);const t=path.join(require('os').tmpdir(),`step-${n}.png`);await p.screenshot({path:t,...(CROP[n]&&{clip:{x:CROP[n][0],y:CROP[n][1],width:CROP[n][2],height:Math.round(CROP[n][2]*9/16)}})});
 execFileSync('python3',['-c','import sys;from PIL import Image,ImageOps;ImageOps.fit(Image.open(sys.argv[1]).convert("RGB"),(1344,756),Image.LANCZOS).save(sys.argv[2],quality=86,method=6)',t,path.join(out,`step-${n}.webp`)]);fs.unlinkSync(t)}));await b.close()})();
