const activity = document.querySelector("#activity");
const status = document.querySelector("#status");
const tabs = [...document.querySelectorAll("[data-tab]")];
const compact = matchMedia("(max-width: 660px), (max-height: 500px)");
let bank = "common";
const bankNames = {common:"常見動物篇",taiwan:"臺灣本土動物篇",world:"世界動物進階篇"};
function bankAnimals() { return animals.filter(animal=>animal.banks.includes(bank)); }
function samplingPools() {
  const available = bankAnimals();
  return ["air","land","water"].map(environment=>available.filter(a=>a.environment===environment));
}
const featureList = Object.entries({...traits,four:"有四肢（不含翅膀或鰭肢）",...questionTraits}).map(([id, label]) => ({
  id, label, test: animal => animal.observations?.[id] ?? null
}));
const features = Object.fromEntries(featureList.map(feature => [feature.id, feature]));

let tab = "deck";
let drawCount = 9;
let batch = [];
let deckPage = 0;
let questionId = "wings";
let rootBranch;
let activeBranch;
let reviewBranch;
let selectedCard = "";
let sorted = false;
let vennGuess = null;
let vennChallenge = false;
const pair = ["butterfly", "spider"];

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function sample(count) {
  const pools = samplingPools();
  const extra = shuffle([0, 1, 2]).slice(0, count % 3);
  return shuffle(pools.flatMap((pool, index) => {
    const quantity = Math.floor(count / 3) + Number(extra.includes(index));
    if (index !== 1) return shuffle(pool).slice(0, quantity);
    const byClass = [...new Set(pool.map(a=>a.profile.lineage))].map(lineage=>pool.filter(a=>a.profile.lineage===lineage));
    const required = shuffle(byClass).map(group => shuffle(group)[0]).slice(0, quantity);
    return [...required, ...shuffle(pool.filter(animal => !required.includes(animal))).slice(0, quantity - required.length)];
  }));
}

function say(message = "") {
  status.textContent = message;
}

function resetRound() {
  rootBranch = newBranch(batch);
  activateBranch(batch.length ? rootBranch : null);
  reviewBranch = null;
  sorted = false;
  vennGuess = null;
  vennChallenge = false;
}

function button(action, label, { value = "", disabled = false, style = "", pressed } = {}) {
  return `<button type="button" data-action="${action}" data-value="${value}" class="${style}" ${disabled ? "disabled" : ""}
    ${pressed === undefined ? "" : `aria-pressed="${pressed}"`}>${label}</button>`;
}

function select(id, label, choices, selected) {
  return `<label for="${id}">${label}<select id="${id}">${choices.map(([value, text]) =>
    `<option value="${value}" ${String(value) === String(selected) ? "selected" : ""}>${text}</option>`).join("")}</select></label>`;
}

function picture(animal, draggable = false, hint = false) {
  return `<figure class="picture" ${draggable ? 'draggable="true"' : ""}>
    <img src="assets/${animal.id}.svg" width="240" height="160" alt="" draggable="false">
    <figcaption>${animal.name}${hint ? `<small class="observation-hint">${animal.clue}</small>` : ""}</figcaption>
  </figure>`;
}

function deck() {
  const counts = select("draw-count", "圖卡張數", [8,9,10,11,12].map(n => [n, n + " 張"]), drawCount);
  const controls = `<div class="bar"><h2>抽取動物圖卡</h2><div class="tools">${counts}
    ${button("draw", "隨機抽圖卡", {style: "primary"})}</div></div>`;
  if (!batch.length) return `<section class="screen opening">
    <div class="opening-copy"><h2>找出動物的特徵</h2>
      <p>抽出一隊動物，用線索分類，再找出牠們的共同特徵。</p>
      <div class="tools">${counts}${button("draw","隨機抽圖卡",{style:"primary"})}</div></div>
    <div class="opening-art" aria-hidden="true">
      <div class="moon"></div>
      <img class="hero-bird" src="assets/swallow.svg" alt="">
      <img class="hero-zebra" src="assets/zebra.svg" alt="">
      <img class="hero-turtle" src="assets/turtle.svg" alt="">
    </div></section>`;
  const pageSize = compact.matches ? 4 : 12;
  const pages = Math.ceil(batch.length / pageSize);
  deckPage = Math.min(deckPage, pages - 1);
  const groupCounts = samplingPools().map(pool => batch.filter(animal => pool.includes(animal)).length);
  return `<section class="screen">${controls}
    <div class="gallery">${batch.slice(deckPage * pageSize, (deckPage + 1) * pageSize).map(a=>picture(a,false,bank==="world")).join("")}</div>
    <div class="bar deck-footer"><p>鳥蟲／空中 ${groupCounts[0]} ・陸地 ${groupCounts[1]} ・水域 ${groupCounts[2]}</p>
      ${pages > 1 ? `<div class="tools">${button("deck-page","上一頁",{value:-1,disabled:deckPage===0})}
      <span>${deckPage+1} / ${pages}</span>${button("deck-page","下一頁",{value:1,disabled:deckPage===pages-1})}</div>` : ""}
      ${button("go","按我進行二分法",{value:"tree",style:"primary start-tree"})}</div></section>`;
}

