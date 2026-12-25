'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const all = selector => document.querySelectorAll(selector);
  const number = new Intl.NumberFormat('ru-RU');
  // Меняем ограничение размера только при переходе в другой разряд.
  function writeNumber(id,value) {
    const node=$(id);
    const label=number.format(value).replaceAll('\u00a0','\u202f');
    if (node.textContent===label) return;
    if (node.textContent.length!==label.length) {
      node.style.setProperty('--digits',String(value).length);
    }
    node.textContent=label;
  }
  const file = name => 'assets/' + name + '.webp';
  const images = {};
  for (const name of [...FRUITS.flatMap(f=>[f.key,'smile-'+f.key]),'juice','star','leaf','drop','bubble','flower','hand','wave']) {
    const img = new Image();
    img.src = file(name);
    images[name] = img;
  }
  const cover=$('cover'), round=$('round'), canvas=$('field'), popup=$('popup');
  const labels={records:'Мои рекорды',help:'Как играть',settings:'Настройки',break:'Пауза',confirm:'Заново?',over:'Итоги'};
  const pages=all('[data-page]');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const prefs={sound:true,music:false,motion:true,guide:true};
  const stats={high:0,combo:0,total:0,melons:0};
  const sound=new IslandSound(prefs);
  const lagoon=new Lagoon($('water'),$('island'));
  const world=new Orchard(onMerge,v=>sound.hit(v));
  const view=new FruitView(canvas,images);
  const saveKey='fruit-island-v1';
  // Короткое демо живёт только в этой вкладке и не трогает обычную партию.
  const demo=new URLSearchParams(location.search).has('playable');
  const demoTurns=5;
  let turnsLeft=demoTurns, settleTime=0;
  const stack=[];
  let taught=false, tutorial=-1, washTime=-1;
  function dismissTutorial() {
    if (tutorial<0) return;
    tutorial=-1;
    taught=true;
    scheduleSave();
  }
  const gauge=document.querySelector('.gauge');
  let active=false, saved=false, quiet=false, dirty=false, idleToken=0;
  let previousFocus=null, pointer=null, direction=0, holding=0, lastScore=-1, lastStar=-1;
  let lastAim=-1, lastReady=null, limitAt=0;
  let scoreFrom=0,scoreStart=0,shown=0,recordAtStart=0,lastNext=-1;
  let lastTime=0,accumulator=0,frameId=0,transitioning=false;
  const playable=()=>active && !popup.open && !transitioning && !world.ended && !document.hidden;

  function warn(text,error) {
    if (error) console.warn(text,error);
    else console.warn(text);
    $('notice').textContent=text;
    $('notice').hidden=false;
    $('spoken').textContent=text;
  }

  function restore() {
    if (demo) return;
    try {
      const raw=localStorage.getItem(saveKey);
      if (!raw) return;
      const data=JSON.parse(raw);
      taught=data?.taught===true;
      for (const key of Object.keys(prefs)) if (typeof data?.prefs?.[key]==='boolean') prefs[key]=data.prefs[key];
      for (const key of Object.keys(stats)) {
        const value=data?.stats?.[key];
        if (Number.isSafeInteger(value) && value>=0) stats[key]=value;
      }
      if (data?.round) {
        saved=world.restore(data.round);
        if (!saved) warn('Повреждённую партию восстановить не удалось. Можно начать новую игру.');
        recordAtStart=Number.isSafeInteger(data.recordAtStart)?data.recordAtStart:stats.high;
      }
    } catch (error) {
      warn('Нет доступа к сохранению. Играть можно до закрытия страницы.',error);
    }
  }

  function save() {
    if (demo) return;
    idleToken=0;
    if (!dirty) return;
    dirty=false;
    try {
      localStorage.setItem(saveKey,JSON.stringify({prefs,stats,taught,recordAtStart,round:saved?world.snapshot():null}));
    } catch (error) {
      warn('Не удалось записать партию. Прогресс доступен до закрытия страницы.',error);
    }
  }

  function scheduleSave() {
    if (demo) return;
    dirty=true;
    if (!idleToken) idleToken=window.requestIdleCallback?requestIdleCallback(save,{timeout:1200}):setTimeout(save,220);
  }

  function settings() {
    quiet=!prefs.motion || reduced.matches;
    document.documentElement.classList.toggle('quiet',quiet);
    $('reducedNote').hidden=!reduced.matches;
    for (const button of all('[data-pref]')) {
      const key=button.dataset.pref;
      button.disabled=key==='motion' && reduced.matches;
      button.setAttribute('aria-checked',key==='motion'?!quiet:prefs[key]);
    }
    for (const button of all('.sound')) {
      button.setAttribute('aria-pressed',prefs.sound);
      button.querySelector('use').setAttribute('href',prefs.sound?'#volume':'#mute');
    }
    sound.update();
    if (quiet) view.clear();
  }

  function toggle(key) {
    prefs[key]=!prefs[key];
    if (key==='music' && prefs.music) prefs.sound=true;
    settings();
    sound.unlock();
    sound.tap();
    scheduleSave();
  }

  function showNext() {
    if (lastNext===world.next) return;
    lastNext=world.next;
    $('next').src=images[FRUITS[lastNext].key].src;
    $('next').alt=FRUITS[lastNext].name;
    if (!quiet) $('next').animate([{scale:'.78',opacity:.25},{scale:'1',opacity:1}],{duration:270,easing:'ease-out'});
  }

  function updateScore(now) {
    const f=quiet?1:clamp((now-scoreStart)/465,0,1);
    shown=Math.round(scoreFrom+(world.score-scoreFrom)*(1-(1-f)**3));
    if (shown===lastScore) return;
    lastScore=shown;
    const best=Math.max(recordAtStart,shown);
    writeNumber('score',shown);
    if (!demo) writeNumber('best',best);
    gauge.parentNode.classList.toggle('long-number',best>=1000000);
    const n=Math.floor(shown/STAR_STEP);
    if (n!==lastStar) {
      writeNumber('stars',n);
      lastStar=n;
    }
    const progress=shown%STAR_STEP;
    $('fill').style.transform='scaleX('+progress/STAR_STEP+')';
    gauge.setAttribute('aria-valuenow',progress);
  }

  function onMerge(x,y,level,reward,chain,star) {
    stats.high=Math.max(stats.high,world.score);
    stats.combo=Math.max(stats.combo,chain);
    stats.total++;
    if (level===LAST) stats.melons++;
    const name=level>LAST?'Арбузный взрыв':FRUITS[level].name;
    $('spoken').textContent=name+'. Очки '+world.score+(star?'. Новая звезда!':'');
    scoreFrom=shown;scoreStart=performance.now();
    view.burst(x,y,level,reward,chain,star,quiet);
    sound.merge(level,chain,star || level>=LAST);
    if (!quiet) {
      $('score').animate([{scale:'1'},{scale:'1.11',color:'#ef7800'},{scale:'1'}],{duration:315});
      if (star) $('badge').animate([{rotate:'0deg'},{scale:'1.6',rotate:'220deg'},{scale:'1',rotate:'360deg'}],{duration:550});
    }
    scheduleSave();
  }

  function stopInputs() {
    if (pointer!==null && canvas.hasPointerCapture(pointer)) canvas.releasePointerCapture(pointer);
    pointer=null;direction=0;holding=0;
  }

  function showPage(name,focus) {
    $('modalHeading').textContent=labels[name];
    for (const section of pages) section.hidden=section.dataset.page!==name;
    $('back').hidden=name==='over';
    if (name==='records') {
      for (const [k,v] of Object.entries(stats)) writeNumber(k,v);
    }
    popup.scrollTop=0;
    (focus || $('modalHeading')).focus({preventScroll:true});
  }

  function open(name) {
    if (washTime>=0 || transitioning) return;
    if (!popup.open) {
      stopInputs();
      previousFocus=document.activeElement;
      popup.showModal();
    }
    stack.push({name,from:document.activeElement});
    showPage(name);
    if (active) scheduleSave();
  }

  function closeAll() {
    stack.length=0;
    popup.close();
    if (previousFocus?.isConnected && previousFocus!==document.body) previousFocus.focus({preventScroll:true});
    else (active?canvas:$('start')).focus({preventScroll:true});
    lastTime=0;
  }

  function back() {
    if (!popup.open) return;
    if (stack.at(-1)?.name==='over') {home();return;}
    const current=stack.pop();
    if (stack.length) showPage(stack.at(-1).name,current.from);
    else closeAll();
  }

  function finish() {
    washTime=-1;
    round.inert=false;
    sound.finish();
    $('summary').textContent=demo?'Пять бросков сделано!':world.score>recordAtStart?'Новый рекорд!':world.melons?'Арбуз собран!':'Фрукты достигли линии';
    $('prize').src=images[FRUITS[world.bestFruit].key].src;
    writeNumber('finalScore',world.score);
    writeNumber('pairs',world.merges);
    writeNumber('earned',Math.floor(world.score/STAR_STEP));
    open('over');
  }

  function setCoverButton() {
    $('start').classList.toggle('resume',saved);
    $('start').querySelector('span').textContent=saved?'Продолжить':'Играть';
  }

  async function switchScene(enter,fresh) {
    if (transitioning) return;
    transitioning=true;
    stopInputs();
    const old=active?round:cover;
    const screen=enter?round:cover;
    if (!quiet && !popup.open) {
      await old.animate([{opacity:1},{opacity:0}],{duration:155,easing:'ease-in'}).finished;
    }
    if (popup.open) closeAll();
    active=enter;
    old.hidden=true;
    screen.hidden=false;
    document.body.classList.toggle('playing',active);
    if (enter) {
      if (fresh) {
        world.reset();
        if (demo) {
          turnsLeft=demoTurns;
          settleTime=0;
          writeNumber('best',turnsLeft);
        }
        recordAtStart=stats.high;
      }
      saved=true;
      tutorial=(!taught && !quiet && world.merges===0)?0:-1;
      washTime=-1;
      view.clear();
      shown=scoreFrom=world.score;lastScore=-1;scoreStart=0;
      lastNext=-1;showNext();
      updateScore(performance.now());
      view.resize();
      view.draw(world,0,0,quiet,prefs.guide);
      canvas.focus({preventScroll:true});
      $('spoken').textContent='Бросай одинаковые фрукты друг на друга. Цель — арбуз.';
    } else {
      setCoverButton();
      $('start').focus({preventScroll:true});
    }
    window.scrollTo(0,0);
    if (!quiet) {
      screen.classList.remove('enter');
      requestAnimationFrame(()=>screen.classList.add('enter'));
    }
    lastTime=0;accumulator=0;limitAt=0;lastReady=null;
    transitioning=false;
    scheduleSave();
  }
  function home(){
    if (demo) { location.assign(location.pathname); return; }
    switchScene(false,false);
  }

  function drop() {
    if (!playable() || (demo && !turnsLeft)) return;
    dismissTutorial();
    if (!world.drop()) return;
    if (demo) writeNumber('best',--turnsLeft);
    showNext();
    sound.drop();
    scheduleSave();
  }

  function aim(event) {
    dismissTutorial();
    const rect=canvas.getBoundingClientRect();
    world.setAim((event.clientX-rect.left)*FIELD.width/rect.width);
  }
  function move(dir) {
    if (!playable()) return;
    dismissTutorial();
    world.setAim(world.aim+dir*15);
    direction=dir;
    holding=0;
  }

  // Быстрый одиночный свайп не должен превращаться в инерционную прокрутку.
  // Два касания оставляем браузеру для масштабирования.
  canvas.addEventListener('touchmove',e=>{
    if (pointer!==null && e.touches.length===1 && e.cancelable) e.preventDefault();
  },{passive:false});
  canvas.addEventListener('pointerdown',e=>{
    if (!playable() || !e.isPrimary || e.button!==0) return;
    pointer=e.pointerId;
    canvas.setPointerCapture(pointer);
    aim(e);
  });
  canvas.addEventListener('pointermove',e=>{
    if (playable() && (pointer===e.pointerId || (pointer===null && e.pointerType==='mouse'))) aim(e);
  });
  canvas.addEventListener('pointerup',e=>{
    if (e.pointerId!==pointer) return;
    aim(e);stopInputs();drop();
  });
  canvas.addEventListener('pointercancel',stopInputs);
  canvas.addEventListener('lostpointercapture',e=>{if(pointer===e.pointerId) pointer=null;});
  for (const dir of [-1,1]) {
    const button=$(dir===1?'right':'left');
    button.addEventListener('pointerdown',e=>{
      if (!e.isPrimary || e.button!==0) return;
      button.setPointerCapture(e.pointerId);
      move(dir);
    });
    button.addEventListener('lostpointercapture',()=>{direction=0;});
    button.addEventListener('click',e=>{if(!e.detail){move(dir);direction=0;}});
  }
  $('drop').addEventListener('click',drop);
  window.addEventListener('keydown',e=>{
    if (e.ctrlKey || e.metaKey || e.altKey || popup.open) return;
    sound.unlock();
    if (!active && e.code==='Enter' && e.target===document.body) {$('start').click();return;}
    if (!playable()) return;
    if (e.code==='Escape' || e.code==='KeyP') {
      e.preventDefault();open('break');return;
    }
    if (e.code==='ArrowLeft' || e.code==='ArrowRight') {
      e.preventDefault();
      if (!e.repeat) move(e.code==='ArrowLeft'?-1:1);
    } else if ((e.code==='Space'||e.code==='Enter') && e.target.tagName!=='BUTTON') {
      e.preventDefault();
      if (!e.repeat) drop();
    }
  });
  window.addEventListener('keyup',e=>{if(e.code==='ArrowLeft'||e.code==='ArrowRight') direction=0;});
  window.addEventListener('blur',stopInputs);
  window.addEventListener('resize',()=>{stopInputs();view.resize();});
  new ResizeObserver(()=>view.resize()).observe(canvas);

  document.addEventListener('pointerdown',()=>sound.unlock(),{passive:true});
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if (!button || transitioning) return;
    sound.unlock();
    if (button.classList.contains('sound')) {toggle('sound');return;}
    if (button.dataset.pref) {toggle(button.dataset.pref);return;}
    if (button.id!=='drop') sound.tap();
    if (button.id==='start') switchScene(true,!saved);
    else if (button.dataset.open) open(button.dataset.open);
    else if (button.hasAttribute('data-back') || button.id==='back') back();
    else if (button.classList.contains('home')) home();
    else if (button.classList.contains('restart')) switchScene(true,true);
  });
  popup.addEventListener('cancel',e=>{e.preventDefault();back();});
  popup.addEventListener('click',e=>{if (e.target===popup && stack.at(-1)?.name!=='over') back();});
  reduced.addEventListener('change',settings);
  document.addEventListener('visibilitychange',()=>{
    sound.update();
    if (document.hidden) {
      if (active && !popup.open && !world.ended) open('break');
      cancelAnimationFrame(frameId);
      dirty=true;save();
    } else {
      lastTime=0;
      cancelAnimationFrame(frameId);
      frameId=requestAnimationFrame(frame);
    }
  });
  window.addEventListener('pagehide',()=>{dirty=true;save();});

  function frame(now) {
    frameId=requestAnimationFrame(frame);
    // На быстрых дисплеях не дублируем холст между фиксированными шагами физики.
    const input=direction!==0 || pointer!==null || world.aim!==lastAim;
    const moving=washTime>=0 || (playable() && (!world.sleeping || tutorial>=0 || input || world.danger>0 || world.cooldown>0));
    const interval=moving?1000*STEP:1000/30;
    if (!input && now<limitAt-.5 && limitAt-now<=interval+.1) return;
    limitAt=now+interval-Math.min(Math.max(0,now-limitAt),interval*.48);
    lastAim=world.aim;
    const dt=lastTime?clamp((now-lastTime)/1000,0,.1):0;
    lastTime=now;
    lagoon.draw(now,quiet);
    if (washTime>=0) {
      washTime+=dt;
      if (!quiet) view.wash(world,washTime);
      if (quiet || washTime>=1.53) finish();
      return;
    }
    if (!popup.open) sound.tickMusic();
    if (!playable()) return;
    if (direction) {
      holding+=dt;
      if (holding>.15) world.setAim(world.aim+direction*dt*330);
    }
    accumulator+=dt;
    const asleep=world.sleeping;
    while (accumulator>=STEP) {world.step();accumulator-=STEP;}
    if (world.sleeping && !asleep) scheduleSave();
    if (tutorial>=0) {
      tutorial+=dt;
      if (quiet || tutorial>=3.32) dismissTutorial();
    }
    view.draw(world,now*.001,dt,quiet,prefs.guide,tutorial);
    updateScore(now);
    const ready=world.ready && (!demo || turnsLeft>0);
    if(ready!==lastReady) {
      $('drop').classList.toggle('held',!ready);
      lastReady=ready;
    }
    if (demo && turnsLeft===0) {
      // Дать последнему броску упасть и завершить цепочку слияний.
      settleTime+=dt;
      if (settleTime>=1.15 && (!world.chainTime || settleTime>=3.5)) {
        stopInputs();
        world.ended=true;
        finish();
      }
      return;
    }
    if (world.ended) {
      stopInputs();
      saved=false;
      scheduleSave();
      if (quiet) finish();
      else {
        washTime=0;
        round.inert=true;
        sound.surf();
      }
    }
  }

  restore();
  settings();setCoverButton();
  for (const list of all('.order')) {
    for (const f of FRUITS) {
      const icon=images[f.key].cloneNode();
      icon.alt=f.name;
      list.append(icon);
    }
  }
  for (let i=0;i<14;i++) {
    const bubble=images.bubble.cloneNode();
    bubble.alt='';
    bubble.style.cssText='left:'+((i*37+3)%97)+'%;top:101%;width:clamp(14px,'+(1.6+i%4*.95)+'vmin,60px);--time:'+(9+i%5*2)+'s;--when:-'+(i*4.76)+'s';
    $('bubbles').append(bubble);
  }
  Promise.all(Object.values(images).map(img=>img.decode())).catch(e=>warn('Изображения загрузились не полностью. Откройте игру заново.',e));
  if (demo) {
    document.title='Fruit Merge · 5 бросков';
    document.querySelector('.best span').textContent='Ходы';
    for (const button of all('.home')) button.textContent='Вся игра';
    const again=document.querySelector('[data-page=over] .restart');
    const full=document.querySelector('[data-page=over] .home');
    again.classList.remove('primary');
    full.classList.add('primary');
    full.setAttribute('aria-label','Открыть полную игру');
    again.textContent='Повторить';
    document.querySelector('[data-page=confirm] p').textContent='Начать пять бросков сначала?';
    document.querySelector('[data-page=help] b').textContent='Пять бросков!';
    switchScene(true,true);
  } else cover.classList.add('enter');
  if (!document.hidden) frameId=requestAnimationFrame(frame);
})();
