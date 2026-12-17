const models=(()=>{
const svg=(s,v='0 0 800 800')=>'<svg viewBox="'+v+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+s+'</svg>';
const rnd=(i)=>.5+.5*Math.sin(i*132.78+Math.sin(i*77.7));
const fill=(color,d,ext='')=>'<path fill="'+color+'" d="'+d+'" '+ext+'/>';
const cir=(x,y,r,c,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${a}/>`;
const stroke=(c,w,d,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const g=(f,s,a='')=>'<g transform="'+f+'" '+a+'>'+s+'</g>';
const rect=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const grad=(id,c,d='0 0 0 1')=>'<linearGradient id="'+id+'" x1="'+d[0]+'" y1="'+d[2]+'" x2="'+d[4]+'" y2="'+d[6]+'">'+c.split(' ').map((s,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="'+s+'"/>').join('')+'</linearGradient>';
const disk=(id,s,cl='#528df7 #9cceff #e7f8ff')=>svg('<defs>'+grad(id,cl)+'<clipPath id="clip'+id+'">'+cir(400,400,370,'white')+'</clipPath></defs><g clip-path="url(#clip'+id+')">'+cir(400,400,370,'url(#'+id+')')+s+'</g>');
const cloud=(x,y,w)=>g('translate('+x+' '+y+') scale('+w+')',fill('#fff','M-90 0Q-76 -17 -54 -15Q-54 -42 -25 -36Q1 -82 40 -34Q68 -39 82 -12L116 0Z'),'opacity=".75"');
function laptop(){
return svg(grad('alu','#536ba9 #dbe9ff #93aadd #f6faff #90a4c5','0 0 1 0')+grad('scr','#102764 #0b1648','0 0 1 1')+
g('translate(74 40) skewX(-5)',rect(6,0,392,254,21,'url(#alu)')+rect(10,3,384,244,18,'#142856')+rect(19,12,366,224,11,'url(#scr)')+
['#ff805e','#ffe2a1','#58debf'].map((c,j)=>cir(40+j*16,32,5,c)).join('')+
repeat(8,i=>g('translate('+(42+(i%4?25:0))+' '+(60+i*20)+')',rect(0,0,29+i*5,8,4,i%3===0?'#ffb481':'#9bcaff')+rect(43+i*5,0,60+rnd(i)*46,8,4,i%2?'#7291ff':'#42dfff')+rect(156+i*5,0,38+rnd(i+6)*55,8,4,'#e6f3ff'),'class="codeline" style="--i:'+i+'"')))+
fill('url(#alu)','M59 287H449L495 317V323Q488 333 461 333H29Q6 333 5 324V317Z')+fill('#e7f2ff','M60 287H449L496 317H5Z')+
repeat(3,i=>repeat(13,j=>rect(68+j*29-i*4,289+i*6,25,4,1,'#879cc5')))+rect(197,308,105,7,2,'#b5c9e5')+
g('translate(319 175) rotate(6)',rect(0,4,158,105,18,'#183fba')+rect(0,0,158,103,18,'#2d62f4')+stroke('#fff',8,'M30 28l27 25 -27 24M76 76h45')),'-6 0 520 368')}
function island(id){
let art=grad('h'+id,'#477bef #addbff #f7fdff')+grad('water'+id,'#34c9ff #2070e3 #3449d4')+cir(400,400,359,'url(#h'+id+')')+cir(550,213,86,'#fff7da')+cloud(180,255,.77)+cloud(385,180,.48)+cloud(645,308,.62);
function block(x,y,w,h,a,b,c){
return g('translate('+x+' '+y+') scale('+w+' '+w+')',fill(a,'M0 -0.54L1 0 0 .54 -1 0Z')+fill(b,'M-1 0L0 .54V'+(h+.54)+'L-1 '+h+'Z')+fill(c,'M1 0L0 .54V'+(h+.54)+'L1 '+h+'Z'))}
art+=block(400,457,349,.22,'#9bd9ff','#689fec','#3349aa')+block(400,442,350,.12,'#6cdaf9','#389bee','#1a62c3');
for(let i=0;i<7;i++)for(let j=0;j<7;j++){
 let x=400+(j-i)*45,y=284+(j+i)*24.25;let z=18+(i<2&&j<4?80:0)+(i===0&&j<3?40:0);
 if(j===4&&i>0)continue;
 art+=block(x,y-z,45.7,z/45+.23,rnd(i+j*8)<.4?'#b5ecac':'#8de2a1','#438da7','#1e5490');
 if((i===2&&j===0)||(i===4&&j===1)||(i===0&&j===3)||(i===2&&j===6)||(i===4&&j===6)){
  art+=rect(x-6,y-z-52,12,54,0,'#73433d');
  for(let k=0;k<3;k++)art+=block(x,y-z-70-k*28,42-k*8,.75,'#7beed2','#118e9b','#11667d')
 }
}
art+=block(445,464,50,.14,'#ffd987','#ff9760','#ad5434')+fill('url(#water'+id+')','M310 587L355 610V734L310 707Z')+repeat(6,j=>stroke('#c1eeff',3,'M'+(315+j*7)+' '+(600+j*3)+'v74','class="falls"'))+
g('translate(373 417)',rect(0,-74,8,73,2,'#102869')+fill('#ff6d33','M7 -76L68 -76 53 -55 68 -35H7Z')+cir(4,-78,7,'#fff'))+
g('translate(281 453)',block(0,-24,21,.95,'#f8fcff','#2259da','#0c3885')+block(0,-62,26,1.05,'#ffaf5f','#ff7736','#dd4628')+rect(-20,-44,15,11,1,'white')+rect(-15,-42,6,8,0,'#162456'),'class="jump"')+
repeat(3,i=>g('translate('+(430+55*i)+' '+(378+i*28)+')',cir(0,0,15,'#ff873e')+cir(-3,-2,12,'#ffde64')+rect(-6,-10,4,16,1,'#fff6ce'),'class="coin" style="--i:'+i+'"'));
return svg(art,id==='game'?'0 -5 800 800':'0 0 800 800')
}
function time(i){
if(i===0)return svg(g('rotate(-12 120 130)',rect(52,6,13,90,5,'#142e5b')+rect(38,53,88,182,13,'#233d76')+rect(47,57,83,171,10,'#102451')+rect(61,89,55,27,4,'#94c9d8')+repeat(12,j=>rect(61+j%3*20,129+Math.floor(j/3)*16,14,9,2,'#cde3ff'))+repeat(3,j=>rect(65,62+j*6,49,3,1,'#5673a1')))+g('rotate(11 170 150)',rect(187,45,10,72,5,'#879cb8')+rect(133,87,78,141,19,'#5f86c9')+rect(138,83,75,141,17,'#e3ebfc')+rect(148,99,53,43,7,'#537096')+rect(152,103,45,33,4,'#b4daec')+cir(175,156,11,'#235ce1')+repeat(12,j=>rect(150+j%3*18,173+Math.floor(j/3)*11,14,7,3,'#7795c9'))),'0 0 260 260');
if(i===1)return svg(rect(14,54,205,118,32,'#accaff')+fill('#accaff','M27 135L22 191L71 148Z')+rect(38,66,205,118,32,'#fff')+repeat(3,j=>rect(59,90+j*23,j===2?78:144,10,4,j===1?'#ff8547':'#407cf9'))+cir(208,173,41,'#245ae8')+'<text x="208" y="196" font-size="66" font-weight="bold" text-anchor="middle" fill="white">?</text>','0 0 260 260');
if(i===2)return '<div class="microplanet"><img alt="" src="lens.webp">'+blossom+'</div>';
return svg(repeat(3,j=>cir(130,130,77+19*j,'none','stroke="#6d99fa" stroke-dasharray="4 9" stroke-width="1.6"'))+cir(130,130,67,'#f9fcff')+'<text x="130" y="170" fill="#2855d9" text-anchor="middle" font-size="128" font-weight="bold" font-family="Georgia">?</text>','0 0 260 260')
}
function knot(){
let a='';for(let j=0;j<56;j++){
let d='',w=j/56*Math.PI*2;
for(let i=0;i<=224;i++){
let t=i/224*2*Math.PI;
let r=217+72*Math.cos(3*t)+41*Math.cos(w+t);
let x=r*Math.cos(2*t),y=r*Math.sin(2*t),z=86*Math.sin(3*t)+45*Math.sin(w+t);
d+=(i?'L':'M')+(400+x*.89+z*.4).toFixed(1)+' '+(400+y*.78+z*.84).toFixed(1)}
a+=stroke('url(#knotink)',1.8,d)}
return svg(grad('knotink','#8bc4ff #1749d8 #4d9aff','0 0 1 1')+a+cir(397,400,48,'#ff873e'))}
function pages(){
return svg(grad('paper','#fff #bdd5fb #eaf5ff','0 0 1 1')+repeat(15,i=>g('rotate('+(i*3.5-31)+' 350 665)',fill('url(#paper)','M160 175Q320 50 585 110L655 629Q374 578 223 718Z','stroke="#779df4" stroke-width="1.7"')+(i===14?cir(421,325,111,'#265ae5')+fill('#fdfcff','M421 241Q428 319 504 325Q427 331 421 410Q414 332 339 325Q414 319 421 241Z')+stroke('#6a91e8',5,'M343 503l181 -23M390 530l94 -12'):''))))}
function stream(){
return svg(repeat(64,i=>stroke(i%4===0?'#367ef1':'#729dff',1.3,'M-40 '+(240+i*6)+'C460 '+(30+i*10)+' 720 '+(730-i*8)+' 1020 '+(326+i*5)+'S1530 '+(23+i*10)+' 1820 '+(220+i*4))),'0 0 1700 740')}
function cat(){
let body=fill('#133773','M197 558C163 381 356 276 523 392C571 420 670 461 644 554C624 620 354 618 197 558Z')+
fill('#2251ad','M197 558C148 334 482 285 534 409Q323 404 323 573Z')+
stroke('#0f2d6b',50,'M208 514C195 661 497 600 532 584')+
stroke('#ffac5c',50,'M478 595L533 583')+
fill('#0b2356','M397 435L422 339 468 395Q510 386 547 398L614 351 609 451Q687 573 524 594Q351 576 397 435Z')+
fill('#ffb376','M420 416L430 372 454 403M567 407L599 381 595 426')+
fill('#fdfdff','M443 531Q472 506 505 478Q537 505 576 531Q521 611 443 531Z')+
stroke('#fdfdff',7,'M430 476q21 19 43 0M537 476q21 19 41 0')+
fill('#f17e54','M491 512L518 512L505 525Z')+stroke('#304477',3,'M505 521Q505 541 487 531M505 521Q505 541 522 531M457 518l-92 -11M455 531l-88 14M560 519l88 -11M560 532l85 8');
return disk('catsky',cir(250,312,135,'#fff4be')+cloud(525,256,.8)+cloud(220,300,.9)+
repeat(18,i=>rect(i*53,418-rnd(i)*90,56,304,0,'#92b4ed'))+
rect(0,535,800,265,0,'#7097e9')+rect(0,535,800,47,0,'#fff2ba')+
g('',body,'class="breath"')+repeat(3,i=>stroke('#285bd7',6,'M'+(556+i*37)+' '+(319-48*i)+'h26l-27 25h26','class="coin" style="--i:'+i+'"')),'#86bcff #e7f9ff #ffd699')}
function city(){
return svg(repeat(3,j=>repeat(40,i=>{let h=rnd(i+13*j)*180+(2-j)*55+50;
return g('translate('+(i*50-j*13)+' '+(380-h)+')',rect(0,0,61,h,0,['#a4c8fa','#729eee','#275ad4'][j])+repeat(10,k=>rect(7+k%2*22,15+Math.floor(k/2)*24,12,10,1,rnd(i+k)>.68?'#ffe5a0':'#ecf4ff')))})),'0 0 1900 380')}
function plane(){
let paths=repeat(9,i=>g('translate('+(160+i*58)+' '+(610-41*rnd(i))+') rotate('+(i*8-30)+')',fill('#6098ed','M-50 0L0 -77 46 0 0 -29Z')));
return disk('plsky',cloud(177,270,1.3)+cloud(643,166,.88)+cloud(688,449,.74)+cloud(313,534,.9)+paths+
stroke('#2052c1',4,'M68 729C104 489 438 601 354 434S76 462 210 504Q321 531 501 330','class="trail" stroke-dasharray="15 12"')+
g('rotate(8 449 334)',fill('#ff8d40','M180 341L650 175 496 487 393 375 330 466 320 376Z')+fill('#ffeac0','M180 341L650 175 320 376Z')+fill('#c33f12','M320 376L650 175 393 375 330 466Z')+fill('#ee5515','M330 466L393 375 414 401Z'),'class="flight"'),'#3780ed #afdfff #fcf6cc')}
function umbrella(){
return svg(grad('rainbg','#ffaf5f #ff6c27')+
repeat(6,i=>`<ellipse cx="405" cy="${648+i*16}" rx="${155+i*31}" ry="${13+i*5}" fill="none" stroke="#92d9ff" stroke-width="2" opacity=".55"/>`)+
g('rotate(-10 390 552)',stroke('#fcf5cb',12,'M391 225v353q0 83 -59 58q-22 -9 -22 -37')+fill('url(#rainbg)','M97 438Q140 258 390 250Q646 268 694 438Q625 385 551 444Q455 388 387 449Q276 384 228 444Q164 391 97 438Z')+fill('#ffcf7a','M98 438Q140 258 390 250Q284 280 228 444Q164 391 98 438Z')+fill('#f04b23','M390 250Q646 268 694 438Q625 385 551 444Q500 277 390 250Z')+fill('#ff7434','M390 250Q460 292 387 449Q276 384 228 444Q284 280 390 250Z')))}
function pendulum(){
return svg(grad('ball','#ffc885 #f65d20','0 0 1 1')+stroke('#94b6ee',2,'M16 540Q321 942 763 535','stroke-dasharray="8 13"')+g('',stroke('#2457b9',3,'M396 -400V588')+cir(396,588,105,'url(#ball)')+cir(365,549,20,'#ffd193'),'class="swing"'))}
return {laptop,island,time,knot,pages,stream,cat,city,plane,umbrella,pendulum};
})();