const sideLabel = { yes: "是", no: "否" };
function branchLabel(side, question) {
  return questionLabel(question).startsWith("有") ? (side === "yes" ? "有" : "沒有") : sideLabel[side];
}
function newBranch(cards, path = []) {
  return {cards, path, question: "", placements: new Map(), children: []};
}

function nextBranch(node) {
  if (node.cards.length <= 1) return null;
  if (!node.children.length) return node;
  return node.children.map(nextBranch).find(Boolean) || null;
}

function leafCount(node) {
  if (!node.children.length) return Number(node.cards.length === 1);
  return node.children.reduce((count, child) => count + leafCount(child), 0);
}

function firstError(node) {
  if (!node.children.length) return null;
  if (node.cards.some(animal => node.placements.get(animal.id) !== answer(animal,node.question))) return node;
  return node.children.map(firstError).find(Boolean) || null;
}

function diagramBranch(node, incoming = "", correctionSide = "") {
  const members = node.cards.map(animal => {
    const picture = `<img src="assets/${animal.id}.svg" alt="${animal.name}" title="${animal.name}" width="32" height="22">`;
    if (!correctionSide || answer(animal,reviewBranch.question) === correctionSide) return picture;
    return button("select-correction",picture,{value:animal.id,style:"correction-card",pressed:selectedCard===animal.id})
      .replace('type="button"', 'type="button" draggable="true"');
  }).join("");
  const title = incoming || "全部動物";
  const question = node.question ? `<p class="diagram-question">${questionLabel(node.question)}</p>` : "";
  const branches = (node === activeBranch || node === reviewBranch) && node.question
    ? ["yes","no"].map(side => newBranch(node.cards.filter(animal=>node.placements.get(animal.id)===side)))
    : node.children;
  const children = branches.length ? `<ul class="diagram-children">${branches.map((child,index) => {
    const side = index === 0 ? "yes" : "no";
    const label = questionLabel(node.question).slice(0,-2);
    const outcome = label.startsWith("有") ? (side === "yes" ? label : "沒" + label)
      : branchLabel(side,node.question);
    return `<li>${diagramBranch(child,outcome,node === reviewBranch ? side : "")}</li>`;
  }).join("")}</ul>` : "";
  return `<div class="diagram-branch"><div class="diagram-node${node === activeBranch ? " diagram-active" : ""}" ${correctionSide ? `data-correction-side="${correctionSide}"` : ""}>
    <strong>${title}</strong><div class="diagram-animals">${members || '<span aria-label="沒有圖卡">—</span>'}</div>${question}
    ${correctionSide && selectedCard ? button("move-correction","移到這裡",{value:correctionSide}) : ""}</div>${children}</div>`;
}

