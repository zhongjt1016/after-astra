const $=id=>document.getElementById(id), pad=n=>('0'+n).slice(-2);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const blossom='<svg viewBox="-1 -1 102 102" class="blossom" role="img" aria-label="OpenAI">'+repeat(6,i=>'<path d="M50 66.166 22 50V30.7A24.3 24.3 0 0 1 62.872 12.928" transform="rotate('+60*i+' 50 50)"/>')+'</svg>';
const sparkle='<svg viewBox="0 0 48 48" class="glint" aria-hidden="true"><path fill="currentColor" stroke="none" d="M24 0C26 18 30 22 48 24C30 26 26 30 24 48C22 30 18 26 0 24C18 22 22 18 24 0Z"/></svg>';
const book='<svg viewBox="0 0 24 24"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/></svg>';
const refIcon='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.6"/></svg>';
const photos=[
 ['看不见笔尖，写了什么？','一段只拍到手和笔杆的视频。有人让模型根据细微的动作推测书写内容。'],
 ['一个人，能做多大的场景？','有人用科幻电影中的工业场景测试建模能力，分享了自己制作的片段。'],
 ['从想象到一座游泳馆','当光照、水面与建筑出现在同一个画面里，观众开始讨论哪些细节还能看出破绽。'],
 ['“美术已死”？','一张玻璃穹顶的画面，配上了这个颇有争议的标题。'],
 ['弹幕里的分歧','同一场演示，有人惊叹，也有人认为这只是一场闹剧。'],
 ['只听声音，能判断车出了什么问题吗？','有人给模型一段汽车录音，尝试让它从声音里找出异常。']
];
const titles=['GPT-6.3 Astra','震惊瘫坐','我的专业会怎样？','当 AI 伸出手','再过二十年','努力的意义','人应该怎样度过一生','体验、连接、创造','十年与一个下午','一只猫的价值','谁的自由？','亲自感受','自己的愿望','彼此陪伴','亲手创造','慢慢长大','一个下雨的下午','时间的重量','认出自己的一生','生命的作者'];
const readAt=[2,6,12,18,21,24,35,47,60,77,88,97,101,105];
function orbScene(){
return `<div class="constellation" aria-label="Astra 与网络讨论片段">
<div class="orbshadow"></div>
<div class="orbit o1"></div><div class="orbit o2"></div><div class="orbit o3"></div>
<div class="planet"><img alt="" src="lens.webp" fetchpriority="high">${blossom}</div>
<div class="orbit near"></div>
<i class="moon m1"></i><i class="moon m2"></i><i class="moon m3"></i><i class="moon m4"></i>
${[1,0,2,5].map((j,i)=>`<button aria-label="${photos[j][0]}" class="still shot${i}" data-photo="${j}"><img alt="" src="story${j}.webp"></button>`).join('')}
<span class="star a">${sparkle}</span><span class="star b">${sparkle}</span><span class="star c">${sparkle}</span></div>`
}
const page=[];
function slide(cls,body){let n=page.length+1;page.push(`<section id="p${n}" class="${cls}" aria-label="${n} / ${titles[n-1]}" inert>${body}</section>`)}
slide('cover',`<div class="opening">
<div class="date"><i></i>2026.12.12</div>
<h1>GPT-6.3<br><em>Astra</em></h1>
<p>看视频，听击球声。<br>它据此建模，估算出球的<span>三维轨迹</span>。</p></div>${orbScene()}`);
slide('impact dark',`<div class="shock">${repeat(12,i=>'<i style="--i:'+i+'"></i>')}</div><h2>${[...'震惊瘫坐'].map((x,i)=>'<b style="--i:'+i+'">'+x+'</b>').join('')}</h2>`);
slide('work',`<div class="trio"><h2>它在帮我，还是在取代我？</h2><div class="industries">
<figure><div>${models.laptop()}</div><figcaption><h3>软件工程</h3><p>Claude Code、Codex<br>能写代码，也能改 Bug。</p></figcaption></figure>
<figure><div>${models.island('game')}</div><figcaption><h3>游戏开发</h3><p>一个人也能把脑海里的<br>关卡做成可玩的原型。</p></figcaption></figure>
<figure><div><button data-open="building" aria-label="查看建筑建模示例"><img src="story9.webp" alt="建筑参考照片和 Rhino 三维模型对比图"></button></div><figcaption><h3>建筑设计</h3><p>从一张参考照片出发，<br>尝试搭出三维模型。</p></figcaption></figure>
</div></div>`);
slide('robot',`<div class="robotstory"><h2>通用模型也能做<span>灵巧操作</span>？</h2><div class="robogrid">
<div class="rleft"><div class="date"><i></i>12 月 14 日　Skydive 发布</div>
<button data-open="robot" aria-label="查看灵巧操作演示来源"><img src="story6.webp" alt="Skydive 与 General S0 灵巧手操作演示，任务是把钉子立起来"></button>
<div class="hz"><strong>≈ 5 Hz</strong><div class="pulses">${repeat(5,i=>'<i style="--i:'+i+'"></i>')}</div><div>每秒约 5 次界面操作<br><small>指令输出频率，与触觉采样率不同</small></div></div></div>
<div class="chart"><h3>另一组实验　<span>DexJoCo 仿真成功率</span></h3>
${[['ACT','模仿学习',22.7],['GR00T N1.5','VLA',30.5],['π₀.₅','VLA',40.3],['DexPear','GPT-6.3 Astra',72.7]].map(([method,tag,v],j)=>`<div class="barrow"><div><b>${method}</b><span>${tag}</span><strong>${v.toFixed(1)}%</strong></div><div class="bline"><i style="--len:${v}%;--i:${j}"></i></div></div>`).join('')}
<p>同为 11 个任务。前三种方法各测 1,650 次，<br>DexPear 测了 33 次，结果仅供参考。</p></div></div></div>`);
slide('future',`<div class="timeline"><h2>再过二十年，谁敢想？</h2>
<div class="times">${[['大哥大、小灵通','二十多年前，<br>人们还在用小灵通。'],['2025','AI 一本正经地胡说，<br>我还得逐条核对。'],['2026','它开始听声音、看视频，<br>还能操作机械臂。'],['2046','那时，我们习以为常的<br>又会是什么？']].map(([a,b],i)=>`<div class="moment"><div class="timeart">${models.time(i)}</div><div class="track"><i></i></div><b>${a}</b><p>${b}</p></div>`).join('')}</div>
<p class="forecast">先猜近一点。如果再过一两年，家里就有了人形机器人呢？</p></div>`);
slide('meaning',`<div class="question"><div class="premise">假如机器人走进千家万户</div><p>工作机会会变多，还是更少？<br>学校还要教我们什么？</p><h2>AI 几秒就能解出来，<br>我花一晚做这道题，<br>到底<span>值在哪里</span>？</h2><p class="deep">我总把一件事的意义，和亲自做这件事<br>能带来的价值绑在一起。</p></div><div class="knot">${models.knot()}</div>`);
slide('articlecover',`<div class="bookcover"><div class="bigquote">“</div><p>当我问 GPT 6.3 Astra，</p><h2>人应该怎样<br><span>度过一生</span>？</h2><div class="by">小红书「不磨叽」分享的 AI 问答节选</div></div><div class="pages">${models.pages()}</div>`);
slide('openingquote',`<div class="orbittext">${models.stream()}</div><div class="verse"><h2>人应该尽可能自由、深入、丰富地<br><span>体验</span>这个世界，<br>与一些人建立深刻的<span>连接</span>，<br>并且按照自己的意志，<br><span>创造</span>一些原本不存在的东西。</h2></div>`);
slide('years',`<div class="yearsbox"><div class="split"><div><big>十年</big><p>一个人花费十年掌握的技能，</p></div><i></i><div><big>一个下午</big><p>另一个人可能通过 AI 在<br>一个下午完成相似的成果。</p></div></div><h2>${article[15]}</h2></div>`);
slide('cat',`<div class="catcopy"><p>我们喜欢一只猫，<br>并不会要求它证明自己对社会的贡献。</p><h2>为什么轮到自己，<br>就必须通过<span>有用</span><br>来证明自己值得存在？</h2></div><div class="catart">${models.cat()}</div>`);
slide('society',`<div class="statement"><p>当然，现实中的财富分配、资源垄断、就业冲击，<br>未必会随着技术进步自动解决。</p><h2>生产力的解放能否转化为<br><span>普通人的自由</span>，<br>仍然取决于人类如何组织社会。</h2></div><div class="city">${models.city()}</div>`);
function essay(i,head,quote,art,sub=''){
slide('essay e'+i,`<div class="extract"><div class="kicker">如果我是一个人类，我会特别珍惜五件事</div>
<div class="five">${repeat(5,j=>'<i class="'+(i===j+1?'on':'')+'"></i>')}</div><h2>${head}</h2><p>${quote}</p>${sub?'<p>'+sub+'</p>':''}</div><div class="art">${art}</div>`)}
essay(1,'拥有一个能够充分<br>感受世界的身体','我可以描述海边的落日，解释光线的散射，写出一百首关于黄昏的诗……',illustration('sea'),article[27]);
essay(2,'保留自主产生<br>欲望的能力','在没有推荐、没有奖励、没有观众、没有外界期待的情况下，<br>你依然知道自己想做什么。',models.plane(),article[43]);
essay(3,'与有限的几个人，<br>建立足够深刻的关系',article[52],illustration('friends'),article[53]);
essay(4,'创造一些东西，哪怕<br>AI 做得比你好一万倍',article[67],models.island('make'),article[65]);
essay(5,'爱上一些需要漫长<br>时间才能完成的事情',article[81],illustration('tree'),article[83]);
slide('rain dark',`<div class="showers">${repeat(70,i=>'<i style="--x:'+(i*31%101)+'%;--delay:-'+(i*37%67)/10+'s;--speed:'+(1+i%13/7)+'s"></i>')}</div><div class="raindrop">${models.umbrella()}</div><h2>你希望和谁<br>共同度过一个<span>下雨的下午</span>？</h2>`);
slide('weight',`<div class="finite"><p>技术可以帮助你实现愿望，却无法凭借自身的计算能力，<br>证明哪一种愿望更值得你用有限的一生去实现。</p><h2>而恰恰因为你的时间有限，<br>你的选择才具有<span>重量</span>。</h2></div><div class="pendulum">${models.pendulum()}</div>`);
slide('return',`<div class="homecopy"><p>我也希望自己拥有大量<br>看起来什么都没有发生的、<br>平静而愉快的日子。</p><h2>等到最后回头看的时候，<br>我能够<span>认出自己的一生</span>。</h2></div><div class="art">${illustration('sky')}</div>`);
slide('finale',`<div class="finalscene">${models.stream()}</div><div class="last"><p>而在一个机器越来越无所不能的时代，<br>我认为，人类尤其值得保留的，</p><h2>就是这种对自己生命的<br><span>作者身份</span>。</h2><div class="by">《当我问 GPT 6.3 Astra，人应该怎样度过一生》</div></div>`);
const stage=$('stage'),panel=$('panel'),main=$('slides'),content=$('content');
main.innerHTML=page.join('');
let at=-1,mode='',pic=0,oldFocus, startX=0,startY=0;
const total=page.length;
$('total').textContent=total;
const extra=[
'<button class="open extra" data-photo="0"><span class="stack">'+[3,4,1].map(n=>'<img src="story'+n+'.webp" alt="">').join('')+'</span>网络热议 <small>06</small></button>',
'', '<button class="extra" data-open="building">'+refIcon+' 建筑建模示例</button>',
'<button class="extra" data-open="robot">'+refIcon+' 演示与数据来源</button>','',''];
function fromHash(){return Math.max(0,Math.min(total-1,(parseInt(location.hash.slice(1))||1)-1))}
function go(n){
 n=Math.min(total-1,Math.max(n,0));if(n===at)return;
 let last=at;at=n;
 stage.style.setProperty('--sign',last<n?1:-1);
 if(last>=0){let prev=main.children[last];prev.classList.remove('active');prev.inert=true}
 let slide=main.children[n];slide.inert=false;slide.classList.add('active');
 document.body.className=slide.classList.contains('dark')?'dark':'';
 document.body.dataset.page=n+1;
 $('current').textContent=pad(at+1);$('progress').style.width=(at+1)/total*100+'%';
 $('prev').disabled=at===0;$('next').disabled=at===total-1;
 $('chapter').textContent=n===3?'具身智能':n<6?'课堂讨论':n===6?'一篇问答':'原文节选';
 $('extra').innerHTML=n<6?extra[n]:'<button class="extra" data-open="read">'+book+' 阅读全文</button>';
 $('announce').textContent='第 '+(n+1)+' 页，'+titles[n];
 if(location.hash!=='#'+(n+1))history.replaceState(null,'','#'+(n+1));
}
function modal(kind,title,html,actions=''){
 if(!panel.open)oldFocus=document.activeElement;
 mode=kind;panel.className=kind;
 $('dialogTitle').textContent=title;content.innerHTML=html;
 $('actions').innerHTML=actions;
 if(!panel.open)panel.showModal();
 content.scrollTop=0;$('close').focus({preventScroll:true})
}
function toPhoto(i){
 pic=(i+6)%6;
 let [label,desc]=photos[pic];
 modal('gallery','网络热议　'+pad(pic+1)+' / 06',
 `<div class="photo"><img alt="${label}" src="story${pic}.webp"></div><div class="phototext"><h3>${label}</h3><p>${desc}</p><small>社交平台演示节选，仅讨论展示内容，不据此推断准确率或成功率。</small></div>`,
 '<button class="round" data-shift="-1" aria-label="上一张">'+$('prev').innerHTML+'</button><button class="round" data-shift="1" aria-label="下一张">'+$('next').innerHTML+'</button>');
}
const sources=`<h3>发布与演示</h3><p><a href="https://openai.com/index/introducing-gpt-6-3-astra/" target="_blank" rel="noopener">OpenAI · GPT-6.3 Astra</a>　<a href="https://www.bjnews.com.cn/detail/1797068786129375.html" target="_blank" rel="noopener">新京报 · 北京时间 12 月 12 日</a></p><p>首页以官方演示为例，Astra 结合一段合成网球视频里的击球声与球的运动，估算三维轨迹。网络热议中的六张画面摘自课堂收集的公开讨论，标题与观点来自发帖者。</p><p><a href="https://openai.com/index/meet-skydive/" target="_blank" rel="noopener">OpenAI · Meet Skydive</a>　<a href="https://x.com/joshgruenstein/status/2132690652102037679" target="_blank" rel="noopener">Josh Gruenstein · 机械臂演示</a></p><h3>文章</h3><p>小红书「不磨叽」分享的《当我问 GPT 6.3 Astra，人应该怎样度过一生》。作者注明内容由 AI 生成。投影页节选自这篇问答，全文依据原帖截图整理。</p>`;
function show(kind){
 if(kind==='grid')modal(kind,'页面总览','<div class="grid">'+titles.map((s,i)=>`<button data-to="${i}" class="${at===i?'here':''}"><b>${pad(i+1)}</b>${s}</button>`).join('')+'</div><div class="help">方向键或空格翻页　·　F 全屏　·　G 总览　·　Esc 关闭</div>','<button class="extra" data-open="sources">资料来源</button>');
 if(kind==='read'){
 let lastType='';modal(kind,'阅读全文','<article>'+article.map((s,i)=>{
  if(i===1)return '<address>小红书 · 不磨叽　/　AI 问答原文</address>';
  let t=i===0?'h1':/^[一二三]、/.test(s)?'h2':/^[1-5]\./.test(s)?'h3':'p';
  return '<'+t+' id="para'+i+'" class="'+(s.startsWith('*')?'line ':'')+([6,15,42,59,87,105].includes(i)?'lift':'')+'">'+s.replace(/^\* /,'• ')+'</'+t+'>';
 }).join('')+'</article>', '<button class="extra" data-jump="0">回到开头</button><button class="extra" data-jump="1">本页原文</button>');
 if(at>6)jumpText(1)
 }
 if(kind==='building')modal('details','建筑设计 · 从照片到模型','<img src="story9.webp" alt="建筑参考照片与 Rhino 三维建模对照"><p>左侧是参考图，右侧是 Rhino 建模预览。这个案例来自更早的 GPT-6 Astra 演示，展示了建筑体块、阳台和绿化如何从照片进入模型。</p><small>画面引自哔哩哔哩《GPT-6 Astra自动建模，看完倒吸一口凉气》，2026 年 9 月 7 日。</small>');
 if(kind==='robot')modal('details','灵巧操作 · 三个不同的例子',`<h3>视频与指令</h3><p>12 月 14 日，OpenAI 发布了能操作电脑的 Skydive。随后，Josh Gruenstein 团队把机器人控制界面交给它。演示者提到的 5 Hz 指模型生成电脑操作指令的频率，不能据此得出关节控制频率或触觉采样率。</p>
 <h3>“把钉子立起来”</h3><p>投影片的画面引自哔哩哔哩的 Skydive + General S0 演示。另有社区视频展示了在仿真环境里抓取、搬运方块。看到这条消息时，群里有人只回了三个字——“这么快”。</p>
 <h3>通用模型和专用策略，怎么比？</h3><p>这里选了三类方法。ACT 通过模仿示范来学习动作。GR00T N1.5 和 π₀.₅ 是视觉语言动作模型（VLA）。DexPear 是使用 GPT-6.3 Astra 的智能体，表中标为零示范。这组数字与左侧的 Skydive 演示来自不同实验。</p><p>课堂材料《DexJoCo 与 DexJoCo-X 完整基准成功率对比大表》表 1A 给出 DexJoCo rand-full 的 11 项仿真任务成绩。ACT、GR00T N1.5、π₀.₅ 每项用 100 条示范，评测各 1,650 回合。DexPear 每项仅测 3 次，共 24 次成功、9 次失败。一次成败就能改变约 3 个百分点。评测量、训练方式和可用信息不同，图中数字不足以证明通用模型已经超过专用模型。</p><p><a href="https://dagroup-pku.github.io/PyRUA-Lean/docs/papers/pyrua-dex/" target="_blank" rel="noopener">查看 ACT 和两种 VLA 的公开基线</a></p>${sources}`);
 if(kind==='sources')modal('details','资料来源',sources+'<p><button data-open="robot" class="textlink">查看灵巧操作与评测口径</button></p>');
}
function jumpText(h){content.scrollTop=0;if(h){let target=$('para'+(readAt[at-6]||2));content.scrollTop=target.getBoundingClientRect().top-content.getBoundingClientRect().top-26}}
function shift(d){if(panel.open){if(mode==='gallery')toPhoto(pic+d)}else go(at+d)}
function fullscreen(){try{if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>show('grid'));else show('grid')}catch(e){show('grid')}}
$('full').onclick=fullscreen;$('overview').onclick=()=>show('grid');
$('prev').onclick=()=>shift(-1);$('next').onclick=()=>shift(1);
$('close').onclick=()=>panel.close();panel.onclose=()=>{mode='';if(oldFocus?.isConnected)oldFocus.focus({preventScroll:true})};
document.addEventListener('click',ev=>{
 let t=ev.target.closest('button');
 if(ev.target===panel){let r=panel.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY>r.bottom||ev.clientY<r.top)panel.close()}
 if(!t)return;let d=t.dataset;
 if('photo' in d)toPhoto(+d.photo);
 if(d.open)show(d.open);
 if('to' in d){panel.close();go(+d.to)}
 if(d.shift)shift(+d.shift);if('jump' in d)jumpText(+d.jump);
});
addEventListener('hashchange',()=>{if(panel.open)panel.close();go(fromHash())});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 let k=e.key;
 if(k==='Escape')return;
 if(panel.open){if(mode==='gallery'&&['ArrowRight','ArrowLeft'].includes(k)){e.preventDefault();shift(k==='ArrowLeft'?-1:1)}else if(k.toLowerCase()==='g'&&mode==='grid')panel.close();return}
 if(k==='Enter'&&document.activeElement.tagName==='BUTTON')return;
 if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(k)){e.preventDefault();shift(e.shiftKey?-1:1)}
 else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();shift(-1)}
 else if(k==='Home'||k==='End'){e.preventDefault();go(k==='Home'?0:total-1)}
 else if(k.toLowerCase()==='f')fullscreen();
 else if(k.toLowerCase()==='g')show('grid');
});
document.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{let x=e.changedTouches[0].clientX-startX,y=e.changedTouches[0].clientY-startY;if(Math.abs(x)>Math.max(44,Math.abs(y)*1.6))shift(x<0?1:-1)},{passive:true});
let lastWheel=0;
document.addEventListener('wheel',e=>{if(panel.open||e.ctrlKey)return;let d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)>25&&Date.now()-lastWheel>800){shift(Math.sign(d));lastWheel=Date.now()}},{passive:true});
go(fromHash());

