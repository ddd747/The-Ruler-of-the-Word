// ========== 英雄池配置 ==========
const HERO_POOL = {
  '李诗双': {
    type: 'warrior',
    maxHp: 120,
    maxMp: 60,   // 战士 MP 少
    attack: 25,
    defense: 15,
    skills: [
      { name: '猛击', cost: 0, range: 1, effect: 'damage', power: 30 },
      { name: '冲锋', cost: 10, range: 3, effect: 'dash+damage', power: 20 },
      { name: '格挡', cost: 5, range: 0, effect: 'shield', value: 15 },
      null // 无第4技能
    ]
  },
  '李诗柳': {
    type: 'mage',
    maxHp: 90,
    maxMp: 120,  // 法师 MP 多
    attack: 32,
    defense: 8,
    skills: [
      { name: '火球术', cost: 10, range: 4, effect: 'damage', power: 35 },
      { name: '冰环', cost: 15, range: 2, effect: 'damage', power: 25, aoe: true },
      { name: '魔力护盾', cost: 8, range: 0, effect: 'shield', value: 20 },
      { name: '传送', cost: 20, range: 5, effect: 'teleport' }
    ]
  },
  '李华': {
    type: 'tank',
    maxHp: 140,
    maxMp: 70, 
    attack: 18,
    defense: 20,
    skills: [
      { name: '盾击', cost: 0, range: 1, effect: 'damage', power: 20 },
      { name: '嘲讽', cost: 10, range: 2, effect: 'taunt' },
      { name: '铁壁', cost: 15, range: 0, effect: 'shield', value: 30 },
      { name: '援护', cost: 12, range: 3, effect: 'heal', value: 25 } // 为队友加血（简化：给自己）
    ]
  },
  '小桥': {
    type: 'assassin',
    maxHp: 85,
    maxMp: 80,
    attack: 35,
    defense: 7,
    skills: [
      { name: '背刺', cost: 0, range: 1, effect: 'damage', power: 40 },
      { name: '烟雾弹', cost: 10, range: 3, effect: 'blind', duration: 1 },
      { name: '瞬步', cost: 8, range: 4, effect: 'dash' },
      null
    ]
  },
  '令狐白桃': {
    type: 'healer',
    maxHp: 100,
    maxMp: 100,
    attack: 15,
    defense: 12,
    skills: [
      { name: '治愈术', cost: 8, range: 3, effect: 'heal', value: 30 },
      { name: '群体恢复', cost: 20, range: 2, effect: 'heal', value: 20, aoe: true },
      { name: '净化', cost: 10, range: 3, effect: 'cleanse' }, // 解控（暂无状态，日志提示）
      { name: '圣光护盾', cost: 15, range: 0, effect: 'shield', value: 25 }
    ]
  },
  '仇佳惠': {
    type: 'archer',
    maxHp: 95,
    maxMp: 90,
    attack: 28,
    defense: 10,
    skills: [
      { name: '精准射击', cost: 0, range: 5, effect: 'damage', power: 30 },
      { name: '毒箭', cost: 12, range: 4, effect: 'damage', power: 20, dot: 2 }, // 持续伤害（简化：一次性）
      { name: '陷阱', cost: 15, range: 3, effect: 'root', duration: 1 }, // 定身（暂无行动禁用）
      { name: '翻滚', cost: 10, range: 0, effect: 'dash', distance: 2 } // 向后闪避
    ]
  },
  '恒瑛': {
    type: 'mage',
    maxHp: 88,
    maxMp: 120,
    attack: 34,
    defense: 9,
    skills: [
      { name: '寒冰箭', cost: 10, range: 4, effect: 'damage', power: 32 },
      { name: '暴风雪', cost: 18, range: 3, effect: 'damage', power: 22, aoe: true },
      { name: '冰甲', cost: 12, range: 0, effect: 'shield', value: 20 },
      { name: '冻结', cost: 20, range: 2, effect: 'stun', duration: 1 } // 眩晕（暂无）
    ]
  },
  '昔': {
    type: 'assassin',
    maxHp: 92,
    maxMp: 85,
    attack: 33,
    defense: 8,
    skills: [
      { name: '影袭', cost: 0, range: 1, effect: 'damage', power: 45 },
      { name: '分身', cost: 15, range: 0, effect: 'clone' }, // 制造幻象（简化：日志）
      { name: '暗影步', cost: 10, range: 5, effect: 'teleport' },
      null
    ]
  },
  '赵雅懿': {
    type: 'warrior',
    maxHp: 115,
    maxMp: 65,
    attack: 26,
    defense: 14,
    skills: [
      { name: '剑刃突进', cost: 0, range: 1, effect: 'damage', power: 28 },
      { name: '破甲斩', cost: 12, range: 1, effect: 'damage', power: 35, ignoreDef: true },
      { name: '旋风斩', cost: 15, range: 1, effect: 'damage', power: 20, aoe: true },
      null
    ]
  },
  '右檃括': {
    type: 'mage',
    maxHp: 82,
    maxMp: 130,
    attack: 36,
    defense: 7,
    skills: [
      { name: '雷击', cost: 12, range: 5, effect: 'damage', power: 38 },
      { name: '连锁闪电', cost: 18, range: 3, effect: 'damage', power: 20, aoe: true, targets: 3 },
      null,
      null
    ]
  },
};