function tree() {
  if (!batch.length) return '<section class="screen"><h2>二分法</h2><div class="intro"><p>先抽一組動物圖卡。</p>' +
    button("go","前往抽圖卡",{value:"deck",style:"primary"}) + '</div></section>';
  if (!activeBranch) {
    const message = sorted ? "恭喜你分類成功！"
      : reviewBranch ? "把有金色外框的圖卡拖到正確分支，也可點圖卡後選「移到這裡」。"
    : "所有動物都已分到各自的末端。現在可以核對整棵樹。";
    return '<section class="screen"><h2>分類樹總覽</h2><div class="tree-review tree-diagram" role="region" aria-label="由上往下的分類樹" tabindex="0">' + diagramBranch(rootBranch) +
      '</div><div class="bar tree-footer"><p>' + message + '</p>' +
      (sorted ? button("go","前往文氏圖（維恩圖）",{value:"venn",style:"primary"}) :
        reviewBranch ? button("retry","修正分支",{style:"primary"}) :
        button("check","檢查整棵樹",{style:"primary"})) + '</div></section>';
  }
  const {cards,path,placements,question} = activeBranch;
  const options = availableQuestions(activeBranch);
  const pending = cards.filter(animal => !placements.has(animal.id));
  const ready = Boolean(question);
  const emptySide = ready && !pending.length && new Set(placements.values()).size < 2;
  const bucket = side => {
    const assigned = cards.filter(animal => placements.get(animal.id) === side);
    return '<section class="branch-bin" data-bin="' + side + '"><h3>' +
      button("place",branchLabel(side,question || questionId) + ' · ' + assigned.length + ' 張',{value:side,disabled:!ready || !selectedCard,style:"bucket"}) +
      '</h3><div class="branch-cards">' + assigned.map(animal=>cardTile(animal)).join("") + '</div></section>';
  };
  return '<section class="screen tree"><div class="tree-heading"><div><h2>' +
    (ready ? "沿著分支放圖卡" : "設定這一組的分類條件") + '</h2><p>' +
    (path.length ? path.join(" → ") : "起點 · 全部圖卡") + '</p></div>' +
    (ready ? button("edit-tree","重設這組條件") :
      select("question","分類條件",options.map(id=>[id,questionLabel(id)]),questionId)) + '</div>' +
    '<div class="tree-board"><div class="tree-operation" role="group" aria-label="分類操作區">' +
    '<section class="card-tray"><h3>待分類 · ' + pending.length + ' 張</h3>' +
    '<div class="tray-cards">' + pending.map(animal=>cardTile(animal,true)).join("") + '</div></section>' +
    '<div class="branch-tree" role="group" aria-label="二分分類樹"><p class="branch-root">' + questionLabel(question || questionId) + '</p>' +
    '<svg class="branch-lines" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true"><path d="M200 0V10Q200 24 184 24H116Q100 24 100 38V48M200 10Q200 24 216 24H284Q300 24 300 38V48"/></svg>' +
    '<div class="buckets">' + bucket("yes") + bucket("no") + '</div></div></div>' +
    '<aside class="live-tree"><h3>即時分類結果</h3><div class="tree-review tree-diagram branch-history" role="region" aria-label="即時分類樹" tabindex="0">' +
    diagramBranch(rootBranch) + '</div></aside></div>' +
    '<div class="bar tree-footer"><p>' + (emptySide ? "這一側是空的。完成這組後，換一個條件繼續細分。" :
      ready ? "點圖卡下方的答案來分類。點分支裡的圖卡可退回。" : "選好條件後，可直接點圖卡下方的答案。") +
    ' <strong>已分到末端 ' + leafCount(rootBranch) + ' / ' + batch.length + ' 張</strong></p>' +
    (ready ? button("next-branch","完成這組",{disabled:pending.length>0,style:"primary"}) :
      button("confirm-tree","開始放圖卡",{style:"primary"})) + '</div></section>';
}

function cardTile(animal, inTray = false) {
  const ready = Boolean(activeBranch.question);
  const card = button(inTray ? "card" : "return-card",'<img src="assets/' + animal.id + '.svg" alt="" draggable="false"><span>' +
    animal.name + '</span>' + (inTray ? "" : '<span class="sr-only">，退回待分類</span>'),
    {value:animal.id,disabled:!ready,pressed:inTray ? selectedCard===animal.id : undefined,style:"tree-card"})
    .replace('type="button"', 'type="button" draggable="' + ready + '"');
  if (!inTray) return card;
  const choices = ["yes","no"].map(side => button("answer-card",
    branchLabel(side,activeBranch.question || questionId) + '<span class="sr-only">，' + animal.name + '</span>',
    {value:animal.id + ":" + side})).join("");
  return '<div class="tray-tile">' + card + '<div class="card-choices">' + choices + '</div></div>';
}

