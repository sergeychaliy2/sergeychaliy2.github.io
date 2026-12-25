'use strict';

// Игровые координаты независимы от DPR, ориентации и размеров окна.
const FIELD = Object.freeze({ width: 440, height: 500, line: 79, launchY: 39, grace: 2.4 });
const STEP = 1 / 120;
const FRUITS = [
  ['berry', 'Черника', 17], ['cherry', 'Вишня', 22], ['strawberry', 'Клубника', 28],
  ['plum', 'Слива', 34], ['lemon', 'Лимон', 41], ['orange', 'Апельсин', 50],
  ['peach', 'Персик', 61], ['apple', 'Яблоко', 74], ['melon', 'Арбуз', 89]
].map(([key, name, radius]) => Object.freeze({ key, name, radius }));
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const LAST = FRUITS.length - 1;
const DROP_DELAY = 0.46;
const GRAVITY = 1460;
const SOLVER_PASSES = 6;
const SPAWN_TYPES = 4;
const MAX_CHAIN = 8;
const STAR_STEP = 500;

class Fruit {
  constructor(type, x, y, landed = false) {
    this.type = type;
    this.previousX = this.x = x;
    this.previousY = this.y = y;
    this.r = FRUITS[type].radius;
    this.invMass = 1 / (this.r * this.r);
    this.vx = this.vy = this.spin = this.angle = this.pop = 0;
    this.landed = landed;
  }
}

class Orchard {
  constructor(onMerge, onImpact, random = Math.random) {
    this.onMerge = onMerge;
    this.onImpact = onImpact;
    this.random = random;
    this.balls = [];
    this.reset();
  }

  reset() {
    this.balls.length = 0;
    this.score = this.merges = this.chain = this.maxChain = this.melons = 0;
    this.cooldown = this.danger = this.chainTime = this.rest = 0;
    this.sleeping = this.ended = false;
    this.aim = FIELD.width / 2;
    this.current = 2;
    this.next = 0;
    this.bestFruit = 0;
    this.bag = [];
    // Стартовая раскладка даёт возможность сразу собрать пару по центру.
    for (const [type, x, y] of [[0, 29, 455], [3, 92, 420], [4, 156, 415],
        [2, 220, 395], [5, 299, 397], [1, 383, 423], [0, 420, 444], [1, 119, 342]]) {
      this.balls.push(new Fruit(type, x, y));
    }
  }

  drawFromBag() {
    if (!this.bag.length) {
      for (let i = 0; i < SPAWN_TYPES; i++) this.bag.push(i,i);
    }
    const i = Math.floor(this.random() * this.bag.length);
    const type = this.bag[i];
    this.bag[i] = this.bag[this.bag.length - 1];
    this.bag.pop();
    return type;
  }

  setAim(x) {
    const r = FRUITS[this.current].radius;
    this.aim = clamp(x, r + 1, FIELD.width - r - 1);
  }

  get ready() {
    if (this.ended || this.cooldown > 0) return false;
    const r = FRUITS[this.current].radius;
    for (const b of this.balls) {
      if (b.y - b.r > FIELD.launchY + r) continue;
      if ((this.aim - b.x) ** 2 + (FIELD.launchY - b.y) ** 2 < (r + b.r) ** 2) return false;
    }
    return true;
  }

  drop() {
    if (!this.ready) return false;
    const b = new Fruit(this.current, this.aim, FIELD.launchY);
    b.vy = 45;
    this.balls.push(b);
    this.current = this.next;
    this.next = this.drawFromBag();
    this.setAim(this.aim);
    this.cooldown = DROP_DELAY;
    this.rest = 0;
    this.sleeping = false;
    return true;
  }

