/* One set of project cards, filters and media for both visual themes. */
function createCatalog({ translate:t, icon, arrow, attachTilt }) {
  const byId = id => document.getElementById(id);
  const grid = byId("projects-grid");
  if (!grid) return null;
  const search = byId("search");
  const home = !search;
  const bar = byId("filters");
  const more = byId("more");
  const results = byId("results");
  const hint = byId("context");
  // The two lists have the same opening sequence. Cover 73 belongs to project 31.
  const featured = new Set([
    18,31,75,68,74, "ocean-merge",71,70,69, 72,"rhythm-pulse",13,"garden-life",
    20,38,40,48, 19,1,6,"space-factory", 2,7
  ]);
  const priority = new Set([
    ...featured, 66, "color-sort","sky-bounce","potion-lab","block-master",
    53,22,34,35, 8,4,3,5, 0,50,43,67, "bubble-shooter","basket-perfect","crystal-match","prism-puzzle",
    15,14,16,64, 46,49,47,12, "cafe-rush","gravity-flip","tile-triple","goal-strike",
    23,37,32,28, 36,33,39,25, "magic-merge","tower-stack","parking-puzzle","orbit-jump",
    51,57,55,59, 41,42,44,62, 27,21,30,26, 24,29,"slice",17
  ]);
  const builder = new Set([74,31,68, ...MOBILE_CONCEPTS.map(p => p.id), 69,70,71,72]);
  // One gesture or a short turn is visible in each still. Only p.play enables a launch.
  const mobilePreviews = [
    31,"potion-lab","ocean-merge","rhythm-pulse", 38,40,"color-sort","sky-bounce",
    66,53,"block-master","bubble-shooter", 22,34,"basket-perfect","goal-strike",
    28,32,"crystal-match","gravity-flip", 27,26,"tile-triple","tower-stack",
    33,39,"parking-puzzle","orbit-jump", 23,30,"ball-drop","physics-draw",
    35,21,29,24, "color-switch","memory-flash"
  ];
  const lookup = new Map(PROJECTS.map(p => [p.id, p]));
  const projectsById = ids => Array.from(ids, id => lookup.get(id));
  const sorted = [...projectsById(priority), ...PROJECTS.filter(p => !priority.has(p.id))];
  const playables = [...sorted.filter(p => p.play), ...projectsById(mobilePreviews)];
  const playableIds = new Set(playables.map(p => p.id));
  const categories = new Map(CATEGORIES.map(c => [c.id, c]));
  const visible = ["all", "featured", "playables", "builder", "unity", "game", "mobile"];
  const additional = CATEGORIES.filter(c => !visible.includes(c.id));
  const pageSize = 12;
  const category = id => t(categories.get(id));
  const iconPlay = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3.5a1 1 0 0 1 1.5-.9l14 8.5a1 1 0 0 1 0 1.8l-14 8.5a1 1 0 0 1-1.5-.9z"/></svg>';
  const hints = {
    builder:{
      ru:"В Fruit Merge я использовал ИИ для графики и кода, затем настроил физику, управление и анимации. Рядом с игрой — визуальные концепты других механик.",
      en:"I used AI for the art and code in Fruit Merge, then tuned its physics, controls and animation. The other entries are visual concepts for different mechanics."
    }
  };
  let filter, limit, dialog, detail;
  function normalize(str) { return str.toLowerCase().replaceAll("ё","е").replace(/[-—·_/]/g," "); }
  function matches(p) {
    if (filter === "unity") return p.tags.includes("Unity") || p.tags.some(tag => ["VR","MR","AR"].includes(tag));
    if (filter === "featured") return featured.has(p.id);
    if (filter === "ai") return p.cat === "ai" || p.tags.includes("AI");
    if (filter === "web") return p.cat === "web" || p.tags.includes("Web") || p.tags.includes("Backend");
    return filter === "all" || filter === p.cat;
  }
  function filtered() {
    const items = filter === "playables" ? playables :
      filter === "builder" ? projectsById(builder) : sorted.filter(matches);
    const query = normalize(search?.value.trim() || "");
    if (!query) return items;
    const terms = query.split(/\s+/);
    return items.filter(p => {
      const cat = categories.get(p.cat);
      const haystack = normalize([p.title.ru,p.title.en,p.desc.ru,p.desc.en,cat.ru,cat.en,...p.tags,
        p.play ? "html5" : "", playableIds.has(p.id) ? "плейблы playables" : "",
        featured.has(p.id) ? "избранное featured" : "", builder.has(p.id) ? "ai game builder" : ""].join(" "));
      return terms.every(word => haystack.includes(word));
    });
  }
  function writeURL() {
    const url = new URL(location.href);
    if (filter === visible[0]) url.searchParams.delete("cat");
    else url.searchParams.set("cat", filter);
    if (search?.value.trim()) url.searchParams.set("q",search.value.trim());
    else url.searchParams.delete("q");
    if (url.href !== location.href) history.replaceState(null, "", url);
    window.dispatchEvent(new Event("catalogchange"));
  }
  function select(id) {
    filter = id;
    limit = pageSize;
    writeURL();
    syncFilters();
    render();
  }
  function syncFilters() {
    for (const b of bar.querySelectorAll("button[data-cat]")) {
      b.setAttribute("aria-pressed", String(b.dataset.cat === filter));
      b.classList.toggle("active", b.dataset.cat === filter);
    }
    const extra = !visible.includes(filter);
    const toggle = byId("expand-categories");
    toggle.querySelector("span").textContent = extra ? category(filter) : t({ru:"Ещё",en:"More"});
    toggle.classList.toggle("active", extra);
    toggle.setAttribute("aria-expanded","false");
    byId("other-categories").hidden = true;
  }
  function buildFilters() {
    const star = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M11 3a1.1 1.1 0 0 1 2 0l2.5 5.2 5.8.8a1.1 1.1 0 0 1 .6 1.9l-4.2 4.1 1 5.7a1.1 1.1 0 0 1-1.6 1.1L12 19l-5.1 2.8a1.1 1.1 0 0 1-1.6-1.1l1-5.7-4.2-4.1A1.1 1.1 0 0 1 2.7 9l5.8-.8Z"/></svg>';
    const button = id => `<button type="button" class="filter-btn" data-cat="${id}">${id==="featured" ? star : ""}${category(id)}</button>`;
    bar.innerHTML = visible.map(button).join("") + `
      <button type="button" class="filter-btn" id="expand-categories" aria-controls="other-categories" aria-expanded="false">
        <span></span><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m3 7 7 7 7-7"/></svg>
      </button>
      <div id="other-categories" hidden>${additional.map(c => button(c.id)).join("")}</div>`;
    if (search) {
      search.placeholder = t({ru:"Название или технология", en:"Name or technology"});
      search.ariaLabel = t({ru:"Поиск по проектам", en:"Search projects"});
    }
    syncFilters();
  }
  function preview(p) {
    if (p.thumbnail) return p.thumbnail;
    const n = p.id === 31 ? 73 : p.id;
    return (n>=68 || (n>0 && n<=8) || [13,18,48].includes(n)) ? p.img[0].replace(".webp","-small.webp") : p.img[0];
  }
  function mobileConcept(p) {
    return (p.id >= 21 && p.id <= 40) || (p.tags.includes("Mobile") && p.tags.includes("Concept"));
  }
  function typeLabel(p) {
    if (p.demo) return t({ru:"HTML5 · Плейбл",en:"HTML5 · Playable"});
    if (p.play) return t({ru:"HTML5 · Аркада",en:"HTML5 · Arcade"});
    if (p.tags.includes("Concept") || mobileConcept(p) || (p.id >= 54 && p.id <= 59)) {
      return t({ru:"Концепт",en:"Concept"})+" · "+p.tags.find(tag => tag !== "Concept");
    }
    return category(p.cat);
  }
  function card(p, i) {
    const el = document.createElement("article");
    el.className = "project-card";
    el.style.setProperty("--delay", (i%4)*45+"ms");
    const title = t(p.title);
    const quick = p.demo || p.play;
    const mediaIcon = p.yt || p.drive || p.video ? iconPlay : arrow;
    const inPlayables = filter === "playables";
    const launch = quick && inPlayables;
    const screen = inPlayables && !quick && !featured.has(p.id) && p.img.length > 1;
    const src = screen ? p.img.at(-1) : preview(p);
    const media = `<span class="project-media${screen ? " phone-shot" : ""}">
      <img alt="" width="580" height="580" src="${src}" decoding="async" loading="${i < 4 ? "eager" : "lazy"}">
    </span>`;
    const name = `<span class="card-name">${title}${mediaIcon}</span>`;
    const action = quick ? `<a class="try-game" href="${quick}">${iconPlay}${p.demo ? t({ru:"Пять бросков",en:"Five drops"}) : t({ru:"Играть",en:"Play"})}</a>` : "";
    const caption = inPlayables && !quick
      ? (mobileConcept(p) ? t({ru:"Концепт",en:"Concept"}) : t({ru:"Кадр из игры",en:"Game screenshot"}))
      : typeLabel(p);
    el.innerHTML = `
      <button type="button" class="open-project" data-project="${p.id}" aria-label="${title}">
        ${media}${launch ? "" : name}
      </button>
      ${launch ? `<div class="launch-copy"><button type="button" class="view-demo">${name}</button>${action}</div>` :
        `${action}<div class="${inPlayables ? "" : "classic-only "}card-kind">${caption}</div>`}`;
    if (screen) {
      const photo = el.querySelector("img");
      const tint = () => el.style.setProperty("--shot", `url("${photo.src}")`);
      if (photo.complete) tint();
      else photo.addEventListener("load", tint, { once:true });
    }
    const view = () => open(p, false, screen ? src : p.img[0]);
    for (const button of el.querySelectorAll("button")) button.addEventListener("click", view);
    attachTilt(el, 3.8);
    return el;
  }
  function groupHeading(labels) {
    const heading = document.createElement(home ? "h3" : "h2");
    heading.className = "shelf-title";
    heading.textContent = t(labels);
    return heading;
  }
  function renderPlayableGroups(games, hasPreviews) {
    if (games.length) {
      const row = document.createElement("div");
      row.className = "play-now";
      row.append(...games.map(card));
      grid.append(groupHeading({ru:"Играть в браузере",en:"Play in your browser"}), row);
    }
    if (hasPreviews) grid.append(groupHeading({ru:"Мобильные игры и концепты",en:"Mobile games and concepts"}));
  }
  function render(append=false) {
    const items = filtered();
    const grouped = filter === "playables";
    const cards = grouped ? items.filter(p => !p.play) : items;
    if (!append) {
      grid.replaceChildren();
      if (grouped) renderPlayableGroups(items.filter(p => p.play), cards.length > 0);
    }
    const start = append ? limit - pageSize : 0;
    const end = filter === "featured" ? cards.length : Math.min(limit,cards.length);
    const added = [];
    for (let i=start;i<end;i++) added.push(card(cards[i],i));
    grid.append(...added);
    hint.textContent = t(hints[filter]);
    hint.hidden = !hint.textContent;
    results.classList.toggle("visually-hidden", !search && !!items.length);
    results.textContent = items.length ?
      t({ru:"Найдено работ",en:"Results"})+" · "+items.length :
      t({ru:"По этому запросу работ нет.", en:"No projects match your search."});
    if (!items.length) {
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "btn btn-ghost";
      reset.textContent = t({ru:"Показать все",en:"Show all"});
      reset.onclick = () => { if(search) search.value=""; select("all"); search?.focus(); };
      grid.append(reset);
    }
    more.hidden = end >= cards.length;
    more.textContent = t({ru:"Показать ещё",en:"Show more"})+" · "+(cards.length-end);
    if (append) added[0]?.querySelector("button").focus({preventScroll:true});
  }
  function buildDialog() {
    dialog = document.createElement("dialog");
    dialog.className = "project-detail";
    dialog.setAttribute("aria-labelledby","project-title");
    dialog.innerHTML = `<div class="detail-body">
      <button type="button" class="close-detail"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5"/></svg></button>
      <div id="player"></div>
      <div class="detail-copy">
        <div class="project-cat"></div>
        <h2 id="project-title" tabindex="-1"></h2>
        <p></p>
        <div class="detail-actions"></div>
        <div class="filmstrip"></div>
        <div class="tags"></div>
      </div>
    </div>`;
    dialog.prepend(dialog.querySelector(".close-detail"));
    document.body.append(dialog);
    detail = dialog.querySelector(".detail-copy");
    dialog.querySelector(".close-detail").onclick = () => dialog.close();
    dialog.addEventListener("click",e=>{ if(e.target === dialog) dialog.close(); });
    dialog.addEventListener("close",()=> {
      if (dialog.open) return; // A quick reopen can precede the queued close event.
      byId("player").replaceChildren();
      document.documentElement.classList.remove("reading");
    });
  }
  function open(p, startVideo=false, image=p.img[0]) {
    if (!dialog) buildDialog();
    const title=t(p.title);
    const watch=t({ru:"Смотреть видео",en:"Watch video"});
    dialog.querySelector(".close-detail").ariaLabel = t({ru:"Закрыть",en:"Close"});
    detail.querySelector(".project-cat").textContent=typeLabel(p);
    byId("project-title").textContent=title;
    detail.querySelector("p").textContent=t(p.desc);
    detail.querySelector(".tags").innerHTML=p.tags.filter(s=>s!=="Concept").map(s=>`<span class="tag">${s}</span>`).join("");
    const media=byId("player");
    const strip=detail.querySelector(".filmstrip");
    const actions=detail.querySelector(".detail-actions");
    actions.replaceChildren();
    strip.replaceChildren();
    const addLink=(href,text,primary=false,external=false)=>{
      const link=document.createElement("a");
      link.className="btn "+(primary ? "btn-primary" : "btn-ghost");
      link.href=href;
      if(external){ link.target="_blank";link.rel="noopener"; }
      link.textContent=text;
      if(external) link.insertAdjacentHTML("beforeend",arrow);
      actions.append(link);
    };
    if(p.demo) addLink(p.demo,t({ru:"Пять бросков",en:"Five drops"}),true);
    if(p.play) addLink(p.play,t({ru:p.demo?"Полная игра":"Играть",en:p.demo?"Full game":"Play"}),!p.demo);
    if(p.repo) addLink(p.repo,"GitHub",false,true);
    if(p.store) addLink(p.store,"Google Play",true,true);
    if(p.drive) addLink("https://drive.google.com/file/d/"+p.drive+"/view","Google Drive",true,true);
    if(p.yt) addLink("https://youtu.be/"+p.yt,"YouTube",true,true);
    function show(src, video=false, autoplay=false) {
      media.replaceChildren();
      dialog.classList.toggle("watching",video);
      for(const b of strip.children) b.setAttribute("aria-pressed", String(b.dataset.src === src));
      if(!video){
        const img=new Image();
        img.src=src; img.alt=title; media.append(img);
      } else if(p.video){
        const el=document.createElement("video");
        el.controls=true;el.playsInline=true;el.preload="metadata";
        el.poster=p.videoPoster || PREVIEW+"gameplay.webp"; el.src=p.video;el.ariaLabel=title;
        media.append(el);
        if(autoplay) el.play().catch(()=>{el.controls=true;});
      } else {
        const iframe=document.createElement("iframe");
        iframe.title=title;
        iframe.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen=true;
        iframe.src=p.yt ? "https://www.youtube-nocookie.com/embed/"+p.yt+"?autoplay=1&playsinline=1&rel=0" : "https://drive.google.com/file/d/"+p.drive+"/preview";
        media.append(iframe);
      }
    }
    if(p.video||p.drive||p.yt){
      const play=document.createElement("button");
      play.dataset.src="video";
      play.className="watch";
      play.innerHTML=iconPlay+"<span>"+t({ru:"Видео",en:"Video"})+"</span>";
      play.ariaLabel=watch;
      play.onclick=()=>show("video",true,true);
      strip.append(play);
    }
    if(p.img.length>1 || strip.children.length) {
      p.img.forEach((src,i)=>{
        const thumb=document.createElement("button");
        thumb.type="button";thumb.dataset.src=src;
        thumb.ariaLabel=t({ru:"Изображение",en:"Image"})+" "+(i+1);
        thumb.innerHTML=`<img src="${src}" alt="">`;
        thumb.onclick=()=>show(src);
        strip.append(thumb);
      });
    }
    if(startVideo) show("video",true,true);
    else show(image);
    dialog.showModal();
    dialog.scrollTop=0;
    document.documentElement.classList.add("reading");
  }
  return {
    start() {
      const params = new URLSearchParams(location.search);
      const cat = params.get("cat");
      filter = categories.has(cat) ? cat : visible[0];
      limit = pageSize;
      if (search) {
        search.value = (params.get("q")||"").slice(0,120);
        search.addEventListener("input",()=>select(filter));
      }
      buildFilters();
      render();
      bar.addEventListener("click", e=>{
        const target = e.target.closest("button");
        if (!target) return;
        if (target.id==="expand-categories") {
          const extra=byId("other-categories");
          extra.hidden=!extra.hidden;
          target.setAttribute("aria-expanded",String(!extra.hidden));
        } else {
          const expanded=target.parentNode.id==="other-categories";
          select(target.dataset.cat);
          if(expanded) byId("expand-categories").focus({preventScroll:true});
        }
      });
      more.addEventListener("click",()=>{limit+=pageSize;render(true);});
      for(const b of document.querySelectorAll("[data-reel]")) b.addEventListener("click",()=>open(lookup.get(74),true));
      document.querySelector("[data-dubai]")?.addEventListener("click",()=>open(lookup.get(1)));
    },
    translate(){buildFilters();render();}
  };
}
