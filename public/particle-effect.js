/*
 * 파티클 효과 (particle-effect.js)
 * 꽃잎 / 픽셀 스파클 / 픽셀 파티클 중에서 골라 쓸 수 있어요.
 * ------------------------------------------------------------
 * 이 파일은 한 번만 업로드하면 됩니다. 설정은 HTML에서 바꿔요.
 *
 * [티스토리 적용 방법]
 *   1. 관리자 → 꾸미기 → 스킨 편집 → html 편집 → [파일업로드] 탭에서
 *      이 파일(particle-effect.js)을 업로드합니다.
 *   2. [HTML] 탭에서 </body> 바로 앞에 아래 내용을 붙여넣고 적용합니다.
 *      (바꾸고 싶지 않은 줄은 지워도 돼요. 지운 항목은 기본값으로 동작해요.)
 *
 *   <script>
 *     var PARTICLE_SETTINGS = {
 *       shape: 'petal',                  // 'petal' 꽃잎 / 'sparkle' 픽셀 스파클 / 'pixel' 픽셀 파티클 / 'mix' 스파클+파티클 / 'trail' 유성우 / 'snow' 눈송이
 *       count: 20,                       // 개수
 *       speed: 0.6,                      // 떨어지는 속도
 *       size: [3, 7],                    // 크기 [가장 작게, 가장 크게]
 *                                        //   꽃잎: 꽃잎 크기 / 스파클·파티클: 픽셀 한 칸 크기 / 유성우·눈송이: 픽셀 한 칸 크기
 *                                        //   숫자 하나(예: 2)만 적으면 모두 같은 크기
 *       direction: 'down',               // 'down' 위→아래로 떨어짐 / 'up' 아래→위로 올라감 (스파클, 파티클일 때만)
 *       colors: ['#fff3b0', '#ffeaa0', '#ffd93d', '#ffe066', '#ffd27f', '#f7c46c'], // 색
 *       layer: -1,                       // -1 = 글·위젯 아래 / 9999 = 화면 맨 앞
 *       shade: true                      // 꽃잎 끝이 은은하게 밝아지는 효과 (꽃잎일 때만)
 *     };
 *   </script>
 *   <script src="./images/particle-effect.js"></script>
 *
 * [다른 사이트(라공 등)] 마지막 줄의 경로만 파일을 올린 위치로 바꾸세요.
 *   예: <script src="/js/particle-effect.js"></script>
 *
 * [주의]
 *   - 항목 사이에는 쉼표(,)를 넣고, 마지막 항목 뒤에는 넣지 않아요.
 *   - 글자 값('petal', 색 코드 등)은 따옴표('')로 감싸요.
 *   - 잘못 적은 항목은 자동으로 기본값이 적용돼요.
 *   - 예전 버전의 PETAL_SETTINGS 이름도 그대로 쓸 수 있어요.
 * ------------------------------------------------------------
 */
