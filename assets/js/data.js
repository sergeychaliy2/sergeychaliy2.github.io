/* ============================================================
   Project & UI data  (RU / EN)
   id links to the numbered Demo Preview artwork. Extra images follow the cover.
   Existing links, media and translations share one catalog across both themes.
   ============================================================ */

const IMG = "assets/img/projects/";
const PREVIEW = "assets/img/preview/";
const cover = id => PREVIEW + String(id).padStart(2, "0") + ".webp";

const CATEGORIES = [
  { id:"featured", ru:"Избранное", en:"Featured" },
  { id:"all", ru:"Все", en:"All" },
  { id:"playables", ru:"Плейблы", en:"Playables" },
  { id:"builder", ru:"AI Game Builder", en:"AI Game Builder" },
  { id:"unity", ru:"Unity / XR", en:"Unity / XR" },
  { id:"training", ru:"VR/AR тренажёры",      en:"VR/AR Training" },
  { id:"twin",     ru:"Цифровые двойники",    en:"Digital Twins" },
  { id:"game",     ru:"Игры",                 en:"Games" },
  { id:"ai",       ru:"ИИ / LLM",             en:"AI / LLM" },
  { id:"mobile",   ru:"Приложения", en:"Apps" },
  { id:"web",      ru:"Веб и бэкенд",        en:"Web / Backend" },
  { id:"tools",    ru:"Инструменты / Embedded", en:"Tools & Embedded" },
  { id:"art",      ru:"3D / Окружение",       en:"3D / Environments" },
];

// Mobile design studies have no launch URL. Load the large cover only in the dialog.
const mobileCover = id => PREVIEW+"mobile/"+id+".webp";
function mobileGame(id, title, genre, ru, en) {
  return {
    id, cat:"game", img:[mobileCover(id)], thumbnail:mobileCover(id+"-small"),
    title:{ru:title, en:title}, desc:{ru,en}, tags:["Mobile",genre,"Game UI","Concept"]
  };
}

const MOBILE_CONCEPTS = [
  mobileGame("ocean-merge", "Ocean Merge", "Physics",
    "Выберите точку броска и отпустите рыбку. При столкновении одинаковые обитатели рифа сливаются. Сможете вырастить кита, не заполнив аквариум?",
    "Choose where to drop each fish. Matching creatures merge on contact. Can you grow a whale before the tank fills up?"),
  mobileGame("rhythm-pulse", "Rhythm Pulse", "Rhythm",
    "Четыре дорожки ведут к клавишам внизу экрана. Нажимайте их в такт музыке и удерживайте длинные ноты, чтобы продолжить комбо.",
    "Notes travel down four lanes. Tap the keys in time with the music and hold the long notes to keep your combo going."),
  mobileGame("garden-life", "Garden Life", "Farming",
    "Сажайте морковь и клубнику, поливайте всходы и собирайте урожай. Значки над грядками подсказывают, где нужна вода и что уже созрело.",
    "Plant carrots and strawberries, water the seedlings and collect the harvest. Each plot shows when it needs water or is ready to pick."),
  mobileGame("space-factory", "Space Factory", "Simulation",
    "Соедините шахту, переработку руды и ракетную площадку конвейерами. Улучшайте станки там, где скапливается груз.",
    "Connect the mine, refinery and launch pad with conveyors. Upgrade the machines where cargo starts to pile up."),
  mobileGame("color-sort", "Color Sort", "Puzzle",
    "Переливайте цветные слои между пробирками, пока в каждой не останется жидкость одного цвета. Пустая пробирка даёт место для манёвра.",
    "Pour the top layer from one tube into another until each tube holds a single color. Use the empty tube to free up space."),
  mobileGame("sky-bounce", "Sky Bounce", "Platformer",
    "Направляйте прыжки с островка на островок, собирайте звёзды и используйте пружины. Воздушный шар на шкале показывает высоту.",
    "Steer each jump between floating islands, collect stars and land on springs for extra height. A tiny balloon tracks your climb."),
  mobileGame("potion-lab", "Potion Lab", "Crafting",
    "Подберите ингредиенты по рецепту на свитке и смешайте их в котле. Цвет и свечение зелья меняются с каждым шагом.",
    "Follow the recipe on the scroll and mix the ingredients in the cauldron. Watch the potion change color and glow as you go."),
  mobileGame("block-master", "Block Master", "Block Puzzle",
    "Расположите фигуры с конвейера на поле. Заполненные линии исчезают, освобождая место для следующей партии блоков.",
    "Fit pieces from the conveyor onto the board. Complete a line to clear space for the next batch."),
  mobileGame("bubble-shooter", "Bubble Shooter", "Bubble Shooter",
    "Направляйте пузырь по пунктирной линии и собирайте группы одного цвета. В соседней ракушке видно, какой шар будет следующим.",
    "Line up the dotted guide and fire a bubble into a matching group. The smaller shell shows your next shot."),
  mobileGame("basket-perfect", "Basket Perfect", "Basketball",
    "Подберите силу и дугу броска, чтобы попасть в кольцо. Несколько точных бросков подряд увеличивают множитель очков.",
    "Aim your shot and set its power. Sink consecutive baskets to build a score multiplier."),
  mobileGame("crystal-match", "Crystal Match", "Match-3",
    "Соберите три кристалла в ряд. Чтобы открыть храм, нужно собрать указанное количество камней каждого цвета за ограниченное число ходов.",
    "Match three gems in a row. Collect the required colors before you run out of moves to unlock the temple."),
  mobileGame("prism-puzzle", "Prism Puzzle", "Optics",
    "Разделите белый луч с помощью призмы. Поворачивайте зеркала, чтобы каждый луч попал в приёмник своего цвета.",
    "Split white light with a prism. Rotate the mirrors to send each beam to the receiver of the same color."),
  mobileGame("cafe-rush", "Cafe Rush", "Time Management",
    "Гости заказывают кофе и выпечку. Следите за временем ожидания и выдавайте готовые заказы, пока посетители не ушли.",
    "Serve coffee and pastries before customers lose patience. Watch the order tickets to decide what to prepare next."),
  mobileGame("gravity-flip", "Gravity Flip", "Platformer",
    "Меняйте направление гравитации, чтобы робот перебегал с пола на потолок. Между шипами нужно успеть собрать монеты.",
    "Reverse gravity to run along the floor or ceiling. Time each flip to dodge spikes and collect coins."),
  mobileGame("tile-triple", "Tile Triple", "Triple Match",
    "Собирайте по три одинаковые плитки в лотке на семь мест. Снятая плитка открывает рисунки в следующем слое.",
    "Collect sets of three matching tiles in a seven-slot tray. Each tile you lift reveals part of the layer below."),
  mobileGame("goal-strike", "Goal Strike", "Football",
    "Выберите угол ворот и силу удара. Чтобы обыграть вратаря с разных дистанций, меняйте траекторию мяча.",
    "Pick a corner and set the power of your kick. Curve the ball past the keeper from different distances."),
  mobileGame("magic-merge", "Magic Merge", "Merge",
    "В книге указаны предметы для следующего заклинания. Соединяйте одинаковые свитки, руны и артефакты, чтобы собрать нужный набор.",
    "Check the spellbook for the items you need. Combine matching scrolls, runes and artifacts to complete each spell."),
  mobileGame("tower-stack", "Tower Stack", "Timing",
    "Остановите движущийся этаж над башней. Выступающий край отломится, и для следующего этажа останется меньше места.",
    "Stop each moving floor above the tower. Any overhang falls away, leaving a smaller landing area for the next floor."),
  mobileGame("parking-puzzle", "Parking Puzzle", "Puzzle",
    "Освободите выезд для красного автомобиля. Машины двигаются только вперёд и назад, поэтому важен порядок ходов.",
    "Make a path to the exit for the red car. Each vehicle can move only forward or backward, so the order of moves matters."),
  mobileGame("orbit-jump", "Orbit Jump", "Arcade",
    "Выберите момент для старта с орбиты одной планеты, чтобы попасть на орбиту следующей. По пути можно собрать звёзды.",
    "Launch at the right moment to catch the next planet’s orbit and pick up stars along the way."),
  mobileGame("ball-drop", "Ball Drop", "Physics",
    "Выберите точку сброса шарика. Отскоки от штырьков меняют его путь, а карман внизу определяет количество очков.",
    "Choose where to release the marble. It bounces between pegs until it lands in a scoring pocket."),
  mobileGame("crystal-merge", "Crystal Merge", "Merge",
    "Соединяйте пары одинаковых кристаллов, чтобы получать более редкие камни. Нижняя шкала подсказывает, что получится при следующем слиянии.",
    "Merge pairs of crystals into rarer gems. The strip below the board shows what each pair will produce."),
  mobileGame("physics-draw", "Physics Draw", "Physics",
    "Нарисуйте мост через разрыв и запустите шарик. Форма линии определяет, докатится ли он до флажка.",
    "Draw a bridge over the gap, then release the ball. The curve of your line determines whether it reaches the flag."),
  mobileGame("color-switch", "Color Switch", "Arcade",
    "Подбрасывайте шарик в такт вращению преград. Пройти сквозь лопасть можно только в момент, когда её цвет совпадает с цветом шарика.",
    "Time your taps to the rotating gates. The ball can pass through a blade only when their colors match."),
  mobileGame("memory-flash", "Memory Flash", "Memory",
    "Запомните, в каком порядке загораются кнопки, и повторите последовательность. С каждым раундом цепочка становится длиннее.",
    "Watch the pads light up, then repeat the sequence. Each round adds another step.")
];