  fuse(i, j) {
    const a = this.balls[i], b = this.balls[j];
    const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    const level = a.type + 1;
    this.balls.splice(j, 1);
    // Два арбуза освобождают место для продолжения партии.
    if (level > LAST) this.balls.splice(i, 1);
    else {
      const c = new Fruit(level, x, y, true);
      c.vx = (a.vx + b.vx) * 0.34;
      c.vy = Math.min(-52, (a.vy + b.vy) * 0.25);
      c.spin = (a.spin + b.spin) * 0.45;
      c.pop = 0.27;
      this.balls[i] = c;
      this.confine(c);
      if (level === LAST) this.melons++;
    }
    this.bestFruit = Math.max(this.bestFruit, Math.min(LAST, level));
    this.merges++;
    this.chain = this.chainTime > 0 ? Math.min(MAX_CHAIN, this.chain + 1) : 1;
    this.chainTime = 0.98;
    this.maxChain = Math.max(this.maxChain, this.chain);
    const reward = 5 * (1 << level) * this.chain;
    const star = Math.floor(this.score / STAR_STEP) < Math.floor((this.score + reward) / STAR_STEP);
    this.score += reward;
    this.onMerge(x, y, level, reward, this.chain, star);
  }

  confine(b) {
    if (b.x < b.r || b.x > FIELD.width - b.r) {
      b.x = clamp(b.x, b.r, FIELD.width - b.r);
      if ((b.x < FIELD.width / 2) === (b.vx < 0)) b.vx *= -0.29;
    }
    if (b.y < b.r) {
      b.y = b.r;
      b.vy = Math.max(0, b.vy);
    }
    if (b.y >= FIELD.height - b.r) {
      b.landed = true;
      b.y = FIELD.height - b.r;
      if (b.vy > 190) this.onImpact(b.vy);
      if (b.vy > 0) b.vy = b.vy < 70 ? 0 : -0.22 * b.vy;
      const slide = (b.vx - b.spin * b.r) / 3;
      b.vx = (b.vx - slide) * 0.977;
      b.spin = (b.spin + 2 * slide / b.r) * 0.977;
    }
  }

  // Круглые тела. Нормальный импульс гасит удар, касательный раскручивает оба плода.
  collide(a, b, dx, dy, d2, radius) {
    const d = Math.sqrt(d2);
    const nx = d ? dx / d : 1, ny = d ? dy / d : 0;
    const sum = a.invMass + b.invMass;
    const shift = (radius - d) * 0.86 / sum;
    a.x -= nx * shift * a.invMass;
    a.y -= ny * shift * a.invMass;
    b.x += nx * shift * b.invMass;
    b.y += ny * shift * b.invMass;
    const vx = b.vx - a.vx, vy = b.vy - a.vy;
    const speed = nx * vx + ny * vy;
    if (speed >= 0) return;
    if (speed < -230) this.onImpact(-speed);
    const normal = -speed * (speed < -90 ? 1.19 : 1) / sum;
    const drift = -ny * vx + nx * vy - a.spin * a.r - b.spin * b.r;
    const friction = clamp(-drift / (3 * sum), -0.26 * normal, 0.26 * normal);
    const ix = nx * normal - ny * friction, iy = ny * normal + nx * friction;
    a.vx -= ix * a.invMass;
    a.vy -= iy * a.invMass;
    b.vx += ix * b.invMass;
    b.vy += iy * b.invMass;
    a.spin -= 2 * friction * a.invMass / a.r;
    b.spin -= 2 * friction * b.invMass / b.r;
  }