function questionLabel(id) {
  return (features[id]?.label || animals.find(animal=>animal.id===id)?.clue || "") + "嗎？";
}

function answer(animal,id) {
  const match = features[id] ? features[id].test(animal) : animal.id === id;
  return match ? "yes" : "no";
}

function availableQuestions({cards,path}) {
  const shared = featureList.map(feature=>feature.id).filter(id=>
    cards.every(animal=>features[id].test(animal)!==null) &&
    cards.some(animal=>answer(animal,id)==="yes") && cards.some(animal=>answer(animal,id)==="no"))
    .sort((a,b)=>Math.abs(cards.filter(animal=>answer(animal,a)==="yes").length-cards.length/2)-
      Math.abs(cards.filter(animal=>answer(animal,b)==="yes").length-cards.length/2));
  // A card-specific observation can separate animals with identical shared flags.
  const candidates = [...shared, ...cards.map(animal=>animal.id)];
  const unused = candidates.filter(id => !path.some(step => step.startsWith(questionLabel(id) + " ")));
  const unusedShared = unused.filter(id => features[id]);
  return unusedShared.length ? unusedShared : unused.length ? unused : candidates;
}

function activateBranch(node) {
  activeBranch = node;
  selectedCard = "";
  if (node) questionId = node.question || availableQuestions(node)[0];
}

function comparison() {
  const [left, right] = pair.map(id=>animals.find(a=>a.id===id));
  const labels = [[],[],[]];
  // Compare only known values in the same observation dimension.
  // A missing value never supplies a negative statement about an animal.
  const fields = ["lineage","cover","limbs","shape"];
  for (const field of fields) {
    const a = left.profile?.[field];
    const b = right.profile?.[field];
    if (!a || !b) continue;
    const format = value => field === "lineage" ? "屬於" + value : value;
    if (a === b) labels[1].push(format(a));
    else { labels[0].push(format(a)); labels[2].push(format(b)); }
  }
  const leftClues = left.profile?.diagnostic?.split(/，|、/).filter(Boolean) || [];
  const rightClues = right.profile?.diagnostic?.split(/，|、/).filter(Boolean) || [];
  if (leftClues.length && rightClues.length) {
    labels[1].push(...leftClues.filter(clue=>rightClues.includes(clue)));
    labels[0].push(...leftClues.filter(clue=>!rightClues.includes(clue)));
    labels[2].push(...rightClues.filter(clue=>!leftClues.includes(clue)));
  }
  for (const feature of featureList) {
    const label = feature.label.replace("（需參考動物類群）", "");
    if (feature.test(left)===true && feature.test(right)===true && !labels[1].includes(label)) labels[1].push(label);
  }
  if(left.flags?.includes("exoskeleton") && right.flags?.includes("exoskeleton") && !labels[1].includes("體表有外骨骼")) labels[1].push("體表有外骨骼");
  for (const side of [0,2]) labels[side]=labels[side].filter(label=>!labels[1].includes(label));
  if (!labels[1].length) labels[1].push("都屬於動物");
  // Specific observations lead; retain up to four facts per region for projection.
  for (const side of [0,2]) {
    const unique = [...new Set(labels[side])];
    labels[side] = unique.length>4 ? [unique.at(-1),...unique.slice(0,3)] : unique;
  }
  labels[1] = [...new Set(labels[1])].slice(0,4);
  const correctZone = labels[1].length ? 1 : labels[0].length ? 0 : 2;
  return {left,right,labels,correctZone,challenge:labels[correctZone][0]};
}

function vennSolved() {
  const {challenge,correctZone} = comparison();
  return Boolean(challenge) && vennGuess === correctZone;
}