const PROJECTS = [
  /* ---------- TRAINING (UAE / industrial) ---------- */
  {
    id:1, cat:"twin", yt:"yCqns8rhgOQ",
    img:[cover(1), IMG+"p21.jpg"],
    title:{ ru:"Dubai Mixed Reality Platform", en:"Dubai Map Mixed Reality Platform" },
    desc:{
      ru:"MR-платформа интерактивной 3D-карты Дубая: голографическая модель города с ключевыми объектами (Burj Khalifa) для презентаций и навигации.",
      en:"Mixed-reality interactive 3D map of Dubai: a holographic city model with landmarks (Burj Khalifa) for presentations and navigation."
    },
    tags:["Unity","MR","HoloLens","Spatial Anchors"]
  },
  {
    id:2, cat:"training", yt:"yrK9r7-7B7E",
    img:[cover(2), IMG+"p19.jpg", IMG+"p18.jpg"],
    title:{ ru:"Подготовка спецподразделений", en:"Special Forces Military Training" },
    desc:{
      ru:"VR-тренажёр тактической подготовки для государственного заказчика ОАЭ (национальная учебная академия): отработка штурмовых сценариев в фотореалистичных окружениях.",
      en:"Tactical VR trainer for a UAE government client (a national training academy): assault scenario rehearsal in photoreal environments."
    },
    tags:["Unity","Meta Quest","OpenXR","Multiplayer"]
  },
  {
    id:3, cat:"training", yt:"mdwfxaavwzQ",
    img:[cover(3), IMG+"p24.jpg"],
    title:{ ru:"Тренажёр пожарной автоцистерны", en:"Firefighting Truck Operation Training" },
    desc:{
      ru:"Интерактивное обучение работе с пожарным расчётом и оборудованием автоцистерны: развёртывание, регламенты, командное взаимодействие в VR.",
      en:"Interactive VR training for fire-crew operations and truck equipment: deployment, procedures and team coordination."
    },
    tags:["Unity","VR","Simulation","Procedure"]
  },
  {
    id:4, cat:"training", yt:"7mNIN8ij2_g",
    img:[cover(4), IMG+"p25.jpg"],
    title:{ ru:"Пожарная безопасность", en:"Fire Safety Training" },
    desc:{
      ru:"VR-курс по пожарной безопасности с интерактивным разбором устройства огнетушителя (CO₂) и отработкой действий при возгорании.",
      en:"VR fire-safety course with interactive breakdown of a CO₂ extinguisher and hands-on fire response practice."
    },
    tags:["Unity","VR","Interactive UI","Training"]
  },
  {
    id:5, cat:"training", yt:"ClJ7ZI2SgnY",
    img:[cover(5), IMG+"p30.jpg", IMG+"p31.jpg"],
    title:{ ru:"Промышленный ремонт и диагностика", en:"Industrial Repairing & Troubleshooting" },
    desc:{
      ru:"VR-обучение обслуживанию и сборке трубопроводных узлов: пошаговые инструкции, информационные панели, контроль правильности операций.",
      en:"VR maintenance & assembly trainer for piping units: step-by-step guidance, info panels and correctness validation."
    },
    tags:["Unity","VR","BIM","Guided Tasks"]
  },
  {
    id:6, cat:"training", yt:"phO8KVeMJFk",
    img:[cover(6)],
    title:{ ru:"Экологическая безопасность", en:"Environmental Awareness" },
    desc:{
      ru:"Интерактивный тренажёр об экологических рисках. Игровые задания помогают разобрать правила безопасного поведения.",
      en:"A game-based training experience that teaches participants to recognize environmental risks and make safer choices."
    },
    tags:["Unity","Training","Simulation"]
  },
  {
    id:7, cat:"training", yt:"B1iKENFw3_Q",
    img:[cover(7)],
    title:{ ru:"Виртуальный ИИ-инструктор", en:"AI Training Guide" },
    desc:{
      ru:"Интерактивный персонаж для обучения. Инструктора можно настроить под конкретный продукт и учебные материалы.",
      en:"A virtual instructor that can be trained on specific products and course materials."
    },
    tags:["Unity","AI","Training","3D"]
  },
  {
    id:8, cat:"training", yt:"YYXdjZ7qXyw",
    img:[cover(8)],
    title:{ ru:"UAE Mars Hope — VR-симуляция", en:"UAE Mars Hope — VR Simulation" },
    desc:{
      ru:"Интерактивная VR-симуляция миссии «Надежда» (UAE Mars Hope) — образовательно-выставочный проект для аудитории ОАЭ.",
      en:"Interactive VR simulation of the UAE Mars Hope mission — an educational / exhibition experience for UAE audiences."
    },
    tags:["Unity","VR","Education","Space"]
  },
  {
    id:9, cat:"training",
    img:[cover(9), IMG+"p42.jpg"],
    title:{ ru:"Симулятор тира и обращения с оружием", en:"Shooting Range & Weapon Handling Simulator" },
    desc:{
      ru:"VR-симулятор тира: стрелковая практика, управление оружием, изучение его устройства, разборка и сборка.",
      en:"VR shooting-range simulator: marksmanship practice, weapon handling and learning weapon structure, disassembly and assembly."
    },
    tags:["Unity","VR","Simulation","Training"]
  },
  {
    id:10, cat:"training",
    img:[cover(10), IMG+"p22.jpg"],
    title:{ ru:"Обучение в академии (VR)", en:"Academy Training (VR)" },
    desc:{
      ru:"VR-платформа для обучения в академии: интерактивные лекции и практические занятия с разбором учебного материала.",
      en:"A VR academy-education platform: interactive lectures and hands-on practice sessions with guided material."
    },
    tags:["Unity","VR","Education","LMS"]
  },
  {
    id:11, cat:"training",
    img:[cover(11), IMG+"p41.jpg"],
    title:{ ru:"VR-шутер для полицейской академии", en:"Police Academy — Tactical Shooter" },
    desc:{
      ru:"Тактический VR-шутер для полицейской академии ОАЭ: отработка действий в нештатных ситуациях, мультиплеер и командное взаимодействие.",
      en:"A tactical VR shooter for the Dubai Police Academy: emergency-situation drills with multiplayer and team coordination."
    },
    tags:["Unity","VR","Multiplayer","Tactical"]
  },

  /* ---------- DIGITAL TWIN ---------- */
  {
    id:12, cat:"twin",
    img:[cover(12), IMG+"p04.jpg", IMG+"p32.jpg", IMG+"p44.jpg"],
    title:{ ru:"Цифровой двойник химического завода", en:"Digital Twin — Chemical Plant" },
    desc:{
      ru:"Цифровой двойник химического производства: интеграция BIM-модели и полной технологической логики, облачная синхронизация данных.",
      en:"Digital twin of a chemical production site: BIM-model integration with full process logic and cloud data synchronisation."
    },
    tags:["Unity","BIM","Azure","Digital Twin"]
  },

  /* ---------- GAMES ---------- */
  {
    id:13, cat:"game", yt:"_N6lsTr-XqE",
    img:[cover(13), IMG+"p01.jpg"],
    title:{ ru:"Eternal Battle — VR-шутер", en:"Eternal Battle — VR Shooter" },
    desc:{
      ru:"Мультиплеерный VR-шутер: процедурная генерация карт, синхронизация на Photon/Mirror, встроенный редактор уровней и голосовые команды.",
      en:"Multiplayer VR shooter: procedural map generation, Photon/Mirror sync, a built-in level editor and voice commands."
    },
    tags:["Unity","Photon","Mirror","Procedural"]
  },
  {
    id:14, cat:"game",
    img:[cover(14), IMG+"p35.jpg", IMG+"p03.jpg"],
    title:{ ru:"VR Detective — квест", en:"VR Detective — Quest" },
    desc:{
      ru:"Детективный VR-квест: взаимодействие с NPC, поиск и анализ улик, нелинейное прохождение и интерактивное окружение.",
      en:"A detective VR quest: NPC interaction, clue gathering and analysis, non-linear progression and interactive environments."
    },
    tags:["Unity","VR","NPC AI","Narrative"]
  },
  {
    id:15, cat:"game",
    img:[cover(15), IMG+"p09.jpg", IMG+"p45.jpg"],
    title:{ ru:"VR Rhythm & Dance", en:"VR Rhythm & Dance" },
    desc:{
      ru:"Ритм-игра в стиле Beat Saber с кастомными аудиотреками и танцевальным режимом — корпоративная интеграция и развлекательный контур.",
      en:"A Beat Saber-style rhythm game with custom audio tracks and a dance mode — corporate integration and entertainment."
    },
    tags:["Unity","VR","Audio","Gameplay"]
  },
  {
    id:16, cat:"game",
    img:[cover(16), IMG+"p27.jpg"],
    title:{ ru:"VR Cooking", en:"VR Cooking" },
    desc:{
      ru:"VR-игра-симулятор кухни: физика взаимодействия с предметами, приготовление блюд и аркадная механика на время.",
      en:"A VR kitchen simulator: physics-based object interaction, cooking mechanics and timed arcade gameplay."
    },
    tags:["Unity","VR","Physics","Hand Tracking"]
  },
  {
    id:17, cat:"game",
    img:[cover(17), IMG+"p34.jpg"],
    title:{ ru:"Maze Run — VR", en:"Maze Run — VR" },
    desc:{
      ru:"Атмосферный VR-лабиринт с нарративом: процедурные коридоры, головоломки и динамическое освещение.",
      en:"An atmospheric narrative VR maze: procedural corridors, puzzles and dynamic lighting."
    },
    tags:["Unity","VR","Puzzle","Lighting"]
  },
  {
    id:18, cat:"game",
    img:[cover(18), IMG+"p28.jpg"],
    title:{ ru:"Formula X", en:"Formula X" },
    desc:{
      ru:"Симулятор профессионального вождения: подключение рулевых контроллеров, кастомная физика автомобиля и реалистичные трассы.",
      en:"Professional driving simulator: steering-wheel controller support, custom vehicle physics and realistic tracks."
    },
    tags:["Unity","Physics","Hardware","Simulation"]
  },
  {
    id:19, cat:"game",
    img:[cover(19), IMG+"p26.jpg"],
    title:{ ru:"Sky Gardens (VK Play)", en:"Sky Gardens (VK Play)" },
    desc:{
      ru:"Игровой проект, опубликованный в VK Play: стилизованный low-poly мир, расслабляющий геймплей и развитие острова.",
      en:"A game published on VK Play: a stylised low-poly world, relaxing gameplay and island progression."
    },
    tags:["Unity","Low-poly","VK Play","Gamedev"]
  },
  {
    id:20, cat:"game",
    img:[cover(20), IMG+"p36.jpg"],
    title:{ ru:"Мобильная игра-выживание", en:"Survival Mobile Game" },
    desc:{
      ru:"Мобильная игра в жанре выживания: low-poly острова, строительство, добыча и менеджмент ресурсов.",
      en:"A survival mobile game: low-poly islands, building, gathering and resource management."
    },
    tags:["Unity","Mobile","Survival","Low-poly"]
  },

  /* ---------- CASUAL MOBILE GAMES (UI/UX concepts) ---------- */
  {
    id:21, cat:"game",
    img:[cover(21), IMG+"p62.jpg"],
    title:{ ru:"Желейный Бум — три в ряд", en:"Jelly Crush Party — Match-3" },
    desc:{
      ru:"Концепт игрового экрана match-3: поле 8×9, цели уровня со счётчиками, прогресс со звёздами, спец-фишки (полосатая, бомба, радужная) и панель бустеров.",
      en:"Match-3 gameplay screen concept: an 8×9 board, level goals with counters, a star progress bar, special tiles (striped, bomb, rainbow) and a booster bar."
    },
    tags:["Mobile","Casual","Match-3","UI/UX"]
  },
  {
    id:22, cat:"game",
    img:[cover(22), IMG+"p63.jpg"],
    title:{ ru:"Ягодный Бум — приключение", en:"Berry Pop Adventures" },
    desc:{
      ru:"Match-3 с маскотом и двойной целью уровня: два прогресс-бара задания, комбо-подсветка с начислением очков, бустеры с остатком и нижняя навигация с кнопкой запуска.",
      en:"Match-3 with a mascot and a two-part level goal: dual progress bars, a combo burst with score popup, boosters with counters and a bottom bar with the play button."
    },
    tags:["Mobile","Casual","Match-3","UI/UX"]
  },
  {
    id:23, cat:"game",
    img:[cover(23), IMG+"p64.jpg"],
    title:{ ru:"Садовый Бум — садовый match-3", en:"Garden Blast — Garden Match-3" },
    desc:{
      ru:"Садовая тема «три в ряд»: панель уровня со звёздами, цель по очкам и остатку ходов, деревянное поле с цветами и овощами, бустеры (лейка, улитка, бомба, перемешивание).",
      en:"A garden-themed match-3: a level panel with stars, score target and remaining moves, a wooden board of flowers and vegetables, plus boosters (watering can, snail, bomb, shuffle)."
    },
    tags:["Mobile","Casual","Match-3","UI/UX"]
  },
  {
    id:24, cat:"game",
    img:[cover(24), IMG+"p65.jpg"],
    title:{ ru:"Весёлые Кубики — match-3", en:"Happy Cubes — Match-3" },
    desc:{
      ru:"Детский match-3 с кубо-фруктами: цель и счёт в левой панели, остаток ходов справа, вертикальная колонка бустеров (подсказка, отмена, перемешивание) и прогресс уровней.",
      en:"A kid-friendly match-3 with cube fruits: goal and score panel, remaining moves, a vertical booster column (hint, undo, shuffle) and level progress markers."
    },
    tags:["Mobile","Casual","Match-3","UI/UX"]
  },
  {
    id:25, cat:"game",
    img:[cover(25), IMG+"p66.jpg"],
    title:{ ru:"Зачарованная Роща — фэнтези match-3", en:"Enchanted Grove — Fantasy Match-3" },
    desc:{
      ru:"Фэнтезийный match-3: поле с самоцветами, щитами и персонажами в светящемся ночном лесу — акцент на атмосферном окружении вокруг игровой доски.",
      en:"A fantasy match-3: a board of gems, shields and characters set in a glowing night forest — the focus is on the atmospheric scene around the board."
    },
    tags:["Mobile","Casual","Fantasy","UI/UX"]
  },
  {
    id:26, cat:"game",
    img:[cover(26), IMG+"p67.jpg"],
    title:{ ru:"Тайл Трио — triple match", en:"Tile Trio Rush — Triple Match" },
    desc:{
      ru:"Механика «собери три одинаковых»: россыпь предметов на доске, лоток на семь слотов с подсветкой пары, круговой таймер, цели уровня и четыре бустера.",
      en:"A triple-match screen: scattered tiles on the board, a seven-slot tray highlighting a pair, a circular timer, level goals and four boosters."
    },
    tags:["Mobile","Casual","Puzzle","UI/UX"]
  },
  {
    id:27, cat:"game",
    img:[cover(27), IMG+"p68.jpg"],
    title:{ ru:"Блок Нова — блок-пазл", en:"Block Nova — Block Puzzle" },
    desc:{
      ru:"Блок-пазл 10×10: подсветка линии перед сгоранием, индикатор комбо, счёт и рекорд, три фигуры на подставке — одна «поднята» под перетаскивание.",
      en:"A 10×10 block puzzle: the line about to clear is highlighted, a combo indicator, score and best, and three pieces in the tray with one lifted for dragging."
    },
    tags:["Mobile","Casual","Puzzle","UI/UX"]
  },
  {
    id:28, cat:"game",
    img:[cover(28), IMG+"p69.jpg"],
    title:{ ru:"Радужные Колбы — сортировка", en:"Ball Sort Deluxe — Sorting Puzzle" },
    desc:{
      ru:"Головоломка-сортировка: десять стеклянных колб с шарами, поднятый шар над выбранной колбой, собранная колба с подсветкой, кнопки отмены, подсказки и дополнительной колбы.",
      en:"A sorting puzzle: ten glass tubes with balls, a lifted ball above the selected tube, a completed tube glowing, plus undo, hint and extra-tube buttons."
    },
    tags:["Mobile","Casual","Puzzle","UI/UX"]
  },
  {
    id:29, cat:"game",
    img:[cover(29), IMG+"p70.jpg"],
    title:{ ru:"Три Вершины — пасьянс", en:"TriPeaks Royal — Solitaire" },
    desc:{
      ru:"Пасьянс TriPeaks: три пирамиды рубашками, открытый ряд, колода с остатком карт, бустер-джокер, счёт, множитель комбо и таймер партии.",
      en:"A TriPeaks solitaire: three face-down peaks, the open row, a deck with remaining count, a joker booster, score, combo multiplier and round timer."
    },
    tags:["Mobile","Cards","Solitaire","UI/UX"]
  },
  {
    id:30, cat:"game",
    img:[cover(30), IMG+"p71.jpg"],
    title:{ ru:"Море Слов — словесная игра", en:"WordSea — Word Puzzle" },
    desc:{
      ru:"Словесная головоломка: кроссворд с открытыми и пустыми клетками, колесо букв с проведённой линией, собранное слово и бонусные награды за дополнительные слова.",
      en:"A word puzzle: a crossword with solved and empty cells, a letter wheel with the swipe path, the current word and bonus rewards for extra words."
    },
    tags:["Mobile","Casual","Words","UI/UX"]
  },
  {
    id:31, cat:"game",
    img:[cover(73), mobileCover("neon-dash")],
    title:{ ru:"Neon Dash", en:"Neon Dash" },
    desc:{
      ru:"Два варианта оформления мобильного раннера. Игрок меняет полосы, перепрыгивает барьеры и собирает монеты в неоновом городе.",
      en:"Two visual directions for a mobile runner. Switch lanes, jump over barriers and collect coins in a neon city."
    },
    tags:["Mobile","Arcade","Runner","UI/UX"]
  },
  {
    id:32, cat:"game",
    img:[cover(32), IMG+"p73.jpg"],
    title:{ ru:"Аква Поп — bubble shooter", en:"Aqua Pop Blast — Bubble Shooter" },
    desc:{
      ru:"Пузырьковый шутер: кластер шаров с особыми (бомба, звезда, лёд), пунктирная траектория с отскоком от стены, пушка с текущим и следующим шаром.",
      en:"A bubble shooter: a cluster with special bubbles (bomb, star, ice), a dotted aim line bouncing off the wall, and a cannon with current and next bubble."
    },
    tags:["Mobile","Casual","Shooter","UI/UX"]
  },
  {
    id:33, cat:"game",
    img:[cover(33), IMG+"p74.jpg"],
    title:{ ru:"Небесный Прыжок — аркада", en:"Sky Leap — Vertical Arcade" },
    desc:{
      ru:"Вертикальная аркада-прыгалка: герой-облачко скачет по платформам, шкала прогресса до следующей цели, рекорд и вертикальная шкала майлстоунов.",
      en:"A vertical jumping arcade: a cloud character hops between platforms, with a progress bar to the next goal, a best score and a vertical milestone scale."
    },
    tags:["Mobile","Arcade","Hyper-casual","UI/UX"]
  },
  {
    id:34, cat:"game",
    img:[cover(34), IMG+"p75.jpg"],
    title:{ ru:"Сочный Остров — фруктовый поп", en:"Juicy Pop Island — Fruit Shooter" },
    desc:{
      ru:"Тропический гибрид «три в ряд» и шутера: деревянное поле с фруктами, взрыв совпадения с подписями POP, пушка-ананас внизу и очередь следующих фруктов.",
      en:"A tropical match-and-shoot hybrid: a wooden fruit board, a match burst with POP labels, a pineapple cannon at the bottom and a queue of upcoming fruit."
    },
    tags:["Mobile","Casual","Arcade","UI/UX"]
  },
  {
    id:35, cat:"game",
    img:[cover(35), IMG+"p76.jpg"],
    title:{ ru:"Фруктовый Взрыв — квест", en:"Fruit Burst Quest" },
    desc:{
      ru:"Двухзонный экран: сетка фруктов сверху и зона отстрела снизу, цель уровня с прогрессом, маскот-обезьянка у пушки и панель бустеров (радужный фрукт, фаербол).",
      en:"A two-zone screen: a fruit grid on top and a shooting area below, a level goal with progress, a monkey mascot by the cannon and a booster bar (rainbow fruit, fireball)."
    },
    tags:["Mobile","Casual","Arcade","UI/UX"]
  },
  {
    id:36, cat:"game",
    img:[cover(36)],
    title:{ ru:"Бургер Босс — idle-тайкун", en:"Burger Boss Tycoon — Idle" },
    desc:{
      ru:"Игрок развивает бургерную и вкладывает выручку в улучшения кухни. Каждое улучшение увеличивает доход за секунду.",
      en:"Grow a burger shop and reinvest earnings in kitchen upgrades. Each upgrade increases income per second."
    },
    tags:["Mobile","Idle","Economy","UI/UX"]
  },
  {
    id:37, cat:"game",
    img:[cover(37)],
    title:{ ru:"Весёлая Грядка — ферма", en:"Happy Harvest — Farm" },
    desc:{
      ru:"Игрок выбирает семена, засаживает грядки и собирает урожай для заказов пекарни. Таймеры показывают, когда созреют растения.",
      en:"Choose seeds, plant crops and harvest them to fill bakery orders. Timers show when each crop will ripen."
    },
    tags:["Mobile","Farm","Simulation","UI/UX"]
  },
  {
    id:38, cat:"game",
    img:[cover(38)],
    title:{ ru:"Слизни Наступают — tower defense", en:"Slime Defense — Tower Defense" },
    desc:{
      ru:"Слизни волнами наступают на базу. Игрок расставляет башни у поворотов дороги и улучшает их, чтобы отбить следующую атаку.",
      en:"Stop waves of slimes before they reach the base. Place towers along the winding road and upgrade them to cover more of the route."
    },
    tags:["Mobile","Strategy","Tower Defense","UI/UX"]
  },
  {
    id:39, cat:"game",
    img:[cover(39), IMG+"p80.jpg"],
    title:{ ru:"Долина Слияний — merge", en:"Merge Valley Story — Merge Puzzle" },
    desc:{
      ru:"Merge-головоломка: поле 5×7 с предметами уровней, подсветка готового слияния, энергия с таймером, заказ с прогрессом и генератор предметов.",
      en:"A merge puzzle: a 5×7 board of levelled items, a highlighted ready merge, energy with a refill timer, an order with progress and an item generator."
    },
    tags:["Mobile","Merge","Puzzle","UI/UX"]
  },
  {
    id:40, cat:"game",
    img:[cover(40), IMG+"p81.jpg"],
    title:{ ru:"Звёздное Слияние — космос", en:"Celestial Merge Adventure" },
    desc:{
      ru:"Космическая вариация match/merge: поле с галактиками и планетами, двойная цель уровня, взрыв совпадения с начислением очков и маскот-космонавт.",
      en:"A space take on match/merge: a board of galaxies and planets, a two-part level goal, a match burst with score popup and an astronaut mascot."
    },
    tags:["Mobile","Casual","Merge","UI/UX"]
  },

  /* ---------- AI / LLM ---------- */
  {
    id:41, cat:"ai",
    img:[cover(41), IMG+"p08.jpg"],
    title:{ ru:"AI-ассистент с аватаром (LLM)", en:"AI Avatar Assistant (LLM)" },
    desc:{
      ru:"Интерактивный AI-ассистент с фотореалистичным 3D-аватаром и развёртыванием LLM — для корпоративного контура и презентаций.",
      en:"Interactive AI assistant with a photoreal 3D avatar and LLM deployment — for corporate environments and presentations."
    },
    tags:["LLM","Unity","Avatars","Enterprise"]
  },
  {
    id:42, cat:"ai",
    img:[cover(42), IMG+"p23.jpg"],
    title:{ ru:"AI-ассистент-экскурсовод", en:"AI Tour-Guide Assistant" },
    desc:{
      ru:"Виртуальный ассистент-экскурсовод с фотореалистичным 3D-аватаром и LLM: проводит по локации, отвечает на вопросы и сопровождает пользователя.",
      en:"A virtual tour-guide assistant with a photoreal 3D avatar and LLM: walks users through a location, answers questions and accompanies them."
    },
    tags:["LLM","Avatars","Guide","Unity"]
  },
  {
    id:43, cat:"ai",
    img:[cover(43), IMG+"p06.jpg", IMG+"p07.jpg"],
    title:{ ru:"Мобильный AI-ассистент", en:"Mobile AI Assistant" },
    desc:{
      ru:"Мобильное приложение-ассистент: голосовой диалог в реальном времени, видеосвязь и интеграция языковой модели.",
      en:"A mobile assistant app: real-time voice dialogue, video calls and language-model integration."
    },
    tags:["LLM","iOS / Android","Voice","Realtime"]
  },
  {
    id:44, cat:"ai",
    img:[cover(44), IMG+"p49.jpg", IMG+"p50.jpg", IMG+"p05.jpg", IMG+"p51.jpg"],
    title:{ ru:"Редактор карточек для маркетплейсов (LLM)", en:"Marketplace Card Editor (LLM)" },
    desc:{
      ru:"Веб-редактор инфографики и карточек товаров со встроенными LLM: генерация и обработка контента, редактирование изображений, автоматическое удаление фона, подбор тематического оформления и экспорт в PNG/JPG/WebP.",
      en:"Web editor for marketplace product cards & infographics with built-in LLMs: content generation and processing, image editing, automatic background removal, themed templates and export to PNG/JPG/WebP."
    },
    tags:["LLM","Image Editing","Background Removal","Web"]
  },
  {
    id:45, cat:"ai",
    img:[cover(45), IMG+"p54.jpg"],
    title:{ ru:"PolyBot — торговый бот для бирж (ML)", en:"PolyBot — ML Trading Bot" },
    desc:{
      ru:"Биржевой торговый бот с непрерывным анализом рынка: самообучающиеся ML-модели переобучаются и корректируют себя на исторических и реальных данных, рассчитывают уверенность и сигналы (RSI и др.) и автоматически принимают решения о сделках.",
      en:"An exchange trading bot with continuous market analysis: self-learning ML models retrain and correct themselves on historical and live data, compute confidence and signals (RSI etc.) and make automated trade decisions."
    },
    tags:["Python","Machine Learning","Trading","Analytics"]
  },

  /* ---------- 3D / ENVIRONMENTS ---------- */
  {
    id:46, cat:"art",
    img:[cover(46), IMG+"p39.jpg", IMG+"p40.jpg"],
    title:{ ru:"Рюриково городище (Unreal Engine)", en:"Rurikovo Gorodishche (Unreal Engine)" },
    desc:{
      ru:"Реконструкция объекта культурного наследия на Unreal Engine: фотореалистичные окружения, природа, свет и атмосфера.",
      en:"A cultural-heritage reconstruction built in Unreal Engine: photoreal environments, nature, lighting and atmosphere."
    },
    tags:["Unreal Engine","Environment","Heritage","Lumen"]
  },
  {
    id:47, cat:"art",
    img:[cover(47), IMG+"p02.jpg", IMG+"p20.jpg"],
    title:{ ru:"VR-музей Ф. М. Достоевского", en:"VR Museum — Dostoevsky" },
    desc:{
      ru:"Виртуальная реконструкция дома-музея Ф. М. Достоевского: точные интерьеры, предметы эпохи и атмосферное освещение.",
      en:"Virtual reconstruction of the Dostoevsky house-museum: accurate interiors, period objects and atmospheric lighting."
    },
    tags:["Unity","VR","Heritage","URP"]
  },
  {
    id:48, cat:"art", yt:"ywP1XHdAXHg",
    img:[cover(48), IMG+"p43.jpg"],
    title:{ ru:"Genius Kids", en:"Genius Kids" },
    desc:{
      ru:"Игровая образовательная платформа для детей: стилизованные low-poly миры, интерактивные уроки и геймификация обучения.",
      en:"A gamified educational platform for kids: stylised low-poly worlds, interactive lessons and learning gamification."
    },
    tags:["Unity","Low-poly","Education","Gamedev"]
  },
  {
    id:49, cat:"art",
    img:[cover(49), IMG+"p37.jpg", IMG+"p29.jpg"],
    title:{ ru:"AR / Mixed Reality эксперименты", en:"AR / Mixed Reality Experiments" },
    desc:{
      ru:"AR-проекты с пространственной привязкой: настольные интерактивные сцены, измерения и наложение объектов на реальное окружение.",
      en:"AR projects with spatial anchoring: interactive tabletop scenes, measurement and overlaying objects onto the real world."
    },
    tags:["AR","Vuforia","Spatial Anchors","Mobile"]
  },

  /* ---------- MOBILE ---------- */
  {
    id:50, cat:"mobile",
    img:[cover(50), IMG+"p15.jpg", IMG+"p16.jpg", IMG+"p17.jpg"],
    title:{ ru:"Замер лесоматериалов (AI)", en:"Timber Measurement App (AI)" },
    desc:{
      ru:"Мобильное приложение для автоматического обмера штабелей и лесовозов по фотографии: ИИ-распознавание брёвен, подсчёт и аналитика.",
      en:"Mobile app for automatic measurement of timber stacks and log trucks from a photo: AI log detection, counting and analytics."
    },
    tags:["Android","iOS","Computer Vision","AI"]
  },
  {
    id:51, cat:"mobile",
    img:[cover(51), IMG+"p10.jpg", IMG+"p14.jpg", IMG+"p12.jpg", IMG+"p13.jpg", IMG+"p11.jpg"],
    title:{ ru:"GPS-трекер и навигация", en:"GPS Tracker & Navigation" },
    desc:{
      ru:"Мобильный навигатор-трекер: запись треков, спидометр и компас, пользовательские точки на карте и голосовое сопровождение.",
      en:"A mobile tracker-navigator: track recording, speedometer & compass, custom map markers and voice guidance."
    },
    tags:["Android","iOS","Geolocation","Maps"]
  },
  {
    id:52, cat:"mobile",
    img:[cover(52), IMG+"p52.jpg"],
    title:{ ru:"Мой НовГУ", en:"My NovSU" },
    desc:{
      ru:"Официальное мобильное приложение Новгородского университета для студентов и преподавателей: расписание, оценки, схемы корпусов и навигатор по кампусу, университетские сервисы. Опубликовано в Google Play.",
      en:"Official mobile app of a state university for students and staff: schedule, grades, building maps and a campus navigator, plus university services. Published on Google Play."
    },
    tags:["Android","iOS","University","Navigation"]
  },
  {
    id:53, cat:"mobile",
    img:[cover(53), IMG+"p38.jpg"],
    title:{ ru:"Hyper-casual раннер", en:"Hyper-casual Runner" },
    desc:{
      ru:"Мобильная аркада-раннер с внутриигровыми покупками, подписками и серверной валидацией транзакций (ЮKassa, Firebase Functions).",
      en:"A mobile runner arcade with in-app purchases, subscriptions and server-side transaction validation (YooKassa, Firebase Functions)."
    },
    tags:["Unity","IAP","Firebase","Mobile"]
  },

  /* ---------- MOBILE UI (Flutter concepts) ---------- */
  {
    id:54, cat:"mobile",
    img:[cover(54), IMG+"p56.jpg"],
    title:{ ru:"Доставка еды — экран каталога", en:"Food Delivery — Catalog Screen" },
    desc:{
      ru:"Экран доставки еды на Flutter: адрес и время доставки, поиск, круглые категории, баннер ресторана с рейтингом и временем, список блюд с быстрым добавлением и липкая кнопка корзины.",
      en:"A Flutter food-delivery screen: delivery address and ETA, search, round category icons, a restaurant banner with rating and time, a dish list with quick add and a sticky cart button."
    },
    tags:["Flutter","Material 3","UI/UX","Mobile"]
  },
  {
    id:55, cat:"mobile",
    img:[cover(55), IMG+"p57.jpg"],
    title:{ ru:"Погода — прогноз и детали", en:"Weather — Forecast Screen" },
    desc:{
      ru:"Погодный экран на Flutter: текущая температура с ощущаемой, почасовой ряд с иконками, недельный прогноз с диапазонами температур и плитки деталей — ветер, влажность, УФ-индекс.",
      en:"A Flutter weather screen: current and feels-like temperature, an hourly strip with icons, a weekly forecast with temperature ranges and detail tiles — wind, humidity, UV index."
    },
    tags:["Flutter","Material 3","UI/UX","Mobile"]
  },
  {
    id:56, cat:"mobile",
    img:[cover(56), IMG+"p58.jpg"],
    title:{ ru:"Фитнес-трекер — сводка дня", en:"Fitness Tracker — Daily Summary" },
    desc:{
      ru:"Тёмная тема трекера активности: кольца целей по калориям, шагам и минутам, недельный график шагов, карточки пульса со спарклайном и сна с прогрессом к норме.",
      en:"A dark-theme activity tracker: goal rings for calories, steps and minutes, a weekly steps chart, a heart-rate card with a sparkline and a sleep card with progress to target."
    },
    tags:["Flutter","Dark UI","Charts","Mobile"]
  },
  {
    id:57, cat:"mobile",
    img:[cover(57), IMG+"p59.jpg"],
    title:{ ru:"Такси — выбор тарифа", en:"Ride Hailing — Tariff Selection" },
    desc:{
      ru:"Экран заказа такси: стилизованная карта с маршрутом, пинами и машиной в пути, карточка адресов «откуда-куда», шторка с тарифами, способом оплаты и кнопкой заказа.",
      en:"A ride-hailing screen: a stylised map with the route, pins and a car en route, a from-to address card, and a bottom sheet with tariffs, payment method and the order button."
    },
    tags:["Flutter","Maps","UI/UX","Mobile"]
  },
  {
    id:58, cat:"mobile",
    img:[cover(58), IMG+"p60.jpg"],
    title:{ ru:"ЖКХ — оплата газа и счётчик", en:"Utilities — Gas Bill & Meter" },
    desc:{
      ru:"Приложение поставщика газа: сумма к оплате со сроком, кнопка оплаты и квитанция, передача показаний счётчика по разрядам и график потребления по месяцам.",
      en:"A gas utility app: the amount due with its deadline, a pay button and receipt link, digit-by-digit meter reading submission and a monthly consumption chart."
    },
    tags:["Flutter","Fintech","UI/UX","Mobile"]
  },
  {
    id:59, cat:"mobile",
    img:[cover(59), IMG+"p61.jpg"],
    title:{ ru:"Медитация и сон — плеер", en:"Meditation & Sleep — Player" },
    desc:{
      ru:"Концепт плеера для медитаций: ночной горный пейзаж во весь экран, минимальные элементы управления и дорожка воспроизведения — интерфейс не отвлекает от звука.",
      en:"A meditation player concept: a full-screen night mountain scene, minimal transport controls and a progress track — an interface that stays out of the way of the audio."
    },
    tags:["UI/UX","Concept","Audio","Mobile"]
  },

  /* ---------- WEB / BACKEND ---------- */
  {
    id:60, cat:"web",
    img:[cover(60), IMG+"p48.jpg", IMG+"p47.jpg"],
    title:{ ru:"Платформа обучения", en:"Learning Platform" },
    desc:{
      ru:"Серверная часть и веб-админка для VR-платформы обучения (Immersive Learning): библиотека сценариев, настройка этапов, роли и права, запуск и мониторинг сессий, подключение клиентов к серверу.",
      en:"Backend and web admin panel for a VR learning platform (Immersive Learning): scenario library, stage configuration, roles & permissions, session launch and monitoring, and client-to-server connection."
    },
    tags:["Backend","REST API","Admin Panel","WebSockets"]
  },
  {
    id:61, cat:"web",
    img:[cover(61), IMG+"p46.jpg"],
    title:{ ru:"E-commerce платформа (веб)", en:"E-commerce Platform (web)" },
    desc:{
      ru:"Интернет-магазин: каталог с фильтрами и категориями, карточки товаров, корзина и оформление заказа — разработка фронтенда и серверной части.",
      en:"An online store: a filterable catalog with categories, product cards, cart and checkout — front-end and back-end development."
    },
    tags:["Web","Frontend","Backend","E-commerce"]
  },

  /* ---------- DEV TOOLS ---------- */
  {
    id:62, cat:"tools",
    img:[cover(62), IMG+"p53.jpg"],
    title:{ ru:"NexusBuild", en:"NexusBuild" },
    desc:{
      ru:"Кастомный инструмент для движка: автоматизация сборок и профилирование производительности — дашборд статусов, профили сборки под платформы, метрики (время сборки, размер ассетов, оптимизация) и подробный лог.",
      en:"A custom engine tool for build automation and performance profiling — a status dashboard, per-platform build profiles, metrics (build time, asset size, optimisation) and a detailed log."
    },
    tags:["Unity","Editor Tooling","Profiling","CI/CD"]
  },
  {
    id:63, cat:"tools",
    img:[cover(63), IMG+"p55.jpg"],
    title:{ ru:"Прошивки для автомобилей", en:"Automotive Firmware" },
    desc:{
      ru:"Разработка прошивок для автомобилей: кастомный бортовой интерфейс и навигация на большом сенсорном дисплее, низкоуровневая интеграция с системами автомобиля.",
      en:"Automotive firmware development: a custom in-car interface and navigation on a large touchscreen, with low-level integration into vehicle systems."
    },
    tags:["C / C++","Firmware","Automotive","Embedded"]
  },

  /* New projects and live demos */
  {
    id:64, cat:"training",
    img:[cover(64)],
    title:{ ru:"Медицинский центр в VR", en:"Medical Center VR" },
    desc:{
      ru:"Виртуальная клиника для обучения персонала. Можно пройти по отделениям, изучить оборудование и увидеть в работе томограф.",
      en:"A virtual clinic for staff training. Walk through departments, examine diagnostic equipment and watch the scanner in operation."
    },
    tags:["Unity","VR","Simulation"]
  },
  {
    id:66, cat:"game",
    img:[cover(66)],
    title:{ ru:"Бросай и сливай · 2048", en:"Drop & Merge 2048" },
    desc:{
      ru:"Трёхмерная головоломка. Игрок направляет куб на дорожку, где два одинаковых числа складываются в одно.",
      en:"A 3D puzzle. Aim a cube down the lane to combine it with another cube of the same value."
    },
    tags:["Unity","3D","Merge","Mobile"]
  },
  {
    id:67, cat:"mobile",
    img:[cover(67)],
    title:{ ru:"Мобильный банк", en:"Mobile Banking" },
    desc:{
      ru:"Концепт главного экрана банка. Баланс и быстрые переводы расположены над списком счетов и историей операций.",
      en:"A mobile banking concept that puts balance and transfers above accounts and transaction history."
    },
    tags:["Mobile","UI/UX","Fintech","Concept"]
  },
  {
    id:75, cat:"game", thumbnail:"assets/img/preview/raid-501-keyart-small.webp",
    img:["assets/img/preview/raid-501-keyart.webp", "assets/media/raid-501/water-crossing.webp", "assets/media/raid-501/night-canyon.webp", "assets/media/raid-501/pass-ship.webp", "assets/media/raid-501/pass-plane.webp", "assets/media/raid-501/pass-radar.webp", "assets/media/raid-501/pass-fort.webp", "assets/media/raid-501/pass-rail.webp", "assets/media/raid-501/jump.webp", "assets/media/raid-501/canyon-front.webp", "assets/media/raid-501/cockpit-ui.webp"],
    video:"assets/media/raid-501/gameplay.mp4", videoPoster:"assets/img/preview/raid-501-keyart.webp",
    title:{ ru:"RAID 501 · Dakar", en:"RAID 501 · Dakar" },
    desc:{
      ru:"Браузерный ралли-симулятор с физикой грузовика, процедурным пустынным ландшафтом, соперниками и заездами по дюнам.",
      en:"A browser rally simulator with truck physics, procedural desert terrain, rivals and dune driving."
    },
    tags:["Three.js","TypeScript","WebGL","Physics","Racing"]
  },
  {
    id:68, cat:"game",
    img:[cover(68)+"?v=e4692be"],
    title:{ ru:"Echo Tides", en:"Echo Tides" },
    desc:{
      ru:"Концепт ритм-игры под водой. Две медузы откликаются на музыку, а шкала внизу показывает, насколько точно игрок попадает в такт.",
      en:"An underwater rhythm game concept. Two jellyfish react to the music, with a sync meter tracking the beat."
    },
    tags:["Concept","Rhythm","Game UI"]
  },
  {
    id:69, cat:"game",
    img:[cover(69)],
    title:{ ru:"Hive & Harvest", en:"Hive & Harvest" },
    desc:{
      ru:"Концепт стратегии о защите улья. Игрок расставляет цветы на сотах и распределяет мёд между волнами противников.",
      en:"A hive defense concept. Place flowers on a honeycomb and manage honey between waves of enemies."
    },
    tags:["Concept","Strategy","Tower Defense"]
  },
  {
    id:70, cat:"game",
    img:[cover(70)],
    title:{ ru:"Lunar Freight", en:"Lunar Freight" },
    desc:{
      ru:"Концепт аркады о доставке грузов на Луне. На неровной трассе нужно удерживать ровер в равновесии и беречь заряд батареи.",
      en:"An arcade concept about lunar deliveries. Balance the rover over rough terrain and conserve battery power."
    },
    tags:["Concept","Driving","Physics"]
  },
  {
    id:71, cat:"game",
    img:[cover(71)],
    title:{ ru:"Rotor Reef", en:"Rotor Reef" },
    desc:{
      ru:"Концепт арены на тропическом рифе. Два пилота на катерах борются за энергию, обходят водовороты и отбиваются от крабов.",
      en:"A tropical arena concept. Two hovercraft pilots compete for energy while dodging whirlpools and crabs."
    },
    tags:["Concept","Arcade","Multiplayer"]
  },
  {
    id:72, cat:"game",
    img:[cover(72)],
    title:{ ru:"LOOP Arena", en:"LOOP Arena" },
    desc:{
      ru:"Концепция VR-арены со свободным перемещением. В одной игровой зоне сменяются цифровой лабиринт, аркада и командный квест.",
      en:"A free-roam VR arena concept combining a digital maze, an arcade challenge and a team quest in one play space."
    },
    tags:["Unity","VR","Free-roam","Concept"]
  },
  {
    id:0, cat:"web",
    img:[cover(0)],
    drive:"1MAQLDMcLoaqKccRDx_ChzHnt1uDAXtGD",
    title:{ ru:"NEXA · ERP и 3D-карта", en:"NEXA · ERP and 3D map" },
    desc:{
      ru:"Видеодемонстрация ERP-системы с интерактивной картой предприятия. Из общей схемы можно перейти к цеху, посмотреть отчёты и задать вопрос ИИ-ассистенту. Данные в демо условные.",
      en:"An ERP demo with an interactive industrial map. Navigate to a workshop, inspect reports and ask the AI assistant a question. The video uses sample data."
    },
    tags:["Web","ERP","3D","AI"]
  },
  {
    id:74, cat:"game",
    img:[cover(74), PREVIEW+"fruit-round.webp", PREVIEW+"fruit-merge.webp", PREVIEW+"fruit-wave.webp"],
    demo:"fruit-merge/?playable",
    play:"fruit-merge/",
    video:"fruit-merge/gameplay.mp4",
    repo:"https://github.com/sergeychaliy2/sergeychaliy2.github.io/tree/main/fruit-merge",
    title:{ ru:"Fruit Merge", en:"Fruit Merge" },
    desc:{
      ru:"Соединяйте одинаковые фрукты, чтобы собрать арбуз. В плейбле пять бросков, в полной игре есть сохранения.",
      en:"Merge matching fruit to make a watermelon. Try five drops in the playable or continue a saved round in the full game."
    },
    tags:["HTML5","Canvas","JavaScript","AI Game Builder"]
  },
  {
    id:"slice", cat:"game",
    img:[PREVIEW+"neural-slice-action.webp", PREVIEW+"neural-slice.webp"],
    play:"play.html",
    repo:"https://github.com/sergeychaliy2/sergeychaliy2.github.io/tree/main/assets/js/game",
    title:{ ru:"Neural Slice", en:"Neural Slice" },
    desc:{
      ru:"Браузерная аркада. Разрезайте светящиеся узлы свайпом, собирайте комбо и обходите красные ловушки. Управление работает пальцем и мышью.",
      en:"Swipe through glowing nodes, chain combos and avoid red traps. A browser arcade game with touch and mouse controls."
    },
    tags:["HTML5","JavaScript","Canvas","Arcade"]
  },
  ...MOBILE_CONCEPTS
];