  solve() {
    const list = this.balls;
    // Отсортированные по левой границе круги позволяют отсечь дальние пары.
    for (let i = 1; i < list.length; i++) {
      const b = list[i], left = b.x - b.r;
      let j = i;
      while (j && list[j-1].x - list[j-1].r > left) {
        list[j] = list[j-1];
        j--;
      }
      list[j] = b;
    }
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j], r = a.r + b.r, dx = b.x - a.x;
        if (dx >= r) break;
        const dy = b.y - a.y;
        if (Math.abs(dy) >= r) continue;
        const d2 = dx*dx + dy*dy;
        if (d2 >= r*r) continue;
        if (a.type === b.type) {
          this.fuse(i,j);
          // Новая геометрия может дать ещё одну пару на следующем проходе.
          break;
        }
        if (a.landed || b.landed) a.landed = b.landed = true;
        this.collide(a,b,dx,dy,d2,r);
      }
    }
    for (const b of list) this.confine(b);
  }

  step() {
    if (this.ended) return;
    this.cooldown = Math.max(0, this.cooldown - STEP);
    this.chainTime = Math.max(0, this.chainTime - STEP);
    if (!this.sleeping) {
      for (const b of this.balls) {
        b.previousX = b.x;
        b.previousY = b.y;
        b.vy = Math.min(1150, b.vy + GRAVITY * STEP);
        b.x += b.vx * STEP;
        b.y += b.vy * STEP;
        b.spin *= 0.986;
        b.angle += b.spin * STEP;
        b.pop = Math.max(0, b.pop - STEP);
      }
      for (let i = 0; i < SOLVER_PASSES; i++) this.solve();
      let settled = true;
      for (const b of this.balls) {
        // В стопке встречные импульсы могут остаться при фактически нулевом смещении.
        if (!b.landed || b.pop || Math.abs(b.x-b.previousX) > 0.032 || Math.abs(b.y-b.previousY) > 0.032) {
          settled = false;
          break;
        }
      }
      this.rest = settled ? this.rest + STEP : 0;
      if (this.rest > 0.48) {
        this.sleeping = true;
        for (const b of this.balls) b.vx = b.vy = b.spin = 0;
      }
    }
    let full = false;
    for (const b of this.balls) {
      if (b.landed && b.y - b.r < FIELD.line) { full = true; break; }
    }
    this.danger = full ? this.danger + STEP : 0;
    this.ended = this.danger >= FIELD.grace;
  }

  snapshot() {
    const { score, merges, chain, maxChain, melons, cooldown, danger, chainTime,
      aim, current, next, bestFruit, bag, balls } = this;
    return { score, merges, chain, maxChain, melons, cooldown, danger, chainTime,
      aim, current, next, bestFruit, bag, balls };
  }

  restore(data) {
    const validType = x => Number.isInteger(x) && x >= 0 && x < SPAWN_TYPES;
    if (!data || !validType(data.current) || !validType(data.next) ||
        !Array.isArray(data.bag) || data.bag.length > SPAWN_TYPES * 2 || !data.bag.every(validType) ||
        !Array.isArray(data.balls) || data.balls.length > 200 ||
        !['score','merges','chain','maxChain','melons','bestFruit'].every(k => Number.isSafeInteger(data[k]) && data[k] >= 0) ||
        data.bestFruit > LAST || ![data.aim,data.danger,data.chainTime,data.cooldown].every(Number.isFinite)) return false;
    const bodies = [];
    for (const v of data.balls) {
      if (!v || !Number.isInteger(v.type) || !FRUITS[v.type] ||
         ![v.x,v.y,v.vx,v.vy,v.angle,v.spin].every(n => Number.isFinite(n) && Math.abs(n)<10000)) return false;
      const b = new Fruit(v.type,v.x,v.y,Boolean(v.landed));
      b.vx = v.vx; b.vy = v.vy; b.angle = v.angle; b.spin = v.spin;
      bodies.push(b);
    }
    this.reset();
    for (const key of ['score','merges','chain','maxChain','melons','current','next','bestFruit']) this[key] = data[key];
    this.danger = clamp(data.danger, 0, FIELD.grace);
    this.cooldown = clamp(data.cooldown, 0, DROP_DELAY);
    this.chainTime = clamp(data.chainTime, 0, 1);
    this.balls = bodies;
    this.bag = data.bag.slice();
    this.setAim(data.aim);
    return true;
  }
}