function venn() {
  const {left,right,labels,challenge} = comparison();
  const choices = animal => bankAnimals().filter(a=>a!==animal).map(a=>[a.id,a.name]);
  const solved = vennSolved();
  const showFeatures = !vennChallenge || solved;
  const question = showFeatures && solved
    ? vennChallenge ? "任務完成！你找對了特徵所在的區域。" : "答對了！試著換一種動物比較。"
    : `「${challenge}」應放在哪一區？${vennGuess===null ? "" : " 先判斷左邊有沒有這項特徵，再判斷右邊。"}`;
  return `<section class="screen compare">
    <div><h2>文氏圖（維恩圖）：比較兩種動物</h2>
      <div class="pair-select">${select("left","左圈",choices(right),left.id)}${select("right","右圈",choices(left),right.id)}${button("random-pair","換一組比較")}</div>
    </div>
    <div class="pair-pictures">${[left,right].map(animal=>`<div class="animal-reference">${picture(animal)}<p class="species-origin">${animal.origin}</p><div class="source-links">${animal.sources.map(source=>`<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label} ↗</a>`).join(" · ")}</div></div>`).join("")}</div>
    <div class="venn" role="group" aria-label="兩種動物的文氏圖（維恩圖）" aria-describedby="venn-question">
      <svg viewBox="0 0 600 280" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="venn-amber" x2="0" y2="1"><stop stop-color="#a46940"/><stop offset="1" stop-color="#503c30"/></linearGradient>
          <linearGradient id="venn-jade" x2="0" y2="1"><stop stop-color="#488872"/><stop offset="1" stop-color="#254d46"/></linearGradient>
          <clipPath id="venn-intersection"><ellipse cx="200" cy="140" rx="193" ry="131"/></clipPath>
        </defs>
        <ellipse cx="200" cy="140" rx="193" ry="131" class="venn-left"/>
        <ellipse cx="400" cy="140" rx="193" ry="131" class="venn-right"/>
        <ellipse cx="400" cy="140" rx="193" ry="131" fill="#345b51" clip-path="url(#venn-intersection)"/>
        <g fill="none" stroke-width="2" vector-effect="non-scaling-stroke">
          <ellipse cx="200" cy="140" rx="193" ry="131" stroke="#ffc388"/>
          <ellipse cx="400" cy="140" rx="193" ry="131" stroke="#aee6bf"/>
        </g>
      </svg>
      ${["左邊的差異","共同特徵","右邊的差異"].map((label,i)=>`<section><h3>${button("zone",label,{value:i,pressed:vennGuess===i})}</h3>
        ${showFeatures ? (labels[i].length ? `<ul>${labels[i].map(item=>`<li>${item}</li>`).join("")}</ul>` : "<p>目前資料不足，請換一種動物比較。</p>") : ""}</section>`).join("")}
    </div><div class="bar venn-footer ${solved ? "solved" : ""}"><p id="venn-question">${question}${labels[1].length===1 ? '<small class="comparison-note">目前可確認的共同點較少，可以換一組繼續觀察。</small>' : ""}</p>
      ${solved && vennChallenge ? button("restart","再玩一輪",{style:"primary"}) : ""}</div></section>`;
}

function fitDiagram(panel) {
  const branch = panel.firstElementChild;
  branch.style.zoom = "1";
  const padding = 12;
  const scale = Math.min(1,(panel.clientWidth-padding)/Math.max(branch.offsetWidth,branch.scrollWidth),
    (panel.clientHeight-padding)/Math.max(branch.offsetHeight,branch.scrollHeight));
  if (scale > 0) branch.style.zoom = String(scale);
  // Fractional zoom can reflow Chinese labels. Recheck the rendered geometry.
  for (let pass=0; pass<2; pass++) {
    const bounds=branch.getBoundingClientRect();
    const adjustment=Math.min(1,(panel.clientWidth-padding)/bounds.width,(panel.clientHeight-padding)/bounds.height);
    if (adjustment>=1) break;
    branch.style.zoom=String(Number(branch.style.zoom)*adjustment*.99);
  }
}

const diagramObserver = new ResizeObserver(entries => {
  for (const {target} of entries) fitDiagram(target);
});