// ========== Hero 类 ==========
class Hero {
  constructor(name) {
    const config = HERO_POOL[name];
    if (!config) throw new Error(`未知英雄: ${name}`);

    this.name = name;
    this.type = config.type;
    this.maxHp = config.maxHp;
    this.hp = config.maxHp;
    this.maxMp = config.maxMp;
    this.mp = config.maxMp;
    this.attack = config.attack;
    this.defense = config.defense;
    this.skills = config.skills || [];
    this.x = 0;
    this.y = 0;
    this.layer = 0; // 当前地图层级（用于 Q/E 跨层）
    this.gold = 1500;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  isAlive() {
    return this.hp > 0;
  }

  // 计算两点距离（曼哈顿 or 欧几里得？这里用欧氏取整）
  distanceTo(target) {
    const dx = this.x - target.x;
    const dy = this.y - target.y;
    return Math.floor(Math.sqrt(dx * dx + dy * dy));
  }

  // 检查目标是否在技能范围内
  isInSkillRange(skill, target) {
    if (skill.range === 0) return this === target; // 自身技能
    return this.distanceTo(target) <= skill.range;
  }
}

// ========== 游戏主控制器 ==========
const game = {
  state: 'mode',
  mode: null,
  mapSize: 10,
  obstacles: new Set(),
  player1: null,
  player2: null,
  currentPlayer: 'p1',
  skillUseCount: 0, // ✅ 新增：当前回合技能使用次数

    // 在 game 对象内新增方法：
useSkill(skillIndex) {
  if (this.state !== 'battle') return;
  const hero = this.getCurrentHero();
  const skill = hero.skills[skillIndex];
  if (!skill) {
    this.log("该技能未解锁！");
    return;
  }

  // ✅ 计算本次技能消耗 MP = 当前回合第几次使用 + 1
  const mpCost = this.skillUseCount + 1;
  if (hero.mp < mpCost) {
    this.log(`MP不足！释放技能需要 ${mpCost} 点 MP。`);
    return;
  }

  // 获取目标（目前只支持单体：对方玩家）
  const target = this.currentPlayer === 'p1' ? this.player2 : this.player1;
  if (!target || !target.isAlive()) {
    this.log("没有有效目标！");
    return;
  }

  if (!hero.isInSkillRange(skill, target)) {
    this.log(`超出技能范围（最大${skill.range}格）！`);
    return;
  }
 
  // ✅ 扣除 MP（先增加计数）
  this.skillUseCount++;
  hero.mp -= mpCost;

  // ===== 执行技能效果 =====
  let logMsg = `${hero.name} 使用 【${skill.name}】（消耗 ${mpCost} MP）`;

  switch (skill.effect) {
    case 'damage':
      const damage = Math.max(1, skill.power - target.defense);
      target.hp = Math.max(0, target.hp - damage);
      logMsg += ` 对 ${target.name} 造成 ${damage} 点伤害！`;
      break;

    case 'shield':
      // 暂存护盾（简化：直接加 HP 上限，不超过 maxHp）
      hero.hp = Math.min(hero.maxHp, hero.hp + skill.value);
      logMsg += ` 恢复 ${skill.value} 点生命！`;
      break;

    case 'dash':
      // 向目标方向冲刺（简化：直接传送到目标旁边）
      const dirX = Math.sign(target.x - hero.x);
      const dirY = Math.sign(target.y - hero.y);
      let nx = hero.x + dirX * Math.min(skill.range, Math.abs(target.x - hero.x));
      let ny = hero.y + dirY * Math.min(skill.range, Math.abs(target.y - hero.y));
      // 避免穿墙/撞人
      if (this.isValidPos(nx, ny) && !this.isObstacle(nx, ny) && !(nx === target.x && ny === target.y)) {
        hero.setPosition(nx, ny);
        logMsg += ` 冲向 (${nx}, ${ny})！`;
      }
      break;

    case 'teleport':
      // 随机传送到范围内空地（简化）
      const candidates = [];
      for (let dx = -skill.range; dx <= skill.range; dx++) {
        for (let dy = -skill.range; dy <= skill.range; dy++) {
          const x = hero.x + dx;
          const y = hero.y + dy;
          if (this.isValidPos(x, y) && !this.isObstacle(x, y) &&
              !(x === target.x && y === target.y)) {
            candidates.push([x, y]);
          }
        }
      }
      if (candidates.length > 0) {
        const [tx, ty] = candidates[Math.floor(Math.random() * candidates.length)];
        hero.setPosition(tx, ty);
        logMsg += ` 传送到 (${tx}, ${ty})！`;
      }
      break;

    default:
      logMsg += "（效果待实现）";
  }
  
  

  this.log(logMsg);
  this.renderMap();
  this.updateInfo();

  // 检查胜负
  if (!target.isAlive()) {
    this.log(`🎉 ${hero.name} 获胜！`);
    // 可加游戏结束逻辑
  }
},

  log(message) {
    const logEl = document.getElementById('log');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    logEl.innerHTML += `[${time}] ${message}\n`;
    logEl.scrollTop = logEl.scrollHeight;
  },

  showScreen(id) {
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  },

  startMode(mode) {
    this.mode = mode;
    if (mode === 'pvp') {
      this.showScreen('hero-select-p1');
      this.renderHeroList('p1');
    } else {
      // PVE / 故事模式：先选 P1，AI 自动配 P2
      this.showScreen('hero-select-p1');
      this.renderHeroList('p1');
    }
  },

  backToMode() {
    this.showScreen('mode-select');
  },

  renderHeroList(player) {
    const container = document.getElementById(`hero-list-${player}`);
    if (!container) return;
    container.innerHTML = '';
    for (const name in HERO_POOL) {
      const btn = document.createElement('button');
      btn.textContent = name;
      btn.onclick = () => this.selectHero(player, name);
      container.appendChild(btn);
    }
  },

  selectHero(player, name) {
    if (player === 'p1') {
      this.player1 = new Hero(name);
      this.log(`玩家1选择了：${name}`);
      if (this.mode === 'pvp') {
        this.showScreen('hero-select-p2');
        this.renderHeroList('p2');
      } else {
        // 单人模式：AI 使用随机英雄
        const names = Object.keys(HERO_POOL);
        const randomName = names[Math.floor(Math.random() * names.length)];
        this.player2 = new Hero(randomName);
        this.log(`AI 对手：${randomName}`);
        this.enterBattle();
      }
    } else if (player === 'p2') {
      this.player2 = new Hero(name);
      this.log(`玩家2选择了：${name}`);
      this.enterBattle();
    }
  },

  enterBattle() {
    this.state = 'battle';
    this.currentPlayer = 'p1';
    this.initMap();
    this.renderMap();
    this.updateInfo();
    this.showScreen('battle-screen');
    this.log("战斗开始！玩家1先行动。");
    this.renderSkillButtons();
  },

  initMap() {
    this.obstacles.clear();
    const start1 = [0, 0];
    const start2 = [9, 9];
    for (let i = 0; i < 18; i++) {
      let x, y;
      do {
        x = Math.floor(Math.random() * this.mapSize);
        y = Math.floor(Math.random() * this.mapSize);
      } while (
        (x === start1[0] && y === start1[1]) ||
        (x === start2[0] && y === start2[1]) ||
        this.obstacles.has(`${x},${y}`)
      );
      this.obstacles.add(`${x},${y}`);
    }
    this.player1.setPosition(...start1);
    this.player2.setPosition(...start2);
  },

  isObstacle(x, y) {
    return this.obstacles.has(`${x},${y}`);
  },

  isValidPos(x, y) {
    return x >= 0 && x < this.mapSize && y >= 0 && y < this.mapSize;
  },

  getCurrentHero() {
    return this.currentPlayer === 'p1' ? this.player1 : this.player2;
  },

  move(dir) {
    if (this.state !== 'battle') return;
    const hero = this.getCurrentHero();

    // ✅ 检查 MP
    if (hero.mp < 1) {
      this.log("MP不足，无法移动！");
      return;
    }

    const { x, y } = hero;
    let nx = x, ny = y;

    switch (dir) {
      case 'W': ny--; break;
      case 'S': ny++; break;
      case 'A': nx--; break;
      case 'D': nx++; break;
      default: return;
    }

    if (!this.isValidPos(nx, ny)) {
      this.log("无法移动：超出地图边界！");
      return;
    }

    if (this.isObstacle(nx, ny)) {
      this.log("无法移动：前方有障碍物！");
      return;
    }

    const other = this.currentPlayer === 'p1' ? this.player2 : this.player1;
    if (other && other.x === nx && other.y === ny) {
      this.log("无法移动：该位置已被对方占据！");
      return;
    }

    // ✅ 扣除 MP
    hero.mp -= 1;
    hero.setPosition(nx, ny);
    this.renderMap();
    this.updateInfo(); // ✅ 刷新 MP 显示
    this.log(`${this.currentPlayer.toUpperCase()} 移动到 (${nx}, ${ny}) | MP: ${hero.mp}/${hero.maxMp}`);
  },

  // 在 game 对象中添加：
  changeLayer(delta) {
    const hero = this.getCurrentHero();
    hero.layer += delta;
    this.log(`${this.currentPlayer.toUpperCase()} 切换到地图层级 ${hero.layer}`);
 },

  endTurn() {
    // ✅ 重置技能使用次数
    this.skillUseCount = 0;
    this.currentPlayer = this.currentPlayer === 'p1' ? 'p2' : 'p1';
    this.log(`➡️ 轮到 ${this.currentPlayer.toUpperCase()} 行动！`);
    this.renderSkillButtons();
    const hero = this.getCurrentHero();
    // ✅ 恢复 MP（每次回合结束恢复 10 MP）
    hero.mp = Math.min(hero.maxMp, hero.mp + 10);
    this.updateInfo(); // ✅ 刷新 MP 显示
  },

  renderMap() {
    const grid = document.getElementById('map-grid');
    grid.innerHTML = '';

    for (let y = 0; y < this.mapSize; y++) {
      for (let x = 0; x < this.mapSize; x++) {
        const cell = document.createElement('div');
        cell.className = 'cell';

        if (this.isObstacle(x, y)) {
          cell.classList.add('obstacle');
          cell.textContent = '█';
        } else if (this.player1 && this.player1.x === x && this.player1.y === y) {
          cell.classList.add('p1');
          cell.textContent = 'P1';
        } else if (this.player2 && this.player2.x === x && this.player2.y === y) {
          cell.classList.add('p2');
          cell.textContent = 'P2';
        }

        grid.appendChild(cell);
      }
    }
  },

  renderSkillButtons() {
    const container = document.getElementById('skill-buttons');
    if (!container) return;

    const hero = this.getCurrentHero();
    container.innerHTML = '<p>技能（按 1-4 或点击）</p>';

    for (let i = 0; i < 4; i++) {
      const skill = hero.skills[i];
      const btn = document.createElement('button');
      if (skill) {
        btn.textContent = `${i + 1}. ${skill.name}`;
        btn.onclick = () => this.useSkill(i);
      } else {
        btn.textContent = `${i + 1}. ——`;
        btn.disabled = true;
      }
      container.appendChild(btn);
    }
  },

  updateInfo() {
  const p1 = this.player1;
  const p2 = this.player2;
  document.getElementById('p1-info').textContent =
    `P1: ${p1?.name || '--'} | HP ${p1?.hp || 0}/${p1?.maxHp || 0} | MP ${p1?.mp || 0}/${p1?.maxMp || 0}`;
  document.getElementById('p2-info').textContent =
    `P2: ${p2?.name || '--'} | HP ${p2?.hp || 0}/${p2?.maxHp || 0} | MP ${p2?.mp || 0}/${p2?.maxMp || 0}`;
  },

  restart() {
    this.state = 'mode';
    this.mode = null;
    this.player1 = null;
    this.player2 = null;
    this.currentPlayer = 'p1';
    this.showScreen('mode-select');
    document.getElementById('log').textContent = '游戏已重置。';
  }
};

document.addEventListener('keydown', (e) => {
  if (game.state !== 'battle') return;
  const key = e.key.toLowerCase();

  // 移动
  if (['w', 'a', 's', 'd'].includes(key)) {
    game.move(key.toUpperCase());
    e.preventDefault();
  }
  // 跨层（预留）
  else if (key === 'q') {
    game.changeLayer(-1);
    e.preventDefault();
  } else if (key === 'e') {
    game.changeLayer(1);
    e.preventDefault();
  }
  // 技能 1-4
  else if (['1', '2', '3', '4'].includes(key)) {
    game.useSkill(parseInt(key) - 1);
    e.preventDefault();
  }
  // 结束回合
  else if (key === ' ' || key === 'enter') {
    game.endTurn();
    e.preventDefault();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  game.log("欢迎来到《文字之王》Web版！");
});