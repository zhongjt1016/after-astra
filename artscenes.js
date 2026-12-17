/* Original vector landscapes for the classroom reading. */
(() => {
  let serial=0;
  window.illustration = name => {
    if (!['sea','friends','tree','sky'].includes(name)) return '';
    const id='folio'+name+(++serial)+'_', g=s=>'url(#'+id+s+')', k=s=>id+s;
    let seed = {sea:483,friends:125,tree:899,sky:43}[name];
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),
          r=(a,b)=>Math.round(a+(b-a)*rand()), rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
          dot=(x,y,z,f,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="'+f+'" opacity="'+o+'"/>',
          oval=(x,y,w,h,f,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" opacity="'+o+'"/>',
          path=(d,f,o=1)=>'<path d="'+d+'" fill="'+f+'" opacity="'+o+'"/>',
          line=(d,f,w=1,o=1)=>'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" opacity="'+o+'" stroke-linecap="round" stroke-linejoin="round"/>',
          group=(s,t='',a='',o=1)=>'<g transform="'+t+'" opacity="'+o+'">'+(a?'<g class="'+k(a)+'">'+s+'</g>':s)+'</g>',
          at=(x,y,s=1,t=0)=>'translate('+x+' '+y+') rotate('+t+') scale('+s+')',
          grad=(n,arr,y=800)=>'<linearGradient id="'+k(n)+'" x1="0" x2="0" y1="0" y2="'+y+'" gradientUnits="userSpaceOnUse">'+arr.map(([p,f])=>'<stop offset="'+p+'%" stop-color="'+f+'"/>').join('')+'</linearGradient>',
          halo=(n,f,a)=>'<radialGradient id="'+k(n)+'"><stop stop-color="'+f+'" stop-opacity="'+a+'"/><stop offset="1" stop-color="'+f+'" stop-opacity="0"/></radialGradient>',
          ink='#081d49', dark='#071937', blue='#1d51c9', cream='#fff2cd', gold='#ffad56', snow='#fbfdff';
    const css=['cloud 18 translate(23px,-2px)','far 14 translate(-16px,0px)','glide 7 translate(-12px,-9px) rotate(-3deg)','flutter 1.8 skewY(-6deg)','spark 2.5 translate(8px,0px)','shine 3.3 translate(-11px,0px)','fade 2.8 scale(.94)','fire 5 translate(11px,-20px)','leaf 6 translate(-46px,48px) rotate(77deg)','wind 9 translate(75px,55px) rotate(-123deg)'].map(s=>{
      const [a,t,...m]=s.split(' '), l=k(a), dim=['fire','spark','shine','fade','leaf','wind'].includes(a);
      return '.'+l+'{transform-box:fill-box;transform-origin:'+(a==='flutter'?'100% 50%':'center')+';animation:'+l+' '+t+'s ease-in-out infinite alternate}@keyframes '+l+'{to{transform:'+m.join(' ')+';'+(dim?'opacity:.44':'')+'}}';
    }).join('');
    const defs=halo('glow','#ffcf75',.58)+halo('light','#fff2ae',.86)+
      '<filter id="'+k('texture')+'" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".71" numOctaves="3" seed="5" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>'+
      '<pattern id="'+k('grain')+'" width="130" height="130" patternUnits="userSpaceOnUse"><rect width="130" height="130" filter="'+g('texture')+'"/></pattern>'+
      '<clipPath id="'+k('crop')+'"><circle cx="400" cy="400" r="383"/></clipPath>';
    let more='', art='', over='';
    const sky=(arr,y)=>{more+=grad('air',arr,y);return path('M0 0H800V800H0Z',g('air'))};
    function bird(x,y,z,rot,f=ink) {
      return group(path('M-22 -6 Q-10 -7 0 1 Q7 -11 25 -12 Q9 -8 2 5 L0 6 Q-7 -3 -22 -6',f),at(x,y,z,rot),'glide');
    }
    function flock(a,f) {return a.map(args=>bird(...args,f)).join('')}
    function cloud(x,y,z,rot=0,opacity=.95) {
      const p='M-185 0 L-108 -6 Q-105 -12 -87 -10 Q-74 -28 -57 -23 Q-45 -39 -30 -35 C-15 -74 39 -83 58 -49 Q78 -54 87 -31 Q109 -32 115 -17 Q132 -21 141 -12 L213 -5 L97 -3 L148 0 L-18 3 L-9 7 L-141 8 L-49 2Z';
      return group(path(p,'#fff9e7')+path('M-148 4 L-50 -4 Q-38 -18 -15 -16 Q-3 -39 18 -29 Q43 -47 70 -24 Q86 -21 87 -15 L106 -12 L8 -7 L45 -5 L-34 1 L24 4 L-115 6Z','#ffb76b',.32)+path('M-258 9L-185 5L-108 9ZM53 11L99 8L221 10Z','#fffaf2'),at(x,y,z,rot),x<400?'cloud':'far',opacity);
    }
    function ridge(points,f,rough=3) {
      let d='M'+points[0].join(' ');
      for(let i=1;i<points.length;i++){
        const [a,b]=points[i-1],[x,y]=points[i], n=Math.ceil((x-a)/7);
        for(let j=1;j<n;j++) d+='L'+Math.round(a+(x-a)*j/n)+' '+Math.round(b+(y-b)*j/n+r(-rough,rough));
        d+='L'+x+' '+y;
      }
      return path(d+'V810H0Z',f);
    }
    function traveler(x,y,z,flip=false) {
      const body=
        path('M-12 -64 L-11 -47 L-17 -7 L-10 -5 L-1 -41 L3 -44 L6 -18 L10 -6 L17 -7 L15 -54 L11 -68Z',ink)+
        path('M5 -59 L12 -53 L16 -8 L12 -8 L10 -39Z','#3256a8')+
        path('M-18 -8 L-10 -7 L-9 -4 L-11 -1 L-24 -1 Q-25 -5 -18 -8 M11 -8 L17 -8 L20 -5 Q26 -4 24 -1 L11 -1Z',dark)+
        path('M-24 -2 L-9 -3 L-10 -1 H-24ZM11 -2 H24 V-1 H11Z',gold)+
        path('M-6 -98 L5 -101 L7 -91 L-5 -88Z','#fb9865')+
        path('M-8 -99 Q-13 -102 -12 -111 L-15 -110 Q-12 -116 -8 -117 L-12 -117 Q-7 -121 -2 -122 L-4 -124 Q10 -124 11 -113 Q16 -112 11 -104 L8 -101 L6 -97 L-6 -96Z',dark)+
        path('M9 -116 Q14 -112 10 -106 L9 -100 L6 -98 L7 -104Z','#d45932')+
        path('M-8 -93 L-17 -87 L-24 -65 L-20 -54 L-15 -55 L-16 -64 L-13 -70 L-15 -56 Q4 -52 16 -58 L13 -72 L16 -65 L14 -58 L18 -55 L24 -66 L17 -87 L8 -94Z','#ff842e')+
        path('M-9 -93 L-18 -87 L-25 -65 L-21 -54 L-17 -55 L-18 -66 L-15 -74 L-12 -70 L-15 -56 L1 -55 L-6 -61 L5 -60 L-7 -67 L-11 -79 L-1 -77 L8 -90Z','#d93725')+
        path('M9 -93 L17 -87 L24 -66 L19 -72 L14 -82 L15 -62 L11 -66 L12 -81 L2 -82Z','#ffcf69')+
        path('M-14 -88 Q-10 -96 -6 -97 L7 -98 L14 -93 L9 -87 L-4 -82Z','#ff4c25')+
        path('M-7 -93 L-4 -96 L7 -98 L14 -93 L4 -94Z',cream)+
        group(path('M0 0 C-19 1 -22 -14 -39 -12 Q-56 -10 -61 -17 C-54 -4 -48 -7 -36 -6 C-22 -5 -18 9 0 4Z','#fe5423')+path('M0 2 Q-17 6 -34 -2 L-47 0 Q-38 -2 -33 3 Q-18 12 0 5','#e03e28'),'translate(-7 -94)','flutter');
      return group(body,at(x,y,z)+(flip?' scale(-1 1)':'')); 
    }
    function grass(x,y,len,n,c,h=17,wind=-1) {
      let d='';
      for(let i=0;i<n;i++) {
        const a=r(0,len),b=r(0,h*.47)+Math.round(Math.sin(a/16)*6+Math.cos(a/29)*6),H=r(3,h), S=r(1,Math.max(3,H/2))*wind;
        d+='M'+a+' '+b+'q-1 -4 '+S+' -'+H+'q'+(2-S)+' '+Math.round(.7*H)+' 3 '+H+'Z';
      }
      return group(path(d,c),at(x,y));
    }
    function ripples(n,top,base,x1,x2,w,h,col,anim='',o=.8) {
      let d='';
      for(let i=0;i<n;i++) {
        const y=r(top,base), x=r(x1,x2),a=r(3,w), b=r(1,h);
        d+='M'+x+' '+y+'l'+a+' -1 -'+Math.floor(a*.5)+' '+b+'Z';
      }
      return group(path(d,col),'',anim,o);
    }
    function stars(n,f) {
      return rep(n,()=>dot(r(45,761),r(15,428),r(4,18)/10,f,r(4,10)/10));
    }
    function glitter(x,y,z,f=snow) {
      return group(path('M-6 0 Q-.5 -.3 0 -10 Q.5 -.3 6 0 Q.5 .4 0 10 Q-.5 .4 -6 0',f),at(x,y,z),'fade');
    }
    if(name==='sea') {
      more+=grad('sea',[[0,'#ffe38b'],[54,'#ffda82'],[56,'#9bceef'],[59,'#5eadea'],[69,'#245fc8'],[88,'#174291'],[100,ink]])+
        grad('sun',[[0,'#fffcdb'],[37,'#fffaad'],[55,'#ffaf4a']]);
      art+=sky([[0,'#1d5cca'],[34,'#74c4fa'],[63,'#cbe5f4'],[85,'#ffd096'],[100,'#ff8960']],444);
      art+=dot(519,354,261,g('glow'))+dot(519,354,103,g('sun'));
      art+=group(line('M52 395 Q271 267 570 30',snow,1.25,.58)+line('M32 408 Q260 276 452 120',snow,.7,.7),'','far');
      art+=cloud(72,347,1.03,-9)+cloud(217,338,.45,-7)+cloud(562,372,.22,3,.75)+cloud(770,291,.78,10)+cloud(665,333,.42,6,.8);
      art+=path('M0 386L215 378L90 389L315 390L97 396H0ZM417 380L605 379L736 366L832 376L611 385ZM609 396L694 392H800V401Z','#fff7d6',.8);
      art+=ridge([[0,381],[83,393],[133,389],[245,424],[278,418],[355,434],[466,443],[621,439],[690,423],[760,397],[804,410]],'#907f9c',2);
      art+=ridge([[0,407],[84,402],[180,427],[224,431],[349,447],[603,447],[730,423],[810,427]],'#54689d',2);
      art+=path('M-10 442H810V810H-10Z',g('sea'))+line('M0 442H800','#ffe7b9',2);
      art+=ripples(165,447,620,0,777,102,6,'#1f58b9','',.47)+ripples(129,447,600,0,777,62,4,'#f5f3ef','shine',.7);
      for(let j=0;j<4;j++){
        let beams='';
        for(let i=0;i<52;i++){
          const a=rand(),y=443+Math.round(a*a*223), w=Math.round(35+74*a),
            x=519+r(-w,w),s=r(4,Math.round(16+41*a));
          beams+='M'+(x-Math.round(s/2))+' '+y+'l'+s+' -1 -'+r(2,s)+' '+r(1,4)+'Z';
        }
        art+=group(path(beams,['#ffc266','#ffee99','#fff6bd',snow][j]),'',j%2?'spark':'shine',.94);
      }
      art+=rep(17,()=>glitter(r(450,605),r(470,646),r(3,11)/10));
      art+=group(path('M-22 0H23L17 5H-13ZM0 -48V-2H-18Q-9 -13 0 -48',ink)+path('M2 -44Q19 -21 20 -5H2M-1 -37 L-3 -5 H-14Z',cream),at(665,487,.87),'far');
      art+=group(path('M-12 0H12L8 3H-8ZM0 -25V-2H-8Z',ink)+path('M2 -23L12 -3H2',cream),at(385,457,.62),'cloud');
      art+=flock([[365,166,.9,-10],[414,149,.47,14],[348,198,.59,11],[451,163,.31,-5],[634,297,.48,18],[652,278,.26,3]]);
      art+=ridge([[0,536],[81,557],[161,559],[239,597],[284,606],[308,616],[367,619],[392,643],[480,677],[550,687],[638,709],[815,763]],blue,4);
      art+=path('M0 563L85 566L186 588L249 623L300 623L346 665L319 652L293 640L338 700L395 709L376 697L501 701L467 686L677 722V800H0Z',ink);
      art+=path('M0 532L104 551L140 560L123 563L220 599L274 603L284 609L310 607L367 620L318 615L286 621L272 616L195 604L109 566L61 570Z','#fab35e');
      art+=grass(30,558,99,70,ink,43)+grass(62,565,112,68,ink,55)+grass(142,582,48,36,ink,36)+grass(178,599,65,60,ink,29)+grass(202,606,71,41,blue,30)+grass(242,611,74,22,ink,19)+grass(304,620,65,48,ink,23)+grass(360,651,45,34,ink,30);
      art+=grass(40,632,155,54,'#2d6cd7',54)+grass(204,690,120,34,'#2369ca',26)+grass(343,730,132,31,'#2f5aab',27);
      art+=oval(261,616,52,4,ink,.8)+traveler(285,615,1.18);
      art+=rep(21,()=>dot(r(106,228),r(607,667),r(1,3),gold));
    }
    function crown(x,y,w,h,f,tint,angle=0,n=40) {
      let d='', chips='';
      for(let i=0;i<=n;i++){
        const a=i*2*Math.PI/n, z=.89+rand()*.15, X=Math.round(z*w*Math.sin(a)), Y=Math.round(z*h*Math.cos(a));
        d+=(i?'L':'M')+X+' '+Y;
        if(i%3&&Y<.15*h)chips+='M'+(X-r(0,13))+' '+(Y+r(1,10))+'l'+r(4,12)+' -'+r(2,9)+' -2 6Z';
      }
      const rows=rep(9,()=>{const x=r(-w*.85,w*.85),H=Math.round(h*Math.sqrt(1-(x/w)**2));return oval(x,r(-H,-.48*H),Math.round(w*.24),Math.round(h*.26),f)});
      return group(path(d+'Z',f)+rows+path(chips,tint,.86),at(x,y,1,angle)); 
    }
    if(name==='friends'){
      art+=sky([[0,'#081948'],[38,'#1746ac'],[67,'#4e88e7'],[92,'#ffa07a'],[100,'#ffd798']],433)+stars(92,cream);
      art+=path('M453 114A36 36 0 1 0 503 157A40 40 0 0 1 453 114Z',cream)+dot(464,151,90,g('glow'),.29);
      art+=glitter(400,103,.8)+glitter(537,169,.68)+glitter(319,173,.51)+glitter(505,235,.52);
      art+=path('M0 342L281 345L310 350L174 358H0ZM502 354L756 338L810 361H679L733 351ZM120 370L301 366L528 374L75 376Z','#ffcb92',.57);
      art+=ridge([[0,325],[125,366],[225,346],[294,366],[349,363],[449,403],[515,374],[584,368],[627,332],[726,309],[827,348]],'#354e98',4);
      art+=ridge([[0,372],[107,373],[187,396],[237,382],[396,422],[557,393],[663,395],[777,355],[820,367]],'#18357c');
      art+=rep(54,(i)=>{
        const x=i*15,y=434-r(6,48),w=r(11,26);
        return path('M'+x+' '+y+'h'+w+'V443H'+x+'Z',i%4===0?'#29468c':'#163268')+
          path('M'+(x+3)+' '+(y+3)+'h3v4h-3ZM'+(x+9)+' '+(y+3)+'h3v4h-3ZM'+(x+3)+' '+(y+9)+'h3v4h-3Z',i%4===0?cream:gold);
      });
      art+=path('M0 438H810V580H0Z','#2558ba')+ripples(79,441,527,9,748,41,3,'#a6d3ff','shine',.6);

      art+=rep(13,()=>{
        const x=r(100,727);
        return ripples(12,439,495,x-7,x+8,15,4,'#ffd68d',x%2?'spark':'shine',.9);
      });
      art+=path('M0 545L800 536V800H0Z','#12295f')+path('M0 539L800 531V555L0 572Z','#527ed5');
      art+=line('M0 483L800 477M0 521L800 512',dark,6)+rep(15,i=>line('M'+(i*58)+' 482v63',dark,5));
      art+=oval(451,596,310,46,'#ea8754',.23)+oval(481,588,202,24,'#f79b54',.25);
      art+=ripples(46,559,710,38,746,139,6,'#4280da','',.53)+ripples(46,560,630,240,596,83,3,'#ffbd7d','',.49);
      art+=line('M606 578V247Q606 228 592 228H557Q538 228 538 248 M609 274L567 230',dark,9)+path('M599 503H613L620 574H593Z',ink);
      art+=dot(538,273,160,g('glow'))+dot(538,273,76,g('light'))+dot(538,273,41,g('light'),'1');
      art+=path('M528 239H548V246L568 259H508L528 246Z',dark)+path('M515 259H561L550 291H526Z','#ffe39d')+line('M515 260L525 292H551L561 260M538 261V289',dark,3.4)+dot(538,274,10,'#fffee4');
      art+=path('M12 584Q111 474 109 360Q89 305 26 306L45 260Q123 315 111 233L113 130L146 103L142 242Q175 220 196 159L205 160Q195 225 154 259Q261 260 301 172L311 173Q289 253 236 266Q135 283 149 349Q169 455 133 550L175 579L68 594Z',dark);
      art+=path('M119 559Q161 449 133 320Q144 270 169 265Q134 287 146 352Q164 481 131 551L151 573Z','#d97448');
      art+=path('M819 413L757 275L774 190L693 139L679 149L754 206L752 249L688 207L611 185L685 221L744 268L786 398Z',dark);
      [[98,154,196,100],[31,237,96,113],[178,190,99,63],[241,152,96,51],[271,72,152,69],[146,50,121,69],[42,324,47,64],[700,142,121,78],[790,233,107,74],[657,104,85,94],[706,36,169,91]].forEach(([x,y,w,h],i)=>{art+=crown(x,y,w,h,i%2?dark:'#091d44','#1f56ac',r(-18,28))});
      art+=crown(46,457,76,119,ink,blue)+crown(764,510,87,83,ink,blue,-17);
      art+=line('M74 200Q323 361 606 228Q742 330 838 271',dark,2.7);
      for(let i=1;i<11;i++){
        const t=i/11,x=Math.round(74*(1-t)**2+646*(1-t)*t+606*t*t),y=Math.round(200*(1-t)**2+722*(1-t)*t+228*t*t);
        art+=line('M'+x+' '+y+'v10',dark,2.7)+dot(x,y+13,22,g('glow'))+dot(x,y+12,5.4,i%3?cream:'#ffac54');
      }
      art+=line('M169 576L197 619M218 569L171 619M258 568L225 610M637 574L677 614M620 572L593 619',dark,7);
      art+=path('M147 562H273V579H155Z M549 566H673L665 580H553Z','#081934')+path('M143 562H276L264 556H150ZM549 566H674L662 560H555Z','#f79550');
      art+=path('M214 485Q221 450 252 448Q276 447 293 483L300 528L333 544L345 595L365 605L363 614H328L311 562L306 609L317 618H284L282 599L284 570L236 567Q211 552 214 485Z',dark);
      art+=path('M244 450Q242 440 240 412L270 394L282 420L289 430L282 432L280 443L264 445L265 461Z','#ef996a');
      art+=path('M239 450Q215 437 228 409Q238 387 267 390L264 386Q291 394 282 408L270 416L265 429L259 425Q252 423 257 437L250 451Z',dark);
      art+=path('M213 533L209 476Q215 450 243 444L269 455L281 469L292 490L313 482L320 499L278 515L272 510L275 536Z','#2364c7');
      art+=path('M252 454L268 455L281 470L292 490L313 482L320 499L296 503L281 497L267 467Z','#ffb264');
      art+=path('M313 482L328 475L329 467L339 470L346 485L341 492L320 499Z','#ffbd82');
      art+=path('M328 462H350L347 483H332Z',cream)+path('M329 467H349L346 481H334Z',gold);
      art+=path('M506 473Q534 441 563 452Q597 470 603 551L582 570H521L502 610L464 615L467 604L478 599L488 551L526 534Z',dark);
      art+=path('M546 454L544 441L524 440L521 430L515 427L520 419L522 403L551 394L560 427L565 448Z','#ffcb8f');
      art+=path('M515 410Q515 385 548 384Q576 385 579 409Q580 442 608 459L572 476L556 449L545 436L547 425Q558 423 553 414Q546 410 543 422L534 403L526 413Z',dark);
      art+=path('M510 544L518 486L495 492L478 479L483 471L499 474L528 454L551 446L581 460Q591 493 593 536Z','#fff0cb');
      art+=path('M505 477L525 471L548 451L537 494L567 533L513 543L517 490L500 491Z','#ff9b54');
      art+=path('M482 471L456 439L458 426L454 421L443 432L443 446L477 485L493 475Z','#ffc188');
      art+=path('M441 419H463L461 439L444 441Z',cream)+path('M444 424H461L459 439H445Z',gold);
      art+=line('M320 506L308 608M490 509L518 608M323 569H501M400 523V582',dark,7);
      art+=path('M285 506H523L510 517H292Z',dark)+oval(404,505,119,9,'#ffc070');
      art+=path('M391 480H408L407 502H394ZM467 489H485L484 505H469Z',cream)+dot(377,498,6,'#ffe97a');
      art+=path('M345 564Q346 482 357 473L388 450L436 462Q467 497 459 557L467 570L464 629H443L424 583L380 589L365 630H344Z',dark);
      art+=path('M375 452Q349 428 365 399L359 403Q378 372 404 393Q436 397 426 433L412 457Z',dark);
      art+=path('M367 453L391 445L414 449L434 455L447 475L459 560L424 573L344 566L341 493L356 467Z','#ee542a');
      art+=path('M375 453L400 446L431 452L445 475L448 508L433 497L434 554L410 529L399 484L352 470Z','#ff8b37');
      art+=path('M420 448L436 455L450 473L460 523L451 539L436 470Z','#ffde86');
      art+=line('M336 647L340 539H459L469 647M345 603H462M345 585H458',dark,8);
      art+=path('M332 546H463L461 574H335Z',ink)+path('M332 546H463V550H332Z','#375589');
      art+=grass(66,658,200,77,dark,70)+grass(529,662,207,81,dark,83,1)+ridge([[0,634],[140,648],[273,686],[392,704],[485,686],[612,670],[785,617]],dark);
      art+=rep(18,()=>group(dot(0,0,8,g('glow'))+dot(0,0,1.8,cream),at(r(80,740),r(314,709)),'fire'));
    }
    if(name==='tree'){
      art+=sky([[0,'#4185ed'],[38,'#9edbff'],[75,'#fff6d6'],[100,'#ffd18b']],620);
      art+=cloud(66,433,.89,-4)+cloud(666,417,.82,8)+cloud(621,488,.44,1);
      art+=ridge([[0,518],[138,477],[219,508],[384,542],[504,495],[565,517],[653,485],[742,499],[808,473]],'#9ebee2',4);
      art+=ridge([[0,531],[95,502],[191,550],[385,573],[510,558],[610,533],[708,542],[795,509]],'#4177ce');
      art+=ridge([[0,578],[180,565],[312,583],[409,592],[488,584],[648,569],[843,541]],'#659eef');
      art+=ridge([[0,615],[175,587],[299,581],[412,598],[560,616],[647,622],[817,584]],'#1f5ade',2);
      art+=path('M0 618Q211 557 389 593L292 589L139 610L426 600L372 614L600 651L283 633L0 689Z','#ffb951');
      art+=path('M323 612L482 635L374 647L623 690L356 685L479 708L372 697L205 735L0 646Z','#133585');
      art+=grass(94,598,159,65,blue,24)+grass(365,603,127,43,'#ffb951',22)+grass(502,624,131,55,'#ffc059',17);
      const C=(x,y,w,h,f,t,a=0)=>crown(x,y,w,h,f,t,a,Math.min(80,Math.round(w*.7)));
      [[149,325,115,70],[213,264,106,79],[297,204,112,92],[417,207,144,112],[518,255,113,84],[583,288,94,81],[653,332,69,62],[538,348,105,77],[332,315,124,78],[306,405,89,65],[196,364,128,70]].forEach(v=>{art+=C(...v,'#2d63ce','#83cffe',r(-26,21))});
      art+=path('M236 607Q316 581 326 528Q336 484 298 447L229 398L164 369L131 331L187 361L234 378L215 312L233 339L251 380L315 428L333 438L313 378L260 289L231 240L279 289L326 354L310 277L350 353L369 406L385 358L413 298L425 228L432 318L411 372L449 354L513 253L485 328L574 294L467 367L407 401L382 449L393 466L457 410L514 388L548 354L558 310L563 349L645 306L602 352L554 374L524 408L479 424L406 484L379 514L371 550L389 577L413 594L454 611L390 598L404 609L341 593L308 605L325 591Z',ink);
      art+=path('M329 579L353 524L336 465L321 444L349 462L367 483L361 459L395 398L375 458L380 486L419 450L395 489L373 505L358 544L366 579L390 596L345 579L351 555Z','#2755b9');
      art+=path('M375 572L365 553L376 511L408 475L394 497L381 517L374 545L388 574L412 593ZM305 441L252 389L278 399L325 439ZM378 424L419 347L430 333L399 415Z','#568be0');
      art+=line('M308 433L229 422L159 392M227 420L182 431M272 313L166 303L131 276M323 360L331 257L359 207M405 377L474 335L522 334M461 418L507 419L564 402L607 361M568 402L603 391L658 387M380 365L392 302L376 247',ink,6);
      art+=line('M283 417L208 371L150 358M209 373L173 347L161 313M412 455L426 415L462 374M565 367L621 365L681 339M281 320L235 304L214 256M331 265L306 222L310 189M198 418L132 405L120 382',ink,3);
      [[120,316,74,53],[167,245,80,68],[246,223,84,62],[347,204,112,90],[464,175,90,71],[555,230,114,64],[608,277,90,68],[644,332,73,42],[552,345,75,33],[427,294,72,52],[308,286,72,78],[217,321,70,38],[121,388,65,24],[224,397,50,27],[335,374,43,31],[489,386,42,22]].forEach(([x,y,w,h],i)=>{
        art+=C(x,y,w,h,'#103985','#477cdf',r(-18,19))+C(x-6,y-18,Math.floor(w*.87),Math.floor(h*.86),i%3?'#1956ce':'#2365ed','#7eceff',r(-17,12));
      });
      [[169,282,51,37],[263,160,69,52],[403,146,70,62],[349,169,54,36],[521,210,69,39],[487,254,58,39],[578,265,40,41],[349,280,61,39],[278,350,44,20],[675,313,33,20],[140,335,36,21]].forEach(v=>{art+=C(...v,'#337bea','#a0e4ff',r(-28,10))});
      art+=traveler(523,628,.84,true);
      art+=path('M520 625L636 667L616 667L500 627Z',ink,.75)+grass(474,629,95,39,blue,16);
      art+=ridge([[0,596],[103,638],[220,681],[352,706],[401,727],[605,685],[811,595]],ink,8);
      art+=grass(61,653,113,48,ink,42)+grass(156,680,112,54,ink,59)+grass(252,704,119,83,ink,45)+grass(513,693,100,47,ink,39)+grass(600,663,110,54,ink,62);
      art+=rep(31,()=>group(path('M-5 2Q-3 -3 7 -2Q3 4 -5 2Z',rand()<.58?'#ff993b':'#fff0af'),at(r(140,639),r(652,724),r(3,10)/10,r(-45,45))));
      art+=rep(23,()=>group(path('M-8 3Q-6 -5 10 -4Q5 6 -8 3Z',rand()<.54?blue:'#fb8633'),at(r(120,684),r(399,514),r(27,90)/100,r(-55,80)),rand()<.5?'wind':'leaf'));
      over+=flock([[675,165,.56,-9],[708,133,.92,-15],[740,108,.41,20]]);
    }
    if(name==='sky'){
      art+=sky([[0,'#1247b7'],[22,'#398cf1'],[43,'#81cfff'],[66,'#f4e5cb'],[82,'#ffb46e'],[100,'#ff8050']],437);
      art+=dot(275,397,245,g('glow'))+dot(275,397,145,g('light'))+dot(275,397,63,'#fff8bb');
      art+=group(path('M47 347Q158 295 225 248Q300 216 465 74Q332 213 239 258Q487 150 577 3H684Q515 151 283 256L415 209L212 294L310 244L148 321Z','#fff7df',.78)+path('M-10 312Q111 286 321 113Q178 255 62 300L135 291L25 335Z',snow,.81),'','far');
      art+=cloud(691,212,.91,22)+cloud(586,201,.53,27)+cloud(592,272,.4,19)+cloud(46,354,.97,-12)+cloud(137,355,.46,-10)+cloud(236,319,.2,-6);
      art+=path('M42 405L279 370L129 399L347 389L109 420ZM388 294L712 319L802 297V367L569 327L627 318ZM320 362L585 341L630 347L470 356L529 357Z','#fff3c6',.86);
      art+=line('M268 237Q451 134 556 22','#fffdf3',2.5,.9)+line('M65 334Q304 209 427 58',snow,1.5,.6);
      art+=flock([[357,252,.51,-6],[383,228,.77,5],[421,235,.41,20],[465,194,.42,-17],[279,298,.36,14]],ink);
      art+=ridge([[0,346],[51,381],[88,374],[141,394],[186,398],[233,426],[295,425],[335,416],[379,384],[402,393],[426,379],[459,371],[469,356],[542,335],[565,350],[597,336],[688,375],[786,319],[810,326]],'#ac88a1',4);
      art+=path('M391 394L426 370L463 361L503 340L542 330L566 345L582 343L557 359L543 352L528 369L536 349L503 360L464 375L480 359Z','#ffda9c');
      art+=ridge([[0,365],[76,399],[174,428],[217,423],[342,465],[655,455],[817,452]],'#857aaa',4);
      art+=ridge([[0,451],[192,458],[290,471],[362,440],[416,433],[482,402],[504,407],[625,377],[710,388],[805,350]],'#616aa5',3);
      art+=path('M0 459Q225 466 522 452L466 496L180 543H0Z','#ac88a1');
      art+=ridge([[0,389],[128,443],[169,452],[232,483],[284,496],[358,504],[482,523],[810,559]],'#3864ae',3);
      art+=ridge([[0,527],[196,529],[386,501],[466,477],[547,463],[617,422],[686,428],[804,374]],'#2050a8',3);
      art+=path('M281 461Q405 469 323 480Q261 487 355 496Q409 504 319 514Q230 525 359 547Q516 574 222 602L143 696H0L190 556Q278 536 233 530Q202 521 305 511Q388 504 335 499Q247 487 321 478Q378 470 281 461Z','#ffe7a6');
      art+=ridge([[0,484],[119,530],[206,554],[247,581],[372,633],[817,727]],'#123c8b',3);
      art+=ridge([[0,767],[187,666],[339,587],[410,581],[491,558],[561,515],[718,483],[820,464]],'#234797',5);
      art+=path('M416 585L453 568L506 557L562 565L602 576L633 563L746 552L803 524V813H242L303 728L341 696L395 663L433 606Z',dark);
      art+=path('M414 584L455 563L496 559L531 559L545 562L582 568L607 563L663 566L614 573L592 583L510 572L451 588Z','#ffa33f');
      art+=path('M437 599L511 586L468 602L440 637L460 608L398 688L459 651L428 696L335 731L367 693L409 664ZM575 618L639 579L709 569L657 601L636 629L643 608L592 656L612 612Z','#1d479d');
      art+=traveler(520,565,.99,true)+grass(569,574,117,70,dark,41,1)+grass(676,567,86,60,dark,58,1)+grass(448,577,30,18,ink,18,1)+grass(531,574,56,22,ink,16,1);
      art+=grass(574,615,98,39,'#3663b1',26,1)+grass(414,713,125,34,'#24417c',31,1);
      art+=rep(26,()=>dot(r(561,697),r(580,617),r(1,3),rand()>.5?gold:cream));
      over+=flock([[88,178,.92,7],[63,163,.41,-16],[134,158,.61,-14]]);
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" aria-hidden="true" style="display:block;overflow:visible;isolation:isolate" id="'+id+'view"><defs>'+defs+more+'</defs><style>'+css+'@media(prefers-reduced-motion: reduce){#'+id+'view g{animation:none!important}}</style><g clip-path="'+g('crop')+'">'+art+'<rect width="800" height="800" fill="'+g('grain')+'" opacity=".37" style="mix-blend-mode:soft-light;pointer-events:none"/></g>'+over+'</svg>';
  };
})();