function render(focus) {
  for (const button of tabs) {
    const stage = button.dataset.tab;
    const complete = {deck:batch.length>0,tree:sorted,venn:vennSolved()}[stage];
    button.classList.toggle("complete",complete);
    if (button.dataset.tab === tab) button.setAttribute("aria-current","page");
    else button.removeAttribute("aria-current");
  }
  diagramObserver.disconnect();
  activity.innerHTML = {deck,tree,venn}[tab]();
  const result = activity.querySelector(".tree-diagram");
  if (result) {
    fitDiagram(result);
    diagramObserver.observe(result);
  }
  if (!focus) return;
  const element = focus.id ? document.getElementById(focus.id) :
    [...activity.querySelectorAll("[data-action]:enabled")].find(button =>
      button.dataset.action === focus.action && button.dataset.value === focus.value);
  (element || activity).focus({preventScroll:true});
}

function navigate(destination, challenge = false) {
  if (destination === "venn" && challenge !== vennChallenge) {
    vennChallenge = challenge;
    vennGuess = null;
  }
  tab = destination;
  say();
  render();
  activity.focus({preventScroll:true});
}

function place(side, id) {
  if (!activeBranch?.question || !activeBranch.cards.some(animal=>animal.id===id)) return;
  activeBranch.placements.set(id,side);
  selectedCard = "";
  say(animals.find(animal=>animal.id===id).name + "已放到「" + branchLabel(side,activeBranch.question) + "」。");
}

activity.addEventListener("click", event => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const { action, value } = target.dataset;
  if (action === "go") { navigate(value, value === "venn" && sorted); return; }
  say();
  let focus = {action,value};
  switch (action) {
    case "draw":
      batch = sample(drawCount);
      deckPage = 0;
      questionId = "wings";
      resetRound();
      say(`已抽出 ${batch.length} 張圖卡。`);
      break;
    case "deck-page": deckPage += Number(value); break;
    case "confirm-tree":
      activeBranch.question = questionId;
      focus = {action:"card",value:activeBranch.cards[0].id};
      break;
    case "edit-tree":
      activeBranch.question = "";
      activeBranch.placements.clear();
      selectedCard = "";
      focus = {id:"question"};
      say("已清空這一組的放置。");
      break;
    case "card":
      selectedCard = selectedCard === value ? "" : value;
      break;
    case "return-card":
      activeBranch.placements.delete(value);
      selectedCard = "";
      focus = {action:"answer-card",value:value + ":yes"};
      say("圖卡已退回待分類區。");
      break;
    case "place":
      place(value,selectedCard);
      focus = afterPlacement();
      break;
    case "answer-card": {
      const [id,side] = value.split(":");
      activeBranch.question ||= questionId;
      place(side,id);
      focus = afterPlacement();
      if (focus.action === "card") focus = {action:"answer-card",value:focus.value + ":" + side};
      break;
    }
    case "next-branch": {
      const {cards,path,placements,question} = activeBranch;
      activeBranch.children = ["yes","no"].map(side =>
        newBranch(cards.filter(animal=>placements.get(animal.id)===side),[...path,questionLabel(question)+" "+branchLabel(side,question)]));
      activateBranch(nextBranch(rootBranch));
      focus = activeBranch ? {id:"question"} : {action:"check",value:""};
      break;
    }
    case "check":
      reviewBranch = firstError(rootBranch);
      selectedCard = "";
      sorted = !reviewBranch;
      if (reviewBranch) {
        const wrong = reviewBranch.cards.filter(animal=>reviewBranch.placements.get(animal.id)!==answer(animal,reviewBranch.question));
        say(questionLabel(reviewBranch.question) + " " + wrong.map(animal=>animal.name+"應放「"+branchLabel(answer(animal,reviewBranch.question),reviewBranch.question)+"」").join("、"));
      } else say("恭喜你分類成功！");
      focus = {action:sorted ? "go" : "retry",value:sorted ? "venn" : ""};
      break;
    case "select-correction":
      selectedCard = value;
      break;
    case "move-correction":
      correctPlacement(selectedCard,value);
      focus = {action:"select-correction",value:selectedCard};
      break;
    case "retry":
      reviewBranch.children = [];
      for (const animal of reviewBranch.cards) {
        if (reviewBranch.placements.get(animal.id)!==answer(animal,reviewBranch.question)) reviewBranch.placements.delete(animal.id);
      }
      activateBranch(reviewBranch);
      reviewBranch = null;
      focus = afterPlacement();
      say("已保留這組分對的卡。修正後，重新細分受影響的分支。");
      break;
    case "zone":
      vennGuess = Number(value);
      say(vennSolved() ? "答對了！" : "再比較兩種動物。");
      break;
    case "random-pair":
      pair.splice(0,2,...shuffle(bankAnimals()).slice(0,2).map(animal=>animal.id));
      vennGuess = null;
      say("已更換比較動物。差異是相對於目前這一對動物。");
      break;
    case "restart":
      batch = [];
      resetRound();
      navigate("deck");
      return;
      break;
  }
  render(focus);
});