(function () {
  // ===== 기본값 (HTML에 설정이 없거나 잘못 적혔을 때 사용) =====
  var DEFAULTS = {
    shape: 'petal',
    count: 20,
    speed: 0.6,
    size: [3, 7],     // 꽃잎 기본 크기
    pixel: [1, 1],    // 스파클·파티클 기본 크기 (픽셀 한 칸)
    meteor: [2, 2],   // 유성우 기본 픽셀 크기
    direction: 'down',
    colors: ['#fff3b0', '#ffeaa0', '#ffd93d', '#ffe066', '#ffd27f', '#f7c46c'],
    layer: -1,
    shade: true
  };
  // ============================================================

  // ===== 픽셀 패턴 ('#' = 칠하는 칸, '.' = 빈칸) =====
  // weight: 숫자가 클수록 자주 나와요
  var SPARKLES = [
    { weight: 1, rows: [            // 8방향 별 (11칸)
      '#.........#',
      '.#...#...#.',
      '..#..#..#..',
      '...#.#.#...',
      '....###....',
      '.####.####.',
      '....###....',
      '...#.#.#...',
      '..#..#..#..',
      '.#...#...#.',
      '#.........#'
    ]},
    { weight: 1, rows: [            // 빛 반짝이 (9칸)
      '....#....',
      '....#....',
      '....#....',
      '...###...',
      '#########',
      '...###...',
      '....#....',
      '....#....',
      '....#....'
    ]},
    { weight: 2, rows: [            // 4방향 별 (7칸)
      '...#...',
      '...#...',
      '..#.#..',
      '##...##',
      '..#.#..',
      '...#...',
      '...#...'
    ]},
    { weight: 2, rows: [            // 점선 십자 (5칸)
      '..#..',
      '.....',
      '#.#.#',
      '.....',
      '..#..'
    ]},
    { weight: 2, rows: [            // X자 반짝이 (5칸)
      '#...#',
      '.#.#.',
      '..#..',
      '.#.#.',
      '#...#'
    ]},
    { weight: 3, rows: [            // 작은 십자 (3칸)
      '.#.',
      '###',
      '.#.'
    ]}
  ];

  var PIXELS = [
    { weight: 1, rows: [            // 큰 원 (15칸)
      '.....#####.....',
      '...##.....##...',
      '..#.........#..',
      '.#...........#.',
      '.#...........#.',
      '#.............#',
      '#.............#',
      '#.............#',
      '#.............#',
      '#.............#',
      '.#...........#.',
      '.#...........#.',
      '..#.........#..',
      '...##.....##...',
      '.....#####.....'
    ]},
    { weight: 2, rows: [            // 중간 원 (7칸)
      '..###..',
      '.#...#.',
      '#.....#',
      '#.....#',
      '#.....#',
      '.#...#.',
      '..###..'
    ]},
    { weight: 2, rows: [            // 작은 원 (5칸)
      '.###.',
      '#...#',
      '#...#',
      '#...#',
      '.###.'
    ]},
    { weight: 2, rows: [            // 꽉 찬 다이아몬드 (5칸)
      '..#..',
      '.###.',
      '#####',
      '.###.',
      '..#..'
    ]},
    { weight: 3, rows: [            // 네모 점 (2칸)
      '##',
      '##'
    ]},
    { weight: 3, rows: [            // 점 (1칸)
      '#'
    ]}
  ];
  // ============================================================

  // 실수로 두 번 넣어도 한 번만 실행되게
  if (window.__particleEffectLoaded) return;
  window.__particleEffectLoaded = true;

  // 움직임 줄이기 설정을 켠 방문자에게는 표시하지 않음
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 패턴 글자를 칸 좌표로 바꿔 둠 (가운데 기준)
  function compile(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var rows = list[i].rows, cells = [];
      var cx = Math.floor((rows[0].length - 1) / 2), cy = Math.floor((rows.length - 1) / 2);
      for (var y = 0; y < rows.length; y++) {
        for (var x = 0; x < rows[y].length; x++) {
          if (rows[y].charAt(x) === '#') cells.push([x - cx, y - cy]);
        }
      }
      for (var k = 0; k < list[i].weight; k++) out.push(cells);
    }
    return out;
  }
  // ===== 눈송이 패턴 (15칸 눈송이는 보내주신 그림 그대로) =====
  var SNOWS = [
    { weight: 1, rows: [
      '.......###.......',
      '.#......#......#.',
      '..#.#...#...#.#..',
      '...#...###...#...',
      '..#.#...#...#.#..',
      '.....#..#..#.....',
      '......#####......',
      '#..#..#...#..#..#',
      '#######...#######',
      '#..#..#...#..#..#',
      '......#####......',
      '.....#..#..#.....',
      '..#.#...#...#.#..',
      '...#...###...#...',
      '..#.#...#...#.#..',
      '.#......#......#.',
      '.......###.......'
    ] },   // 큰 눈송이 (17칸, 보내주신 33칸 눈송이를 줄여 그림)
    { weight: 2, rows: [
      '.......#.......',
      '...#...#...#...',
      '...#..###..#...',
      '.###...#...###.',
      '....#..#..#....',
      '.....#.#.#.....',
      '..#...###...#..',
      '#######.#######',
      '..#...###...#..',
      '.....#.#.#.....',
      '....#..#..#....',
      '.###...#...###.',
      '...#..###..#...',
      '...#...#...#...',
      '.......#.......'
    ] },   // 눈송이 (15칸)
    { weight: 3, rows: ['#..#..#', '.#.#.#.', '..###..', '###.###', '..###..', '.#.#.#.', '#..#..#'] },   // 작은 눈송이 (7칸)
    { weight: 3, rows: ['#.#.#', '.###.', '##.##', '.###.', '#.#.#'] },   // 아주 작은 눈송이 (5칸)
    { weight: 4, rows: ['.#.', '###', '.#.'] },   // 눈 알갱이 (3칸)
    { weight: 6, rows: ['#'] }    // 눈 점 (1칸)
  ];

  var SPARKLE_CELLS = compile(SPARKLES);
  var PIXEL_CELLS = compile(PIXELS);
  var MIX_CELLS = SPARKLE_CELLS.concat(PIXEL_CELLS);
  var SNOW_CELLS = compile(SNOWS);

  // HTML의 설정을 읽고, 잘못된 값은 기본값으로 바꿈
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function isTrail(shape) { return shape === 'trail'; }
  function isArr(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function readSettings() {
    var src = window.PARTICLE_SETTINGS || window.PETAL_SETTINGS;
    var u = (typeof src === 'object' && src) || {};
    var s = {};

    var shapes = { petal: 1, sparkle: 1, pixel: 1, mix: 1, trail: 1, snow: 1 };
    var sh = (u.shape === 'meteor' || u.shape === 'trail1' || u.shape === 'trail2') ? 'trail' : u.shape;   // 예전 이름도 인식
    s.shape = typeof sh === 'string' && shapes[sh] ? sh : DEFAULTS.shape;
    s.count = isNum(u.count) && u.count >= 1 ? Math.min(Math.round(u.count), 300) : DEFAULTS.count;
    s.speed = isNum(u.speed) && u.speed > 0 ? u.speed : DEFAULTS.speed;

    s.direction = u.direction === 'up' ? 'up' : 'down';

    // 크기 읽기: [최소, 최대] 또는 숫자 하나
    function range(v) {
      if (isArr(v) && isNum(v[0]) && isNum(v[1]) && v[0] > 0 && v[1] >= v[0]) return [v[0], v[1]];
      if (isNum(v) && v > 0) return [v, v];
      return null;
    }
    function px(v) { return Math.max(1, Math.min(Math.round(v), 10)); }

    // 꽃잎 크기
    s.size = range(u.size) || DEFAULTS.size;

    // 스파클·파티클 크기: size를 픽셀 한 칸 크기로 사용
    // (예전 설정처럼 pixel 항목이 따로 있으면 그걸 먼저 사용)
    var pr = range(u.pixel) || (s.shape !== 'petal' && !isTrail(s.shape) ? range(u.size) : null);
    s.pixel = pr ? [px(pr[0]), px(pr[1])] : DEFAULTS.pixel;

    // 유성우 픽셀 한 칸 크기 (1~6)
    var mr = isTrail(s.shape) ? range(u.size) : null;
    function mw(v) { return Math.max(1, Math.min(Math.round(v), 6)); }
    s.meteor = mr ? [mw(mr[0]), mw(mr[1])] : DEFAULTS.meteor;

    var cols = [];
    if (isArr(u.colors)) {
      for (var i = 0; i < u.colors.length; i++) {
        if (typeof u.colors[i] === 'string' && u.colors[i].replace(/\s/g, '') !== '') cols.push(u.colors[i]);
      }
    } else if (typeof u.colors === 'string' && u.colors !== '') {  // 색을 하나만 적은 경우
      cols.push(u.colors);
    }
    s.colors = cols.length ? cols : DEFAULTS.colors;

    s.layer = isNum(u.layer) ? Math.round(u.layer) : DEFAULTS.layer;
    s.shade = typeof u.shade === 'boolean' ? u.shade : DEFAULTS.shade;
    return s;
  }

  // 꽃잎 모양 그리기: 아래쪽은 뾰족, 위쪽 끝은 살짝 갈라진 벚꽃잎 모양
  function petalPath(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, r);
    ctx.bezierCurveTo(-r * 0.95, r * 0.35, -r * 0.85, -r * 0.75, -r * 0.3, -r);
    ctx.quadraticCurveTo(-r * 0.12, -r * 0.95, 0, -r * 0.72);
    ctx.quadraticCurveTo(r * 0.12, -r * 0.95, r * 0.3, -r);
    ctx.bezierCurveTo(r * 0.85, -r * 0.75, r * 0.95, r * 0.35, 0, r);
    ctx.closePath();
  }

  function start() {
    var S = readSettings();
    var isPetal = S.shape === 'petal';
    var isMeteor = isTrail(S.shape);
    var isSnow = S.shape === 'snow';
    var goUp = !isPetal && !isMeteor && !isSnow && S.direction === 'up';   // 픽셀이 아래에서 위로 올라가는지
    var cellsList = S.shape === 'sparkle' ? SPARKLE_CELLS : S.shape === 'pixel' ? PIXEL_CELLS : isSnow ? SNOW_CELLS : MIX_CELLS;

    // 캔버스를 코드가 직접 만들어서 붙임
    var c = document.createElement('canvas');
    c.id = 'particle-effect-canvas';
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText =
      'position:fixed;top:0;left:0;width:100%;height:100%;' +
      'pointer-events:none;z-index:' + S.layer + ';';
    document.body.appendChild(c);

    var ctx = c.getContext('2d'), w, h, ps = [];
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);   // 고화질 화면에서도 선명하게
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    }

    function make(fromTop) {
      return {
        x: Math.random() * w,
        y: fromTop ? (goUp ? h + 30 : -30) : Math.random() * h,
        r: S.size[0] + Math.random() * (S.size[1] - S.size[0]),
        vy: (0.3 + Math.random()) * S.speed,
        sway: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.03,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.02 + Math.random() * 0.03,
        tw: Math.random() * Math.PI * 2,          // 반짝임 시작 시점
        twSpeed: 0.03 + Math.random() * 0.05,     // 반짝이는 속도
        unit: S.pixel[0] + Math.floor(Math.random() * (S.pixel[1] - S.pixel[0] + 1)),  // 이 반짝이의 픽셀 크기
        cells: cellsList[Math.floor(Math.random() * cellsList.length)],
        color: S.colors[Math.floor(Math.random() * S.colors.length)]
      };
    }

    // ===== 유성우 (도트 픽셀 스타일) =====
    // 머리 반짝이가 비스듬히 지나가며 작은 픽셀 반짝이를 흩뿌리고, 흩뿌린 반짝이는 깜빡이다 사라짐
    function toCells(rows) {
      var cells = [], cx = Math.floor((rows[0].length - 1) / 2), cy = Math.floor((rows.length - 1) / 2);
      for (var y = 0; y < rows.length; y++) for (var x = 0; x < rows[y].length; x++) if (rows[y].charAt(x) === '#') cells.push([x - cx, y - cy]);
      return cells;
    }
    var TRAIL_SETS = {
      // 유성우: 빛나는 별 · 4방향 별 · 십자 머리 + 점 · 작은 십자 · X자 반짝이
      trail: {
        heads: [
          ['...#...', '...#...', '..###..', '#######', '..###..', '...#...', '...#...'],  // 빛나는 별
          ['...#...', '...#...', '..#.#..', '##...##', '..#.#..', '...#...', '...#...'],  // 4방향 별
          ['..#..', '..#..', '#####', '..#..', '..#..']                                     // 십자
        ],
        bits: [['#'], ['#'], ['#'], ['.#.', '###', '.#.'], ['.#.', '###', '.#.'], ['#.#', '.#.', '#.#']]
      }
    };
    for (var tk in TRAIL_SETS) {
      TRAIL_SETS[tk].heads = TRAIL_SETS[tk].heads.map(toCells);
      TRAIL_SETS[tk].bits = TRAIL_SETS[tk].bits.map(toCells);
    }

    function makeMeteor(first) {
      var set = TRAIL_SETS.trail;
      var ang = (20 + Math.random() * 25) * Math.PI / 180;    // 내려오는 각도 (20~45도)
      var v = (3 + Math.random() * 3) * S.speed * 1.5;          // 지나가는 속도
      return {
        meteor: true,
        set: set,
        x: w * (0.2 + Math.random()),                             // 화면 오른쪽 위쪽에서 시작
        y: -h * 0.1 + Math.random() * h * 0.5,
        vx: -Math.cos(ang) * v, vy: Math.sin(ang) * v,            // 왼쪽 아래로 비스듬히
        unit: Math.round(S.meteor[0] + Math.random() * (S.meteor[1] - S.meteor[0])),  // 픽셀 한 칸 크기
        head: set.heads[Math.floor(Math.random() * set.heads.length)],
        tw: Math.random() * Math.PI * 2,
        life: 0, maxLife: Math.min(900, (350 + Math.random() * 400) / v),  // 머리가 보이는 시간: 느려도 같은 거리를 지나가도록
        dist: 0,                                                  // 마지막으로 흩뿌린 뒤 지나간 거리
        bits: [],                                                 // 흩뿌린 반짝이들
        wait: Math.floor(Math.random() * (first ? 240 : 180)) + (first ? 0 : 20),  // 나타나기 전 쉬는 시간
        color: S.colors[Math.floor(Math.random() * S.colors.length)]
      };
    }
    // 한 프레임 진행. 다 끝났으면 false
    function stepMeteor(p) {
      if (p.wait > 0) { p.wait--; return true; }
      var alive = p.life < p.maxLife && p.x > -40 && p.y < h + 40;
      if (alive) {
        p.x += p.vx; p.y += p.vy; p.life++; p.tw += 0.2;
        p.dist += Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (p.dist >= 7) {                                      // 일정 거리마다 반짝이 하나씩 흩뿌리기 (속도와 상관없이 같은 간격)
          p.dist = 0;
          var u = p.unit, spread = 6 * u;
          p.bits.push({
            x: p.x + (Math.random() - 0.5) * spread, y: p.y + (Math.random() - 0.5) * spread,
            cells: p.set.bits[Math.floor(Math.random() * p.set.bits.length)],
            age: 0, max: (30 + Math.random() * 40) * Math.min(2.5, Math.max(1, 0.6 / S.speed)),  // 느릴수록 조금 더 오래 남음
            tw: Math.random() * Math.PI * 2, twSpeed: 0.15 + Math.random() * 0.2,
            color: S.colors[Math.floor(Math.random() * S.colors.length)]
          });
        }
      }
      for (var k = p.bits.length - 1; k >= 0; k--) {
        var b = p.bits[k];
        b.age++; b.tw += b.twSpeed; b.y += 0.15 * S.speed;       // 살짝 가라앉으며
        if (b.age >= b.max) p.bits.splice(k, 1);
      }
      return alive || p.bits.length > 0;
    }
    function drawMeteor(p) {
      if (p.wait > 0) return;
      var u = p.unit;
      for (var k = 0; k < p.bits.length; k++) {                    // 흩뿌린 반짝이
        var b = p.bits[k], bx = Math.round(b.x / u), by = Math.round(b.y / u);
        ctx.globalAlpha = (1 - b.age / b.max) * (0.3 + 0.7 * Math.abs(Math.sin(b.tw)));
        ctx.fillStyle = b.color;
        for (var j = 0; j < b.cells.length; j++) ctx.fillRect((bx + b.cells[j][0]) * u, (by + b.cells[j][1]) * u, u, u);
      }
      if (p.life < p.maxLife) {                                    // 머리 반짝이
        var a = Math.min(1, p.life / 10, (p.maxLife - p.life) / 15);
        var hx = Math.round(p.x / u), hy = Math.round(p.y / u);
        ctx.globalAlpha = a * (0.7 + 0.3 * Math.abs(Math.sin(p.tw)));
        ctx.fillStyle = p.color;
        for (var i = 0; i < p.head.length; i++) ctx.fillRect((hx + p.head[i][0]) * u, (hy + p.head[i][1]) * u, u, u);
      }
      ctx.globalAlpha = 1;
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.cos(p.flip), 1);  // 앞뒤로 뒤집히며 팔랑이는 효과
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = p.color;
      petalPath(ctx, p.r);
      ctx.fill();
      if (S.shade) {                   // 끝으로 갈수록 은은하게 밝게
        var g = ctx.createLinearGradient(0, p.r, 0, -p.r);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.45, 'rgba(255,255,255,0)');
        g.addColorStop(1, 'rgba(255,255,255,0.45)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        petalPath(ctx, p.r);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawPixel(p) {
      var u = p.unit;
      var gx = Math.round(p.x / u) * u, gy = Math.round(p.y / u) * u;  // 칸에 맞춰 또각또각 움직임
      ctx.globalAlpha = isSnow ? 0.7 + 0.3 * Math.abs(Math.sin(p.tw * 0.4))   // 눈은 은은하게
                               : 0.35 + 0.65 * Math.abs(Math.sin(p.tw));   // 깜빡깜빡 반짝임
      ctx.fillStyle = p.color;
      for (var k = 0; k < p.cells.length; k++) {
        ctx.fillRect(gx + p.cells[k][0] * u, gy + p.cells[k][1] * u, u, u);
      }
      ctx.globalAlpha = 1;
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        if (isMeteor) {
          if (!stepMeteor(p)) { ps[i] = makeMeteor(false); continue; }   // 다 사라지면 쉬었다가 다시
          drawMeteor(p);
          continue;
        }
        if (isPetal) {
          p.y += p.vy;
          p.x += Math.sin(p.sway += 0.02) * 0.5;   // 살랑살랑 좌우로 흔들림
          p.rot += p.spin;
          p.flip += p.flipSpeed;
        } else {
          p.y += (goUp ? -p.vy : p.vy) * (isSnow ? 0.45 : 0.6);   // 픽셀은 조금 더 천천히, 눈은 더 천천히 (up이면 위로)
          p.x += Math.sin(p.sway += (isSnow ? 0.015 : 0.02)) * (isSnow ? 0.5 : 0.3);   // 눈은 크게 살랑살랑
          p.tw += p.twSpeed;
        }
        if (goUp ? p.y < -30 : p.y > h + (isSnow ? 20 * S.pixel[1] : 30)) ps[i] = p = make(true);   // 화면 밖으로 나가면 반대편에서 다시 시작
        if (isPetal) drawPetal(p); else drawPixel(p);
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    for (var i = 0; i < S.count; i++) ps.push(isMeteor ? makeMeteor(true) : make(false));
    draw();
  }

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