activity.addEventListener("change", event => {
  const {id,value} = event.target;
  if (id === "draw-count") { drawCount = Number(value); return; }
  if (id === "question") {
    questionId = value;
    say();
  }
  if (id === "left" || id === "right") {
    vennGuess = null;
    pair[id === "left" ? 0 : 1] = value;
    say(`已更新${pair.map(id=>animals.find(a=>a.id===id).name).join("和")}的文氏圖（維恩圖）。`);
  }
  render({id});
});

document.querySelector("#question-bank").addEventListener("change",event=>{
  bank = event.target.value;
  batch = [];
  deckPage = 0;
  const available = bankAnimals();
  pair.splice(0,2,available[0].id,available[1].id);
  resetRound();
  navigate("deck");
  say("已切換到" + bankNames[bank] + "，請重新抽圖卡。");
});

function afterPlacement() {
  const pending = activeBranch.cards.find(animal=>!activeBranch.placements.has(animal.id));
  return pending ? {action:"card",value:pending.id} : {action:"next-branch",value:""};
}

function correctPlacement(id, side) {
  const node = reviewBranch;
  const animal = node?.cards.find(card=>card.id===id);
  if (!animal) return;
  if (answer(animal,node.question)!==side) {
    say("再看看這張圖卡符合哪一側。");
    return;
  }
  node.placements.set(id,side);
  selectedCard = "";
  if (node.cards.some(card=>node.placements.get(card.id)!==answer(card,node.question))) return;
  node.children = ["yes","no"].map(branchSide=>newBranch(
    node.cards.filter(card=>node.placements.get(card.id)===branchSide),
    [...node.path,questionLabel(node.question)+" "+branchLabel(branchSide,node.question)]
  ));
  reviewBranch = null;
  activateBranch(nextBranch(rootBranch));
  if (!activeBranch) {
    reviewBranch = firstError(rootBranch);
    sorted = !reviewBranch;
  }
  say(sorted ? "恭喜你分類成功！" : "已修正這組，請繼續完成分類。");
}

activity.addEventListener("dragstart", event => {
  const correction = event.target.closest(".correction-card");
  if (correction) {
    event.dataTransfer.setData("text/plain",correction.dataset.value);
    return;
  }
  const card = event.target.closest('.tree-card[draggable="true"]');
  if (!card) return;
  event.dataTransfer.setData("text/plain",card.dataset.value);
  event.dataTransfer.effectAllowed = "move";
});
activity.addEventListener("dragover", event => {
  if (reviewBranch && event.target.closest("[data-correction-side]")) event.preventDefault();
  if (activeBranch?.question && event.target.closest("[data-bin]")) event.preventDefault();
});
activity.addEventListener("drop", event => {
  const correction = event.target.closest("[data-correction-side]");
  if (correction && reviewBranch) {
    event.preventDefault();
    correctPlacement(event.dataTransfer.getData("text/plain"),correction.dataset.correctionSide);
    render();
    return;
  }
  const bin = event.target.closest("[data-bin]");
  if (!bin || !activeBranch?.question) return;
  event.preventDefault();
  place(bin.dataset.bin,event.dataTransfer.getData("text/plain"));
  render(afterPlacement());
});
tabs.forEach(button=>button.addEventListener("click",()=>navigate(button.dataset.tab)));
compact.addEventListener("change",()=>render());

const fullscreen = document.querySelector("#fullscreen");
fullscreen.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    say("請使用瀏覽器的全螢幕功能。");
  }
});
document.addEventListener("fullscreenchange",()=>{
  const label = document.fullscreenElement ? "離開全螢幕" : "全螢幕";
  fullscreen.querySelector("span").textContent = label;
  fullscreen.setAttribute("aria-label", label);
});
render();
