/* ==========================================================================
   SUSHI GANGS STUDIO — RANDOM ITEM MMOITEMS (OPTION + MODIFIERS)
   Chuẩn hóa 21 chỉ số cân bằng Server, Chống trùng Key, Batch Scaler & Roll Sim
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'sushi_mmoitems_random_v1';

  const SERVER_TYPES = {
    BRACELET:     { loreName: '<#A5FFDE>Vòng Tay', mat: 'PAPER' },
    RING:         { loreName: '<#A5FFDE>Nhẫn', mat: 'PAPER' },
    AMULET:       { loreName: '<#A5FFDE>Vòng Cổ', mat: 'PAPER' },
    CORE:         { loreName: '<#A5D0FF>Lõi', mat: 'EMERALD' },
    OFF_CATALYST: { loreName: '<#FFB000>Phụ Kiện', mat: 'PRISMARINE_CRYSTALS' },
    SWORD:        { loreName: '&cVũ Khí Cận Chiến', mat: 'IRON_SWORD' },
    STAFF:        { loreName: '<#00E0FF>Pháp Khí', mat: 'DIAMOND_HOE' },
    BOW:          { loreName: '<#9EF908>Vũ Khí Tầm Xa', mat: 'BOW' },
    SHIELD:       { loreName: '<#FFB000> Khiên', mat: 'SHIELD' },
    ARMOR:        { loreName: '&eGiáp', mat: 'IRON_CHESTPLATE' },
    GEM_STONE:    { loreName: '&aNgọc Khảm', mat: 'EMERALD' },
    TOOL:         { loreName: '&aCông Cụ', mat: 'IRON_PICKAXE' },
    MATERIAL:     { loreName: '<#08F9AB>Nguyên Liệu', mat: 'PAPER' },
    CONSUMABLE:   { loreName: '<#FFEE00>Vật Phẩm Tiêu Hao', mat: 'APPLE' }
  };

  const SERVER_TIERS = {
    COMMON:     { raw: '<#FFFFFF>Thường &f🫠', clean: '<#FFFFFF>Thường' },
    UNCOMMON:   { raw: '<#008000>Khá Hiếm &f😘', clean: '<#008000>Khá Hiếm' },
    RARE:       { raw: '<#0000FF>Hiếm &f😍', clean: '<#0000FF>Hiếm' },
    SUPERIOR:   { raw: '<#800080>Siêu Việt &f🤩', clean: '<#800080>Siêu Việt' },
    EPIC:       { raw: '<#FFA500>Sử Thi &f😉', clean: '<#FFA500>Sử Thi' },
    LEGENDARY:  { raw: '<#FFFF00>Huyền Thoại &f😊', clean: '<#FFFF00>Huyền Thoại' },
    MASTERWORD: { raw: '<#FFD700>Kiệt Tác &f😇', clean: '<#FFD700>Kiệt Tác' },
    ARTIFACT:   { raw: '<#FF0000>Thánh Tích &f🙂', clean: '<#FF0000>Thánh Tích' }
  };

  // =========================================================================
  // 5 NHÓM (21 CHỈ SỐ CÂN BẰNG GAME CHUẨN TỪ MẪU VONGTAYDONG)
  // Mã key tự động chuẩn hóa: 1..1d, 2..2c, 3..3c, 4..4c, 5..5c (Không bao giờ trùng!)
  // =========================================================================
  const BALANCED_GROUPS = [
    {
      id: 'dmg',
      num: 1,
      title: 'Nhóm 1 — Tăng Sát Thương',
      comment: 'Chỉ số loại tăng sát thương',
      color: '#ff6b6b',
      stats: [
        { key: '1',  id: 'physical-damage',   vi: 'Sát Thương Vật Lý',      def: 5,  unit: '%', fmt: '&f嚵 &7Sát Thương Vật Lý: &f<plus>{value}%' },
        { key: '1a', id: 'magic-damage',      vi: 'Sát Thương Phép',        def: 5,  unit: '%', fmt: '&f醗 &7Sát Thương Phép: &f<plus>{value}%' },
        { key: '1b', id: 'projectile-damage', vi: 'Sát Thương Tầm Xa',      def: 5,  unit: '%', fmt: '&f嚱 &7Sát Thương Tầm Xa: &f<plus>{value}%' },
        { key: '1c', id: 'weapon-damage',     vi: 'Sát Thương Đánh Thường', def: 8,  unit: '%', fmt: '&f噷 &7Sát Thương Đánh Thường: &f<plus>{value}%' },
        { key: '1d', id: 'skill-damage',      vi: 'Sát Thương Kỹ Năng',     def: 5,  unit: '%', fmt: '&f奤 &7Sát Thương Kỹ Năng: &f<plus>{value}%' }
      ]
    },
    {
      id: 'def',
      num: 2,
      title: 'Nhóm 2 — Miễn Thương & Kháng',
      comment: 'Chỉ số loại Miễn Thương',
      color: '#38bdf8',
      stats: [
        { key: '2',  id: 'damage-reduction',            vi: 'Kháng Sát Thương Tổng', def: 5, unit: '%', fmt: '&f櫋 &7Kháng Sát Thương: &f<plus>{value}%' },
        { key: '2a', id: 'physical-damage-reduction',   vi: 'Kháng Vật Lý',          def: 5, unit: '%', fmt: '&f揾 &7Kháng Vật Lý: &f<plus>{value}%' },
        { key: '2b', id: 'projectile-damage-reduction', vi: 'Kháng Tầm Xa',          def: 5, unit: '%', fmt: '&f亸 &7Kháng Tầm Xa: &f<plus>{value}%' },
        { key: '2c', id: 'magic-damage-reduction',      vi: 'Kháng Phép',            def: 5, unit: '%', fmt: '&f藅 &7Kháng Phép: &f<plus>{value}%' }
      ]
    },
    {
      id: 'crit',
      num: 3,
      title: 'Nhóm 3 — Chí Mạng',
      comment: 'Chỉ số loại Chí Mạng',
      color: '#f59e0b',
      stats: [
        { key: '3',  id: 'critical-strike-chance',       vi: 'TL.Chí Mạng',         def: 5,  unit: '%', fmt: '&f寠 &7TL.Chí Mạng: &f<plus>{value}%' },
        { key: '3a', id: 'critical-strike-power',        vi: 'ST.Chí Mạng',         def: 15, unit: '%', fmt: '&f漡 &7ST.Chí Mạng: &f<plus>{value}%' },
        { key: '3b', id: 'skill-critical-strike-chance', vi: 'TL.Chí Mạng Kỹ Năng', def: 5,  unit: '%', fmt: '&f嚋 &7TL.Chí Mạng Kỹ Năng: &f<plus>{value}%' },
        { key: '3c', id: 'skill-critical-strike-power',  vi: 'ST.Chí Mạng Kỹ Năng', def: 5,  unit: '%', fmt: '&f丄 &7ST.Chí Mạng Kỹ Năng: &f<plus>{value}%' }
      ]
    },
    {
      id: 'energy',
      num: 4,
      title: 'Nhóm 4 — Năng Lượng',
      comment: 'Chỉ số loại Năng Lượng',
      color: '#a855f7',
      stats: [
        { key: '4',  id: 'mana-regeneration',    vi: 'Hồi Ma Lực',     def: 1,  unit: '', fmt: '&f瞂 &7Hồi Ma Lực: &f<plus>{value}' },
        { key: '4a', id: 'stamina-regeneration', vi: 'Hồi Thể Lực',    def: 1,  unit: '', fmt: '&f嚈 &7Hồi Thể Lực: &f<plus>{value}' },
        { key: '4b', id: 'max-mana',             vi: 'Ma Lực Tối Đa',  def: 40, unit: '', fmt: '&f龘 &7Ma Lực Tối Đa: &f<plus>{value}' },
        { key: '4c', id: 'max-stamina',          vi: 'Thể Lực Tối Đa', def: 20, unit: '', fmt: '&f龖 &7Thể Lực Tối Đa: &f<plus>{value}' }
      ]
    },
    {
      id: 'special',
      num: 5,
      title: 'Nhóm 5 — Chỉ Số Đặc Biệt',
      comment: 'Chỉ số đặc biệt',
      color: '#2dd4bf',
      stats: [
        { key: '5',  id: 'cooldown-reduction', vi: 'Giảm Hồi Chiêu', def: 5,    unit: '%', fmt: '&f隺 &7Giảm Hồi Chiêu: &f<plus>{value}%' },
        { key: '5a', id: 'lifesteal',          vi: 'Hút Máu',        def: 0.25, unit: '%', fmt: '&f嚽 &7Hút Máu: &c+{value}%' },
        { key: '5b', id: 'spell-vampirism',    vi: 'Hút Máu Phép',   def: 0.25, unit: '%', fmt: '&f觷 &7Hút Máu Phép: &c+{value}%' },
        { key: '5c', id: 'pvp-damage',         vi: 'Sát Thương PvP', def: 7.5,  unit: '%', fmt: '&f嚫 &7Sát Thương PvP: &f<plus>{value}%' }
      ]
    }
  ];

  // Các chỉ số thường dùng ở Base hoặc Mở khóa nâng cao
  const EXTRA_SERVER_STATS = [
    { id: 'required-level',   vi: 'Yêu Cầu Cấp Độ',            type: 'num', def: 10, fmt: '&eYêu Cầu Cấp Độ {value}', baseOnly: true },
    { id: 'required-class',   vi: 'Yêu Cầu Class (Phẩy)',      type: 'list', def: 'Kiếm Khách', fmt: '&7Yêu Cầu Class: &e{value}&7', baseOnly: true },
    { id: 'required-phy',     vi: 'Yêu Cầu Tiềm Năng Sức Mạnh', type: 'num', def: 15, fmt: '<#706A5A>Tiềm Năng Sức Mạnh Cần {value}', baseOnly: true },
    { id: 'required-ap',      vi: 'Yêu Cầu Tiềm Năng Ma Pháp',  type: 'num', def: 15, fmt: '<#706A5A>Tiềm Năng Ma Pháp Cần {value}', baseOnly: true },
    { id: 'required-proj',    vi: 'Yêu Cầu Tiềm Năng Thiện Xạ', type: 'num', def: 15, fmt: '<#706A5A>Tiềm Năng Thiện Xạ Cần {value}', baseOnly: true },
    { id: 'required-hp',      vi: 'Yêu Cầu Tiềm Năng Phòng Ngự',type: 'num', def: 15, fmt: '<#706A5A>Tiềm Năng Phòng Ngự Cần {value}', baseOnly: true },
    { id: 'additional-phy',   vi: 'Tiềm Năng Sức Mạnh (+)',     type: 'num', def: 5,  fmt: '<#FF003E>Tiềm Năng Sức Mạnh &a+{value}' },
    { id: 'additional-ap',    vi: 'Tiềm Năng Ma Pháp (+)',      type: 'num', def: 5,  fmt: '<#5600FF>Tiềm Năng Ma Pháp &a+{value}' },
    { id: 'additional-proj',  vi: 'Tiềm Năng Thiện Xạ (+)',     type: 'num', def: 5,  fmt: '<#BBF908>Tiềm Năng Thiện Xạ &a+{value}' },
    { id: 'additional-hp',    vi: 'Tiềm Năng Phòng Ngự (+)',    type: 'num', def: 5,  fmt: '<#FFB900>Tiềm Năng Phòng Ngự &a+{value}' },
    { id: 'custom-myluck',    vi: 'May Mắn (Custom MyLuck)',    type: 'num', def: 3,  fmt: '&a🍀 &7May Mắn: &f<plus>{value}' },
    { id: 'attack-damage',    vi: 'Tấn Công',                   type: 'num', def: 10, fmt: '&f霅 &7Tấn Công: &f{value}' },
    { id: 'attack-speed',     vi: 'Tốc Đánh',                   type: 'num', def: 0.2,fmt: '&f甦 &7Tốc Đánh: &f{value}' },
    { id: 'pve-damage',       vi: 'Sát Thương PvE (%)',         type: 'num', def: 8,  fmt: '&f嚩 &7Sát Thương PvE: &f<plus>{value}%' },
    { id: 'pve-damage-reduction', vi: 'Kháng Sát Thương PvE (%)', type: 'num', def: 8, fmt: '&f嚬 &7Kháng Sát Thương PvE: &f<plus>{value}%' },
    { id: 'pvp-damage-reduction', vi: 'Kháng Sát Thương PvP (%)', type: 'num', def: 8, fmt: '&f嚪 &7Kháng Sát Thương PvP: &f<plus>{value}%' },
    { id: 'defense',          vi: 'Phòng Thủ',                  type: 'num', def: 15, fmt: '&f倣 &7Phòng Thủ: &f<plus>{value}' },
    { id: 'armor',            vi: 'Giáp',                       type: 'num', def: 4,  fmt: '&f囕 &7Giáp: &f<plus>{value}' },
    { id: 'max-health',       vi: 'Máu Tối Đa',                 type: 'num', def: 25, fmt: '&f嚻 &7Máu Tối Đa: &c <plus>{value}' },
    { id: 'health-regeneration', vi: 'Hồi Máu',                 type: 'num', def: 2,  fmt: '&f嚿 &7Hồi Máu: &f<plus>{value}' },
    { id: 'movement-speed',   vi: 'Tốc Chạy',                   type: 'num', def: 0.02, fmt: '&f嚺 &7Tốc Chạy: &f<plus>{value}' },
    { id: 'dodge-rating',     vi: 'Tỉ Lệ Né Đòn (%)',           type: 'num', def: 5,  fmt: '&f囆 &7Tỉ Lệ Né Đòn: &f<plus>{value}%' },
    { id: 'block-rating',     vi: 'Tỉ Lệ Đỡ Đòn (%)',           type: 'num', def: 5,  fmt: '&f囒 &7Tỉ Lệ Đỡ Đòn: &f<plus>{value}%' },
    { id: 'parry-rating',     vi: 'Tỉ Lệ Chặn Đòn (%)',         type: 'num', def: 5,  fmt: '&f嚸 &7Tỉ Lệ Chặn Đòn: &f<plus>{value}%' },
    { id: 'additional-experience', vi: 'Tăng Kinh Nghiệm Nhận (%)', type: 'num', def: 10, fmt: '&f顡 &7Tăng Kinh Nghiệm Nhận: &f<plus>{value}%' }
  ];

  const ALL_STAT_LOOKUP = {};
  BALANCED_GROUPS.forEach(g => {
    g.stats.forEach(s => {
      ALL_STAT_LOOKUP[s.id] = { ...s, groupId: g.id, groupTitle: g.title, color: g.color, type: 'num', isBalanced21: true };
    });
  });
  EXTRA_SERVER_STATS.forEach(s => {
    if (!ALL_STAT_LOOKUP[s.id]) {
      ALL_STAT_LOOKUP[s.id] = { ...s, isBalanced21: false };
    }
  });

  // =========================================================================
  // HÀM TIỆN ÍCH & MÀU SẮC MINECRAFT
  // =========================================================================
  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function yamlQuote(str) {
    return `'${String(str ?? '').replace(/'/g, "''")}'`;
  }

  function roundSmart(num) {
    const n = Number(num) || 0;
    if (Math.abs(n) >= 10) return Math.round(n * 10) / 10;
    return Math.round(n * 100) / 100;
  }

  function hexToRgbObj(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return m ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) } : { r: 255, g: 255, b: 255 };
  }

  function rgbObjToHex(r, g, b) {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  }

  function lerpHex(c1, c2, t) {
    const a = hexToRgbObj(c1);
    const b = hexToRgbObj(c2);
    return rgbObjToHex(
      Math.round(a.r + (b.r - a.r) * t),
      Math.round(a.g + (b.g - a.g) * t),
      Math.round(a.b + (b.b - a.b) * t)
    );
  }

  function buildGradientText(rawText, stops, bold, format) {
    if (!rawText) return '';
    if (format === 'minimessage') {
      const inner = bold ? `<bold>${rawText}</bold>` : rawText;
      return `<gradient:${stops.join(':')}>${inner}</gradient>`;
    }
    const chars = Array.from(rawText);
    if (chars.length === 1) return `&#${stops[0].slice(1)}${bold ? '&l' : ''}${chars[0]}`;
    let out = '';
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === ' ') { out += ' '; continue; }
      const ratio = i / (chars.length - 1);
      const seg = ratio * (stops.length - 1);
      const idx1 = Math.floor(seg);
      const idx2 = Math.min(idx1 + 1, stops.length - 1);
      const col = lerpHex(stops[idx1], stops[idx2], seg - idx1);
      out += `&#${col.slice(1)}${bold ? '&l' : ''}${ch}`;
    }
    return out;
  }

  function renderMcRichText(input, defaultColor = '#AAAAAA') {
    if (!input) return '';
    let str = String(input);

    str = str.replace(/<gradient:(#[0-9a-fA-F]{6}(?::#[0-9a-fA-F]{6})+)>([\s\S]*?)<\/gradient>/gi, (_, stopGroup, content) => {
      const stops = stopGroup.split(':');
      const hasBold = /<(?:bold|b)>/i.test(content);
      const clean = content.replace(/<\/?(?:bold|b|italic|i)>/gi, '');
      const chars = Array.from(clean);
      if (chars.length === 0) return '';
      return chars.map((ch, idx) => {
        if (ch === ' ') return ' ';
        const ratio = chars.length === 1 ? 0 : idx / (chars.length - 1);
        const seg = ratio * (stops.length - 1);
        const i1 = Math.floor(seg);
        const i2 = Math.min(i1 + 1, stops.length - 1);
        const hex = lerpHex(stops[i1], stops[i2], seg - i1);
        return `&#${hex.slice(1)}${hasBold ? '&l' : ''}${ch}`;
      }).join('');
    });

    str = str
      .replace(/<(#?[0-9a-fA-F]{6})>/g, (_, h) => `&#${h.replace('#', '')}`)
      .replace(/<color:(#?[0-9a-fA-F]{6})>/gi, (_, h) => `&#${h.replace('#', '')}`)
      .replace(/<(?:bold|b)>/gi, '&l')
      .replace(/<(?:italic|i)>/gi, '&o')
      .replace(/<(?:underlined|u)>/gi, '&n')
      .replace(/<(?:strikethrough|st)>/gi, '&m')
      .replace(/<(?:reset|r)>/gi, '&r')
      .replace(/<\/(?:bold|b|italic|i|underlined|u|strikethrough|st|color)>/gi, '');

    const mcColors = {
      '0': '#000000', '1': '#0000AA', '2': '#00AA00', '3': '#00AAAA',
      '4': '#AA0000', '5': '#AA00AA', '6': '#FFAA00', '7': '#AAAAAA',
      '8': '#555555', '9': '#5555FF', 'a': '#55FF55', 'b': '#55FFFF',
      'c': '#FF5555', 'd': '#FF55FF', 'e': '#FFFF55', 'f': '#FFFFFF'
    };

    const tokens = str.split(/(&#[0-9a-fA-F]{6}|[&§][0-9a-fk-or])/gi);
    let curColor = defaultColor;
    let bold = false, italic = false, under = false, strike = false;
    let html = '';

    for (const tok of tokens) {
      if (!tok) continue;
      if (/^&#[0-9a-fA-F]{6}$/i.test(tok)) {
        curColor = '#' + tok.slice(2);
        bold = italic = under = strike = false;
      } else if (/^[&§][0-9a-fk-or]$/i.test(tok)) {
        const code = tok[1].toLowerCase();
        if (mcColors[code]) {
          curColor = mcColors[code];
          bold = italic = under = strike = false;
        } else if (code === 'l') bold = true;
        else if (code === 'o') italic = true;
        else if (code === 'n') under = true;
        else if (code === 'm') strike = true;
        else if (code === 'r') {
          curColor = defaultColor;
          bold = italic = under = strike = false;
        }
      } else {
        const styles = [`color:${curColor}`];
        if (bold) styles.push('font-weight:bold');
        if (italic) styles.push('font-style:italic');
        const dec = [];
        if (under) dec.push('underline');
        if (strike) dec.push('line-through');
        if (dec.length) styles.push(`text-decoration:${dec.join(' ')}`);
        html += `<span style="${styles.join(';')}">${escHtml(tok)}</span>`;
      }
    }
    return html;
  }

  function cleanRpPlaceholder(fmtLine, showRawGlyphs) {
    if (showRawGlyphs) return fmtLine;
    return fmtLine.replace(/^&f[\u{4E00}-\u{9FFF}\u{3400}-\u{4DBF}\u{1F300}-\u{1FAFF}]\s*/u, '&8▸ ')
                  .replace(/^&f\s+/, '');
  }

  // =========================================================================
  // KHỞI TẠO CẤU TRÚC DỮ LIỆU ITEM & PRESETS
  // =========================================================================
  function createDefaultPool(enableAll = true, mult = 1, useRange = false, spreadRatio = 0.5) {
    const pool = {};
    BALANCED_GROUPS.forEach(g => {
      g.stats.forEach(s => {
        const baseVal = roundSmart(s.def * mult);
        const maxVal = roundSmart(baseVal * (1 + spreadRatio));
        pool[s.id] = {
          enabled: enableAll,
          range: useRange,
          val: baseVal,
          min: baseVal,
          max: maxVal > baseVal ? maxVal : roundSmart(baseVal + 1),
          chance: 1,
          weight: 1.0,
          prefix: '',
          suffix: '',
          showAffix: false
        };
      });
    });
    return pool;
  }

  function createVongTayDongPreset() {
    return {
      id: 'VONGTAYDONG',
      type: 'BRACELET',
      material: 'PAPER',
      name: '&6Vòng Tay Đồng',
      lore: [
        '&7Vòng tay được chế tạo từ đồng thô',
        '&7sẽ gia tăng một chỉ số ngẫu nhiên.'
      ],
      tier: '',
      customModelData: '',
      itemSet: '',
      baseStats: {},
      capBase: 1,
      capScale: 1,
      pool: createDefaultPool(true, 1, false),
      combos: [],
      extras: []
    };
  }

  const PRESETS = {
    vongtaydong: createVongTayDongPreset,

    nhanbac: () => ({
      id: 'NHANBACTINHXAO',
      type: 'RING',
      material: 'PAPER',
      name: '&#E2E8F0&lNhẫn Bạc Tinh Xảo',
      lore: [
        '&7Nhẫn bạc rèn tỉ mỉ bởi nghệ nhân,',
        '&7nhận ngẫu nhiên &e2 dòng chỉ số &7dao động theo biên độ.'
      ],
      tier: 'RARE',
      customModelData: 2201,
      itemSet: '',
      baseStats: { 'required-level': 20 },
      capBase: 2,
      capScale: 1,
      pool: createDefaultPool(true, 1.4, true, 0.5),
      combos: [],
      extras: []
    }),

    vongcohuyenbi: () => {
      const p = createDefaultPool(false, 1.8, true, 0.4);
      ['physical-damage', 'magic-damage', 'projectile-damage', 'critical-strike-chance', 'critical-strike-power', 'cooldown-reduction', 'lifesteal', 'spell-vampirism'].forEach(k => {
        if (p[k]) p[k].enabled = true;
      });
      p['physical-damage'].suffix = '&c[Cường Lực]';
      p['magic-damage'].suffix = '&d[Ma Đạo]';
      p['projectile-damage'].suffix = '&a[Ưng Nhãn]';
      p['critical-strike-chance'].suffix = '&e[Chuẩn Xác]';
      p['critical-strike-power'].suffix = '&6[Hủy Diệt]';
      p['cooldown-reduction'].suffix = '&b[Thần Tốc]';
      p['lifesteal'].suffix = '&4[Huyết Ảnh]';
      p['spell-vampirism'].suffix = '&5[Đoạt Hồn]';
      return {
        id: 'VONGCOHUYENBI',
        type: 'AMULET',
        material: 'PAPER',
        name: '&#C084FC&lVòng Cổ Huyền Bí',
        lore: [
          '&7Trang sức cổ ngữ tự động khắc danh hiệu',
          '&7tương ứng với nguồn sức mạnh mở khóa.'
        ],
        tier: 'SUPERIOR',
        customModelData: 2305,
        itemSet: '',
        baseStats: { 'required-level': 35 },
        capBase: 1,
        capScale: 1,
        pool: p,
        combos: [],
        extras: []
      };
    },

    loithanco: () => {
      const p = createDefaultPool(true, 2.0, false);
      return {
        id: 'LOITHANCO',
        type: 'CORE',
        material: 'EMERALD',
        name: '&#38BDF8&lLõi Thần Cổ',
        lore: [
          '&7Lõi năng lượng thất truyền có cơ hội nổ',
          '&7nhánh &6Combo Song Tuyệt &7cực hiếm!'
        ],
        tier: 'LEGENDARY',
        customModelData: 2500,
        itemSet: 'ANCIENT_CORE',
        baseStats: { 'required-level': 50, 'additional-hp': 10 },
        capBase: 2,
        capScale: 1,
        pool: p,
        combos: [
          {
            name: 'Combo Bạo Kích Song Toàn',
            chance: 0.35,
            weight: 1.0,
            prefix: '',
            suffix: '&6[Bạo Kích]',
            stats: [
              { id: 'critical-strike-chance', range: true, val: 8, min: 6, max: 10 },
              { id: 'critical-strike-power', range: true, val: 25, min: 20, max: 32 }
            ]
          }
        ],
        extras: []
      };
    }
  };

  // =========================================================================
  // TRẠNG THÁI WORKSPACE (STATE)
  // =========================================================================
  let state = {
    items: [createVongTayDongPreset()],
    currentIndex: 0,
    colorFormat: 'legacy',
    yamlScope: 'single',
    previewMode: 'roll', // 'roll' | 'pool'
    emitComments: true,
    unlockChanceWeight: false,
    unlockExtraStats: false,
    showRpGlyphs: false,
    lastRollResult: null
  };

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
        state.items = parsed.items;
        state.currentIndex = Math.min(parsed.currentIndex || 0, state.items.length - 1);
        state.colorFormat = parsed.colorFormat || 'legacy';
        state.emitComments = parsed.emitComments !== false;
        state.showRpGlyphs = Boolean(parsed.showRpGlyphs);
      }
    } catch (e) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        items: state.items,
        currentIndex: state.currentIndex,
        colorFormat: state.colorFormat,
        emitComments: state.emitComments,
        showRpGlyphs: state.showRpGlyphs
      }));
    } catch (e) {}
  }

  function curItem() {
    return state.items[state.currentIndex];
  }

  // =========================================================================
  // THUẬT TOÁN GOM BỂ MODIFIERS, TÍNH % XÁC SUẤT & MÔ PHỎNG ROLL
  // =========================================================================
  function collectActiveBranches(item) {
    const branches = [];

    // 1. 21 chỉ số trong 5 nhóm cân bằng
    BALANCED_GROUPS.forEach(g => {
      g.stats.forEach(s => {
        const entry = item.pool?.[s.id];
        if (entry && entry.enabled) {
          branches.push({
            yamlKey: s.key,
            groupId: g.id,
            groupNum: g.num,
            groupTitle: g.title,
            groupComment: g.comment,
            color: g.color,
            chance: entry.chance !== undefined && entry.chance !== '' ? Number(entry.chance) : 1,
            weight: entry.weight !== undefined && entry.weight !== '' ? Number(entry.weight) : 1.0,
            prefix: entry.prefix || '',
            suffix: entry.suffix || '',
            stats: [{ id: s.id, range: Boolean(entry.range), val: entry.val, min: entry.min, max: entry.max }]
          });
        }
      });
    });

    // 2. Gói Combo
    (item.combos || []).forEach((cb, idx) => {
      const validStats = (cb.stats || []).filter(st => st.id);
      if (validStats.length > 0) {
        branches.push({
          yamlKey: `combo_${idx + 1}`,
          groupId: 'combo',
          groupNum: 90,
          groupTitle: 'Gói Combo Đặc Biệt',
          groupComment: cb.name || `Gói Combo #${idx + 1}`,
          color: '#fde047',
          chance: cb.chance !== undefined && cb.chance !== '' ? Number(cb.chance) : 1,
          weight: cb.weight !== undefined && cb.weight !== '' ? Number(cb.weight) : 1.0,
          prefix: cb.prefix || '',
          suffix: cb.suffix || '',
          stats: validStats
        });
      }
    });

    // 3. Chỉ số mở khóa thêm ngoài 21 chỉ số
    const letters = ['', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
    (item.extras || []).forEach((ex, idx) => {
      if (ex.enabled !== false && ex.id) {
        const suffixKey = idx < letters.length ? `6${letters[idx]}` : `6_${idx}`;
        branches.push({
          yamlKey: suffixKey,
          groupId: 'extra',
          groupNum: 99,
          groupTitle: 'Mở Rộng (Ngoài 21 chỉ số)',
          groupComment: 'Chỉ số mở rộng thêm',
          color: '#fb923c',
          chance: ex.chance !== undefined && ex.chance !== '' ? Number(ex.chance) : 1,
          weight: ex.weight !== undefined && ex.weight !== '' ? Number(ex.weight) : 1.0,
          prefix: ex.prefix || '',
          suffix: ex.suffix || '',
          stats: [{ id: ex.id, range: Boolean(ex.range), val: ex.val, min: ex.min, max: ex.max }]
        });
      }
    });

    const totalChanceWeight = branches.reduce((acc, b) => acc + Math.max(0, Math.min(1, b.chance)), 0);
    branches.forEach(b => {
      const eff = Math.max(0, Math.min(1, b.chance));
      b.probPercent = totalChanceWeight > 0 ? (eff / totalChanceWeight) * 100 : 0;
    });

    return branches;
  }

  function rollSingleStatValue(st) {
    if (!st.range) return Number(st.val) || 0;
    const min = Number(st.min) || 0;
    const max = Number(st.max) || min;
    if (max <= min) return min;
    const raw = min + Math.random() * (max - min);
    // Nếu cả min và max đều là số nguyên >= 5, ưu tiên làm tròn đẹp 1 chữ số thập phân hoặc số nguyên
    if (Number.isInteger(min) && Number.isInteger(max) && (max - min) >= 3) {
      return Math.round(raw * 10) / 10;
    }
    return roundSmart(raw);
  }

  function simulateItemRoll() {
    const item = curItem();
    const branches = collectActiveBranches(item);
    if (branches.length === 0) {
      state.lastRollResult = { winners: [], rolledStats: {}, prefixes: [], suffixes: [] };
      return state.lastRollResult;
    }

    // Xáo trộn Fisher-Yates giống hệt roll-modifier-check-order: true
    const shuffled = branches.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }

    let remCap = Number(item.capBase) || 1;
    const winners = [];
    const rolledStats = {};
    const prefixes = [];
    const suffixes = [];

    for (const br of shuffled) {
      const w = br.weight > 0 ? br.weight : 0;
      if (w > remCap + 1e-6) continue;
      if (Math.random() <= br.chance) {
        remCap -= w;
        const rolledBranchStats = [];
        br.stats.forEach(st => {
          const val = rollSingleStatValue(st);
          rolledStats[st.id] = roundSmart((rolledStats[st.id] || 0) + val);
          rolledBranchStats.push({ id: st.id, val });
        });
        if (br.prefix) prefixes.push(br.prefix);
        if (br.suffix) suffixes.push(br.suffix);
        winners.push({ yamlKey: br.yamlKey, probPercent: br.probPercent, stats: rolledBranchStats });
        if (remCap <= 1e-6) break;
      }
    }

    state.lastRollResult = { winners, rolledStats, prefixes, suffixes };
    return state.lastRollResult;
  }

  // =========================================================================
  // SINH MÃ YAML CHUẨN MMOITEMS (OPTION + MODIFIERS KHÔNG TRÙNG KEY)
  // =========================================================================
  function generateRandomItemYaml(item) {
    const rawId = (item.id || 'RANDOM_ITEM').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '_');
    const lines = [];
    lines.push(`${rawId}:`);
    lines.push(`  base:`);
    lines.push(`    material: ${(item.material || 'PAPER').trim().toUpperCase()}`);
    if (item.name && item.name.trim()) {
      lines.push(`    name: ${yamlQuote(item.name.trim())}`);
    }
    if (item.customModelData !== '' && item.customModelData !== null && !isNaN(item.customModelData) && String(item.customModelData).trim() !== '') {
      lines.push(`    custom-model-data: ${Number(item.customModelData)}`);
    }
    if (item.lore && item.lore.length > 0) {
      lines.push(`    lore:`);
      item.lore.forEach(l => lines.push(`    - ${yamlQuote(l)}`));
    }
    if (item.tier && item.tier.trim()) {
      lines.push(`    tier: ${item.tier.trim().toUpperCase()}`);
    }
    if (item.itemSet && item.itemSet.trim()) {
      lines.push(`    set: ${item.itemSet.trim().toUpperCase()}`);
    }

    // Chỉ số cố định ở Base
    Object.keys(item.baseStats || {}).forEach(k => {
      const v = item.baseStats[k];
      const meta = ALL_STAT_LOOKUP[k];
      if (meta && meta.type === 'list') {
        const arr = String(v || '').split(',').map(s => s.trim()).filter(Boolean);
        if (arr.length > 0) {
          lines.push(`    ${k}:`);
          arr.forEach(x => lines.push(`    - ${yamlQuote(x)}`));
        }
      } else if (v !== '' && v !== undefined) {
        lines.push(`    ${k}: ${isNaN(Number(v)) ? yamlQuote(v) : Number(v)}`);
      }
    });

    // Khối Option chuẩn
    const cmtOpt = state.emitComments ? ' # Cấu hình mặc định để xoay tua ngẫu nhiên danh sách chỉ số' : '';
    lines.push(`  option:${cmtOpt}`);
    lines.push(`    roll-modifier-check-order: true`);
    lines.push(`    capacity:`);
    lines.push(`      base: ${Number(item.capBase) || 1}`);
    lines.push(`      scale: ${item.capScale !== '' && item.capScale !== undefined ? Number(item.capScale) : 1}`);

    // Khối Modifiers
    const branches = collectActiveBranches(item);
    if (branches.length > 0) {
      const cmtMod = state.emitComments ? ' # Bể chỉ số ngẫu nhiên (Mỗi nhánh có mã định danh riêng biệt không trùng lặp)' : '';
      lines.push(`  modifiers:${cmtMod}`);

      let lastGroupId = null;
      branches.forEach(br => {
        const isFirstInGroup = br.groupId !== lastGroupId;
        lastGroupId = br.groupId;
        const groupInlineComment = (state.emitComments && isFirstInGroup && br.groupComment) ? ` # ${br.groupComment}` : '';

        lines.push(`    ${br.yamlKey}:${groupInlineComment}`);
        lines.push(`      chance: ${Number(br.chance)}`);
        lines.push(`      weight: ${Number.isInteger(br.weight) ? br.weight.toFixed(1) : Number(br.weight)}`);
        if (br.prefix && br.prefix.trim()) {
          lines.push(`      prefix: ${yamlQuote(br.prefix.trim())}`);
        }
        if (br.suffix && br.suffix.trim()) {
          lines.push(`      suffix: ${yamlQuote(br.suffix.trim())}`);
        }
        lines.push(`      stats:`);
        br.stats.forEach(st => {
          if (st.range) {
            lines.push(`        ${st.id}:`);
            lines.push(`          min: ${Number(st.min) || 0}`);
            lines.push(`          max: ${Number(st.max) || 0}`);
          } else {
            lines.push(`        ${st.id}: ${Number(st.val) || 0}`);
          }
        });
      });
    }

    return lines.join('\n');
  }

  // =========================================================================
  // RENDER LIVE TOOLTIP PREVIEW & THỐNG KÊ XÁC SUẤT
  // =========================================================================
  function formatServerStatLine(statId, valDisplay, isPositiveNum, showRawGlyphs) {
    const meta = ALL_STAT_LOOKUP[statId];
    const plus = isPositiveNum ? '+' : '';
    let tpl = (meta && meta.fmt) ? meta.fmt : `&8▸ &7${meta ? meta.vi : statId}: &f<plus>{value}`;
    tpl = cleanRpPlaceholder(tpl, showRawGlyphs);
    tpl = tpl.replace(/<plus>/g, plus).replace(/\{value\}/g, valDisplay);
    return renderMcRichText(tpl, '#AAAAAA');
  }

  function renderPreviewAndProbabilities() {
    const item = curItem();
    const box = document.getElementById('mrLiveTooltip');
    const badge = document.getElementById('mrPreviewTypeBadge');
    const summaryEl = document.getElementById('mrRollSummary');
    const rollBar = document.getElementById('mrRollActionBar');
    const probBox = document.getElementById('mrProbBreakdown');
    if (!box) return;

    const typeKey = (item.type || 'BRACELET').toUpperCase();
    const typeMeta = SERVER_TYPES[typeKey];
    if (badge) badge.textContent = typeKey;

    const branches = collectActiveBranches(item);
    const rawRp = state.showRpGlyphs;

    if (!state.lastRollResult) {
      simulateItemRoll();
    }

    if (rollBar) {
      rollBar.style.display = state.previewMode === 'roll' ? 'flex' : 'none';
    }

    const rows = [];
    const pushLine = (html) => rows.push(`<div class="mc-tooltip__line">${html}</div>`);
    const pushSep = () => {
      if (rows.length > 0 && !rows[rows.length - 1].includes('mc-tooltip__sep')) {
        rows.push('<div class="mc-tooltip__sep"></div>');
      }
    };

    // Ghép Prefix / Suffix nếu ở chế độ Roll Thử
    let displayNameStr = item.name || item.id || 'Item';
    if (state.previewMode === 'roll' && state.lastRollResult) {
      const pre = state.lastRollResult.prefixes.join(' ');
      const suf = state.lastRollResult.suffixes.join(' ');
      if (pre) displayNameStr = `${pre} ${displayNameStr}`;
      if (suf) displayNameStr = `${displayNameStr} ${suf}`;
    }
    pushLine(renderMcRichText(displayNameStr, '#FFFFFF'));

    // Dòng #item-type# chuẩn lore-format.yml
    const rawTypeLabel = typeMeta ? typeMeta.loreName : typeKey;
    pushLine(renderMcRichText(`&c${rawTypeLabel}`, '#FF5555'));

    // Yêu cầu & Chỉ số cố định ở Base
    const baseReqKeys = ['required-class', 'required-level', 'required-hp', 'required-phy', 'required-ap', 'required-proj'];
    const reqLines = [];
    baseReqKeys.forEach(rk => {
      if (item.baseStats && item.baseStats[rk] !== undefined && item.baseStats[rk] !== '') {
        reqLines.push(formatServerStatLine(rk, String(item.baseStats[rk]), true, rawRp));
      }
    });
    if (reqLines.length > 0) {
      pushSep();
      reqLines.forEach(pushLine);
    }

    // Dòng chỉ số chính (Roll thực tế vs Tổng quan bể)
    if (state.previewMode === 'roll') {
      const mergedStats = {};
      Object.keys(item.baseStats || {}).forEach(k => {
        if (!baseReqKeys.includes(k) && item.baseStats[k] !== '') {
          mergedStats[k] = Number(item.baseStats[k]) || 0;
        }
      });
      const roll = state.lastRollResult || { winners: [], rolledStats: {} };
      Object.keys(roll.rolledStats || {}).forEach(k => {
        mergedStats[k] = roundSmart((mergedStats[k] || 0) + roll.rolledStats[k]);
      });

      const statKeys = Object.keys(mergedStats);
      if (statKeys.length > 0) {
        pushSep();
        statKeys.forEach(k => {
          const val = mergedStats[k];
          pushLine(formatServerStatLine(k, String(val), val >= 0, rawRp));
        });
      }

      if (summaryEl) {
        if (branches.length === 0) {
          summaryEl.innerHTML = '<span style="color:#ff6b6b">Bể đang trống (Chưa bật chỉ số nào)</span>';
        } else if (roll.winners.length === 0) {
          summaryEl.innerHTML = 'Kết quả: Không trúng dòng nào (chance < 1)';
        } else {
          const parts = roll.winners.map(w => {
            const stDesc = w.stats.map(s => {
              const m = ALL_STAT_LOOKUP[s.id];
              return `+${s.val}${m?.unit || ''} ${m ? m.vi : s.id}`;
            }).join(' & ');
            return `[${escHtml(w.yamlKey)}] ${escHtml(stDesc)} (${w.probPercent.toFixed(1)}%)`;
          });
          summaryEl.innerHTML = `🎯 Trúng: <strong>${parts.join(' • ')}</strong>`;
        }
      }
    } else {
      // Chế độ xem tổng quan toàn bộ bể
      const nonReqBase = Object.keys(item.baseStats || {}).filter(k => !baseReqKeys.includes(k) && item.baseStats[k] !== '');
      if (nonReqBase.length > 0) {
        pushSep();
        nonReqBase.forEach(k => pushLine(formatServerStatLine(k, String(item.baseStats[k]), Number(item.baseStats[k]) >= 0, rawRp)));
      }
      pushSep();
      pushLine(`<span style="color:#FDE047; font-weight:bold;">🎲 Ngẫu nhiên ${Number(item.capBase) || 1} trong ${branches.length} nhánh sau:</span>`);
      branches.slice(0, 12).forEach(br => {
        const desc = br.stats.map(s => {
          const m = ALL_STAT_LOOKUP[s.id];
          const valStr = s.range ? `${s.min}~${s.max}` : `${s.val}`;
          return `+${valStr}${m?.unit || ''} ${m ? m.vi : s.id}`;
        }).join(' + ');
        pushLine(`<span style="color:#888888">•</span> <span style="color:#DDDDDD">${escHtml(desc)}</span> <span style="color:#2DD4BF">(${br.probPercent.toFixed(1)}%)</span>`);
      });
      if (branches.length > 12) {
        pushLine(`<span style="color:#888888; font-style:italic;">... và ${branches.length - 12} nhánh khác trong bể</span>`);
      }
    }

    // Lore mô tả
    if (item.lore && item.lore.some(l => l.trim() !== '')) {
      pushSep();
      item.lore.forEach(l => pushLine(l ? renderMcRichText(l, '#AAAAAA') : '&nbsp;'));
    }

    // Set & Tier cuối cùng chuẩn lore-format.yml
    if (item.itemSet && item.itemSet.trim()) {
      pushSep();
      pushLine(renderMcRichText(`&6★ Bộ Trang Bị: &e${item.itemSet.trim()}`, '#FFAA00'));
    }
    const tierKey = (item.tier || '').trim().toUpperCase();
    if (tierKey) {
      pushSep();
      const tMeta = SERVER_TIERS[tierKey];
      const tierVal = tMeta ? (rawRp ? tMeta.raw : tMeta.clean) : `&e${tierKey}`;
      const tierTpl = cleanRpPlaceholder(`&f噾 &7Phẩm Chất: ${tierVal}`, rawRp);
      pushLine(renderMcRichText(tierTpl, '#AAAAAA'));
    }

    box.innerHTML = rows.join('');

    // Render Bảng Thống Kê Xác Suất Rơi Theo Nhóm
    if (probBox) {
      if (branches.length === 0) {
        probBox.innerHTML = '<div style="font-size:0.8rem; color:var(--text-dark); text-align:center;">Chưa có nhánh chỉ số nào được bật.</div>';
      } else {
        const groupTotals = {};
        branches.forEach(b => {
          if (!groupTotals[b.groupId]) {
            groupTotals[b.groupId] = { title: b.groupTitle.replace(/^Nhóm \d+ — /, ''), color: b.color, pct: 0, count: 0 };
          }
          groupTotals[b.groupId].pct += b.probPercent;
          groupTotals[b.groupId].count += 1;
        });

        const segs = Object.values(groupTotals);
        probBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700; color:var(--text-main);">
            <span>Tỉ lệ phân bổ bể (${branches.length} nhánh đang bật)</span>
            <span style="color:var(--accent-1);">Nhận ${Number(item.capBase) || 1} dòng / lần</span>
          </div>
          <div class="mr-prob-bar-track">
            ${segs.map(sg => `<div style="width:${sg.pct.toFixed(2)}%; background:${sg.color};" title="${escHtml(sg.title)}: ${sg.pct.toFixed(1)}%"></div>`).join('')}
          </div>
          <div class="mr-prob-legend">
            ${segs.map(sg => `<span><i class="mr-prob-dot" style="background:${sg.color}"></i>${escHtml(sg.title)}: <strong style="color:var(--text-main)">${sg.pct.toFixed(1)}%</strong> (${sg.count})</span>`).join('')}
          </div>
        `;
      }
    }
  }

  function refreshAllOutputs(reroll = false) {
    if (reroll || !state.lastRollResult) {
      simulateItemRoll();
    }
    renderPreviewAndProbabilities();

    const out = document.getElementById('mrYamlOutput');
    const totalEl = document.getElementById('mrTotalItemsCount');
    if (totalEl) totalEl.textContent = state.items.length;

    if (out) {
      out.value = state.yamlScope === 'all'
        ? state.items.map(generateRandomItemYaml).join('\n\n')
        : generateRandomItemYaml(curItem());
    }

    // Cập nhật tức thì tag % trên từng dòng mà không làm mất focus ô input
    const branches = collectActiveBranches(curItem());
    const probByKey = {};
    branches.forEach(b => { probByKey[b.yamlKey] = b.probPercent; });
    document.querySelectorAll('[data-mr-prob-key]').forEach(el => {
      const k = el.getAttribute('data-mr-prob-key');
      el.textContent = probByKey[k] !== undefined ? `${probByKey[k].toFixed(1)}%` : 'Tắt';
    });

    saveStorage();
  }

  // =========================================================================
  // RENDER BẢNG 5 NHÓM CÂN BẰNG, COMBO & BASE STATS
  // =========================================================================
  function renderItemTabs() {
    const wrap = document.getElementById('mrItemTabs');
    if (!wrap) return;
    wrap.innerHTML = '';
    state.items.forEach((it, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mi-item-tab' + (idx === state.currentIndex ? ' active' : '');
      btn.innerHTML = `<span>${escHtml(it.id || 'ITEM')}</span> <small>[${escHtml(it.type || 'BRACELET')} • ${Number(it.capBase) || 1}d]</small>`;
      btn.addEventListener('click', () => {
        state.currentIndex = idx;
        state.lastRollResult = null;
        loadItemToUI();
      });
      wrap.appendChild(btn);
    });
  }

  function renderBaseStatsList() {
    const wrap = document.getElementById('mrBaseStatsList');
    const badge = document.getElementById('mrBaseStatCountBadge');
    if (!wrap) return;
    wrap.innerHTML = '';

    const item = curItem();
    const keys = Object.keys(item.baseStats || {});
    if (badge) badge.textContent = keys.length;

    if (keys.length === 0) {
      wrap.innerHTML = '<div style="font-size:0.8rem; color:var(--text-dark);">Không có chỉ số cố định (Vật phẩm chỉ chứa các dòng Random giống mẫu VONGTAYDONG).</div>';
      return;
    }

    keys.forEach(k => {
      const meta = ALL_STAT_LOOKUP[k] || { vi: k, type: 'num' };
      const row = document.createElement('div');
      row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:10px; background:rgba(0,0,0,0.22); padding:7px 11px; border-radius:8px; border:1px solid rgba(255,255,255,0.06);';
      row.innerHTML = `
        <div><strong style="font-size:0.84rem;">${escHtml(meta.vi)}</strong> <code style="font-size:0.74rem;">${escHtml(k)}</code></div>
        <div style="display:flex; gap:6px; align-items:center;">
          <input type="${meta.type === 'list' ? 'text' : 'number'}" step="any" class="mi-input mi-mono" style="width:${meta.type === 'list' ? '180px' : '95px'}; padding:5px 8px; font-size:0.82rem;" value="${escHtml(item.baseStats[k])}">
          <button type="button" class="mi-chip-btn mi-chip-btn--danger" style="padding:3px 8px;">✕</button>
        </div>
      `;
      row.querySelector('input').addEventListener('input', e => {
        item.baseStats[k] = e.target.value;
        refreshAllOutputs(false);
      });
      row.querySelector('button').addEventListener('click', () => {
        delete item.baseStats[k];
        renderBaseStatsList();
        refreshAllOutputs(false);
      });
      wrap.appendChild(row);
    });
  }

  function renderBalancedGroups() {
    const container = document.getElementById('mrGroupsContainer');
    if (!container) return;
    container.innerHTML = '';

    const item = curItem();
    if (!item.pool) item.pool = createDefaultPool(true);
    const branches = collectActiveBranches(item);
    const probMap = {};
    branches.forEach(b => { probMap[b.yamlKey] = b.probPercent; });

    BALANCED_GROUPS.forEach(group => {
      const activeCount = group.stats.filter(s => item.pool[s.id]?.enabled).length;
      const card = document.createElement('div');
      card.className = 'mr-group-card';

      card.innerHTML = `
        <div class="mr-group-card__header">
          <div class="mr-group-title">
            <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${group.color};"></span>
            <span>${escHtml(group.title)}</span>
            <span class="mr-group-prob-pill">${activeCount}/${group.stats.length} dòng</span>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="mi-chip-btn mr-grp-toggle" style="padding:4px 10px; font-size:0.76rem;">
              ${activeCount === group.stats.length ? 'Tắt nhóm' : '✓ Bật cả nhóm'}
            </button>
          </div>
        </div>
        <div class="mr-mod-rows"></div>
      `;

      card.querySelector('.mr-grp-toggle').addEventListener('click', () => {
        const turnOn = activeCount < group.stats.length;
        group.stats.forEach(s => {
          if (!item.pool[s.id]) {
            item.pool[s.id] = { enabled: turnOn, range: false, val: s.def, min: s.def, max: roundSmart(s.def * 1.5), chance: 1, weight: 1.0, prefix: '', suffix: '' };
          } else {
            item.pool[s.id].enabled = turnOn;
          }
        });
        renderBalancedGroups();
        refreshAllOutputs(true);
      });

      const rowsWrap = card.querySelector('.mr-mod-rows');
      group.stats.forEach(st => {
        if (!item.pool[st.id]) {
          item.pool[st.id] = { enabled: false, range: false, val: st.def, min: st.def, max: roundSmart(st.def * 1.5), chance: 1, weight: 1.0, prefix: '', suffix: '' };
        }
        const entry = item.pool[st.id];
        const hasAffix = Boolean((entry.prefix && entry.prefix.trim()) || (entry.suffix && entry.suffix.trim()) || entry.showAffix);
        const pctText = entry.enabled && probMap[st.key] !== undefined ? `${probMap[st.key].toFixed(1)}%` : 'Tắt';

        const row = document.createElement('div');
        row.className = 'mr-mod-row' + (entry.enabled ? '' : ' disabled');
        row.innerHTML = `
          <div class="mr-mod-row__main">
            <label class="mr-mod-row__left" style="cursor:pointer;">
              <input type="checkbox" class="mr-chk-enable" ${entry.enabled ? 'checked' : ''}>
              <span class="mr-mod-key-tag">${escHtml(st.key)}</span>
              <div>
                <div class="mr-mod-name">${escHtml(st.vi)} ${st.unit ? `<small style="color:var(--text-dark)">(${st.unit})</small>` : ''}</div>
                <div class="mr-mod-id">${escHtml(st.id)}</div>
              </div>
            </label>
            <div class="mr-mod-row__right">
              <button type="button" class="mr-mode-toggle ${entry.range ? 'is-range' : ''}" title="Chuyển giữa Số cố định và Khoảng ngẫu nhiên Min ~ Max">
                ${entry.range ? 'Min ~ Max' : 'Cố định'}
              </button>
              ${entry.range ? `
                <input type="number" step="any" class="mi-input mi-mono mr-val-input mr-inp-min" placeholder="Min" value="${escHtml(entry.min)}">
                <span style="color:var(--text-dark); font-size:0.8rem;">~</span>
                <input type="number" step="any" class="mi-input mi-mono mr-val-input mr-inp-max" placeholder="Max" value="${escHtml(entry.max)}">
              ` : `
                <input type="number" step="any" class="mi-input mi-mono mr-val-input mr-inp-val" value="${escHtml(entry.val)}">
              `}
              ${state.unlockChanceWeight ? `
                <input type="number" step="0.05" min="0" max="1" class="mi-input mi-mono mr-inp-chance" style="width:64px; padding:5px 6px; font-size:0.78rem;" title="Chance (0.0 - 1.0)" value="${escHtml(entry.chance ?? 1)}">
                <input type="number" step="0.5" min="0" class="mi-input mi-mono mr-inp-weight" style="width:58px; padding:5px 6px; font-size:0.78rem;" title="Weight (Tốn capacity)" value="${escHtml(entry.weight ?? 1)}">
              ` : ''}
              <button type="button" class="mi-chip-btn mr-btn-affix" style="padding:4px 7px; font-size:0.75rem; ${hasAffix ? 'border-color:var(--accent-1); color:var(--accent-1);' : ''}" title="Gắn Prefix / Suffix đổi tên vật phẩm khi trúng dòng này">🏷️</button>
              <span class="mr-prob-tag" data-mr-prob-key="${escHtml(st.key)}">${pctText}</span>
            </div>
          </div>
          ${hasAffix ? `
            <div class="mr-mod-row__sub">
              <span style="font-size:0.75rem; color:var(--text-muted);">Danh hiệu tên khi trúng:</span>
              <input type="text" class="mi-input mr-inp-prefix" style="flex:1; min-width:130px; padding:5px 9px; font-size:0.8rem;" placeholder="Prefix đầu tên (VD: &c[Cuồng Nộ])" value="${escHtml(entry.prefix || '')}">
              <input type="text" class="mi-input mr-inp-suffix" style="flex:1; min-width:130px; padding:5px 9px; font-size:0.8rem;" placeholder="Suffix cuối tên (VD: &6Của Chiến Thần)" value="${escHtml(entry.suffix || '')}">
            </div>
          ` : ''}
        `;

        row.querySelector('.mr-chk-enable').addEventListener('change', e => {
          entry.enabled = e.target.checked;
          renderBalancedGroups();
          refreshAllOutputs(true);
        });

        row.querySelector('.mr-mode-toggle').addEventListener('click', () => {
          entry.range = !entry.range;
          if (entry.range) {
            entry.min = Number(entry.val) || st.def;
            entry.max = entry.max > entry.min ? entry.max : roundSmart(entry.min * 1.5 || 1);
          } else {
            entry.val = Number(entry.min) || st.def;
          }
          renderBalancedGroups();
          refreshAllOutputs(true);
        });

        row.querySelector('.mr-inp-val')?.addEventListener('input', e => {
          entry.val = e.target.value;
          entry.min = e.target.value;
          refreshAllOutputs(true);
        });
        row.querySelector('.mr-inp-min')?.addEventListener('input', e => { entry.min = e.target.value; refreshAllOutputs(true); });
        row.querySelector('.mr-inp-max')?.addEventListener('input', e => { entry.max = e.target.value; refreshAllOutputs(true); });
        row.querySelector('.mr-inp-chance')?.addEventListener('input', e => { entry.chance = e.target.value; refreshAllOutputs(true); });
        row.querySelector('.mr-inp-weight')?.addEventListener('input', e => { entry.weight = e.target.value; refreshAllOutputs(true); });

        row.querySelector('.mr-btn-affix').addEventListener('click', () => {
          entry.showAffix = !hasAffix;
          if (!entry.showAffix) { entry.prefix = ''; entry.suffix = ''; }
          renderBalancedGroups();
          refreshAllOutputs(false);
        });

        row.querySelector('.mr-inp-prefix')?.addEventListener('input', e => { entry.prefix = e.target.value; refreshAllOutputs(false); });
        row.querySelector('.mr-inp-suffix')?.addEventListener('input', e => { entry.suffix = e.target.value; refreshAllOutputs(false); });

        rowsWrap.appendChild(row);
      });

      container.appendChild(card);
    });
  }

  function renderCombos() {
    const wrap = document.getElementById('mrCombosList');
    if (!wrap) return;
    wrap.innerHTML = '';

    const item = curItem();
    if (!item.combos || item.combos.length === 0) {
      wrap.innerHTML = '<div style="font-size:0.82rem; color:var(--text-dark);">Chưa có gói Combo nào.</div>';
      return;
    }

    const statOptionsHtml = Object.values(ALL_STAT_LOOKUP)
      .filter(s => !s.baseOnly)
      .map(s => `<option value="${s.id}">${escHtml(s.vi)} (${s.id})</option>`)
      .join('');

    item.combos.forEach((cb, idx) => {
      const card = document.createElement('div');
      card.className = 'mi-card-item';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="mr-mod-key-tag">combo_${idx + 1}</span>
            <input type="text" class="mi-input cb-name" style="width:200px; padding:5px 9px; font-size:0.83rem;" placeholder="Tên ghi chú gói Combo..." value="${escHtml(cb.name || '')}">
          </div>
          <div style="display:flex; gap:6px; align-items:center;">
            <span style="font-size:0.75rem; color:var(--text-muted);">Chance:</span>
            <input type="number" step="0.05" min="0" max="1" class="mi-input mi-mono cb-chance" style="width:65px; padding:5px 7px; font-size:0.8rem;" value="${escHtml(cb.chance ?? 1)}">
            <button type="button" class="mi-chip-btn cb-add-stat">+ Dòng chỉ số</button>
            <button type="button" class="mi-chip-btn mi-chip-btn--danger cb-del">✕</button>
          </div>
        </div>
        <div class="cb-stats-rows" style="display:flex; flex-direction:column; gap:7px; margin-bottom:8px;"></div>
        <div class="mi-grid-2">
          <input type="text" class="mi-input cb-prefix" style="padding:6px 10px; font-size:0.8rem;" placeholder="Prefix đầu tên (VD: &6[Thần Uy])" value="${escHtml(cb.prefix || '')}">
          <input type="text" class="mi-input cb-suffix" style="padding:6px 10px; font-size:0.8rem;" placeholder="Suffix cuối tên (VD: &eSong Tuyệt)" value="${escHtml(cb.suffix || '')}">
        </div>
      `;

      card.querySelector('.cb-name').addEventListener('input', e => { cb.name = e.target.value; refreshAllOutputs(false); });
      card.querySelector('.cb-chance').addEventListener('input', e => { cb.chance = e.target.value; refreshAllOutputs(true); });
      card.querySelector('.cb-prefix').addEventListener('input', e => { cb.prefix = e.target.value; refreshAllOutputs(false); });
      card.querySelector('.cb-suffix').addEventListener('input', e => { cb.suffix = e.target.value; refreshAllOutputs(false); });
      card.querySelector('.cb-add-stat').addEventListener('click', () => {
        cb.stats.push({ id: 'critical-strike-chance', range: false, val: 5, min: 5, max: 8 });
        renderCombos();
        refreshAllOutputs(true);
      });
      card.querySelector('.cb-del').addEventListener('click', () => {
        item.combos.splice(idx, 1);
        renderCombos();
        refreshAllOutputs(true);
      });

      const sWrap = card.querySelector('.cb-stats-rows');
      (cb.stats || []).forEach((st, sIdx) => {
        const sRow = document.createElement('div');
        sRow.style.cssText = 'display:flex; gap:7px; align-items:center; flex-wrap:wrap;';
        sRow.innerHTML = `
          <select class="mi-select cb-st-id" style="flex:1; min-width:190px; padding:6px 10px; font-size:0.82rem;">${statOptionsHtml}</select>
          <button type="button" class="mr-mode-toggle ${st.range ? 'is-range' : ''}">${st.range ? 'Min~Max' : 'Cố định'}</button>
          ${st.range ? `
            <input type="number" step="any" class="mi-input mi-mono mr-val-input cb-st-min" value="${escHtml(st.min ?? 5)}">
            <span>~</span>
            <input type="number" step="any" class="mi-input mi-mono mr-val-input cb-st-max" value="${escHtml(st.max ?? 8)}">
          ` : `
            <input type="number" step="any" class="mi-input mi-mono mr-val-input cb-st-val" value="${escHtml(st.val ?? 5)}">
          `}
          ${cb.stats.length > 1 ? `<button type="button" class="mi-chip-btn mi-chip-btn--danger cb-st-del" style="padding:4px 8px;">✕</button>` : ''}
        `;
        const sel = sRow.querySelector('.cb-st-id');
        sel.value = st.id;
        sel.addEventListener('change', e => { st.id = e.target.value; refreshAllOutputs(true); });
        sRow.querySelector('.mr-mode-toggle').addEventListener('click', () => {
          st.range = !st.range;
          if (st.range) { st.min = Number(st.val) || 5; st.max = roundSmart(st.min * 1.5); }
          else { st.val = Number(st.min) || 5; }
          renderCombos();
          refreshAllOutputs(true);
        });
        sRow.querySelector('.cb-st-val')?.addEventListener('input', e => { st.val = e.target.value; refreshAllOutputs(true); });
        sRow.querySelector('.cb-st-min')?.addEventListener('input', e => { st.min = e.target.value; refreshAllOutputs(true); });
        sRow.querySelector('.cb-st-max')?.addEventListener('input', e => { st.max = e.target.value; refreshAllOutputs(true); });
        sRow.querySelector('.cb-st-del')?.addEventListener('click', () => {
          cb.stats.splice(sIdx, 1);
          renderCombos();
          refreshAllOutputs(true);
        });
        sWrap.appendChild(sRow);
      });

      wrap.appendChild(card);
    });
  }

  function renderExtras() {
    const wrap = document.getElementById('mrExtraModifiersList');
    if (!wrap) return;
    wrap.innerHTML = '';

    const item = curItem();
    if (!item.extras || item.extras.length === 0) return;

    item.extras.forEach((ex, idx) => {
      const meta = ALL_STAT_LOOKUP[ex.id] || { vi: ex.id };
      const row = document.createElement('div');
      row.className = 'mr-mod-row';
      row.innerHTML = `
        <div class="mr-mod-row__main">
          <div class="mr-mod-row__left">
            <span class="mr-mod-key-tag">6${idx === 0 ? '' : String.fromCharCode(96 + idx)}</span>
            <div>
              <div class="mr-mod-name">${escHtml(meta.vi)}</div>
              <div class="mr-mod-id">${escHtml(ex.id)}</div>
            </div>
          </div>
          <div class="mr-mod-row__right">
            <button type="button" class="mr-mode-toggle ${ex.range ? 'is-range' : ''}">${ex.range ? 'Min~Max' : 'Cố định'}</button>
            ${ex.range ? `
              <input type="number" step="any" class="mi-input mi-mono mr-val-input ex-min" value="${escHtml(ex.min)}">
              <span>~</span>
              <input type="number" step="any" class="mi-input mi-mono mr-val-input ex-max" value="${escHtml(ex.max)}">
            ` : `
              <input type="number" step="any" class="mi-input mi-mono mr-val-input ex-val" value="${escHtml(ex.val)}">
            `}
            <button type="button" class="mi-chip-btn mi-chip-btn--danger ex-del" style="padding:4px 8px;">✕</button>
          </div>
        </div>
      `;
      row.querySelector('.mr-mode-toggle').addEventListener('click', () => {
        ex.range = !ex.range;
        renderExtras();
        refreshAllOutputs(true);
      });
      row.querySelector('.ex-val')?.addEventListener('input', e => { ex.val = e.target.value; refreshAllOutputs(true); });
      row.querySelector('.ex-min')?.addEventListener('input', e => { ex.min = e.target.value; refreshAllOutputs(true); });
      row.querySelector('.ex-max')?.addEventListener('input', e => { ex.max = e.target.value; refreshAllOutputs(true); });
      row.querySelector('.ex-del').addEventListener('click', () => {
        item.extras.splice(idx, 1);
        renderExtras();
        refreshAllOutputs(true);
      });
      wrap.appendChild(row);
    });
  }

  function loadItemToUI() {
    const item = curItem();
    renderItemTabs();

    document.getElementById('mrColorFormat').value = state.colorFormat;
    document.getElementById('mrEmitComments').checked = state.emitComments;
    document.getElementById('mrShowRpGlyphs').checked = state.showRpGlyphs;

    document.getElementById('mrItemId').value = item.id || '';
    const typeSel = document.getElementById('mrItemType');
    if (typeSel) typeSel.value = SERVER_TYPES[item.type] ? item.type : 'BRACELET';
    document.getElementById('mrMaterial').value = item.material || 'PAPER';
    document.getElementById('mrDisplayName').value = item.name || '';
    document.getElementById('mrLore').value = (item.lore || []).join('\n');
    document.getElementById('mrTier').value = item.tier || '';
    document.getElementById('mrCustomModelData').value = item.customModelData ?? '';
    document.getElementById('mrItemSet').value = item.itemSet || '';

    const capSel = document.getElementById('mrCapBase');
    const capVal = String(item.capBase || 1);
    if (!Array.from(capSel.options).some(o => o.value === capVal)) {
      const opt = document.createElement('option');
      opt.value = capVal;
      opt.textContent = `Nhận ${capVal} dòng ngẫu nhiên (base: ${capVal})`;
      capSel.appendChild(opt);
    }
    capSel.value = capVal;
    document.getElementById('mrCapScale').value = item.capScale ?? 1;

    if (item.extras && item.extras.length > 0) {
      state.unlockExtraStats = true;
      document.getElementById('mrUnlockExtraStats').checked = true;
      document.getElementById('mrExtraStatsBox').style.display = 'block';
    }

    renderBaseStatsList();
    renderBalancedGroups();
    renderCombos();
    renderExtras();
    refreshAllOutputs(true);
  }

  // =========================================================================
  // BỘ IMPORT YAML CHỐNG MẤT NHÁNH TRÙNG KEY (DUPLICATE-KEY SAFE PARSER)
  // =========================================================================
  function stripInlineYamlComment(str) {
    let inSingle = false, inDouble = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'" && !inDouble) inSingle = !inSingle;
      else if (ch === '"' && !inSingle) inDouble = !inDouble;
      else if (ch === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(str[i - 1]))) {
        return str.slice(0, i).trim();
      }
    }
    return str.trim();
  }

  function unquoteYaml(val) {
    const s = stripInlineYamlComment(val);
    if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
      const q = s[0];
      const body = s.slice(1, -1);
      return q === "'" ? body.replace(/''/g, "'") : body.replace(/\\"/g, '"');
    }
    return s;
  }

  function parseDuplicateSafeYaml(yamlText) {
    const rawLines = yamlText.replace(/\r\n/g, '\n').split('\n');
    const cleanLines = [];
    for (const raw of rawLines) {
      if (!raw.trim() || raw.trim().startsWith('#')) continue;
      const indent = raw.match(/^\s*/)[0].length;
      cleanLines.push({ indent, text: raw.trim() });
    }

    let idx = 0;
    let duplicateFixedCount = 0;

    function parseBlock(minIndent) {
      if (idx >= cleanLines.length || cleanLines[idx].indent < minIndent) return null;

      if (cleanLines[idx].text.startsWith('- ') || cleanLines[idx].text === '-') {
        const arr = [];
        const baseIndent = cleanLines[idx].indent;
        while (idx < cleanLines.length && cleanLines[idx].indent === baseIndent && (cleanLines[idx].text.startsWith('- ') || cleanLines[idx].text === '-')) {
          arr.push(unquoteYaml(cleanLines[idx].text.slice(1).trim()));
          idx++;
        }
        return arr;
      }

      const obj = {};
      const baseIndent = cleanLines[idx].indent;
      while (idx < cleanLines.length && cleanLines[idx].indent === baseIndent) {
        const line = cleanLines[idx].text;
        const colonIdx = line.indexOf(':');
        if (colonIdx === -1) { idx++; continue; }
        let rawKey = unquoteYaml(line.slice(0, colonIdx));
        const rest = line.slice(colonIdx + 1).trim();
        idx++;

        // Nếu bị trùng mã key (ví dụ trùng 2, 2a, 2b, 2c), tự động nối hậu tố tạm để giữ toàn bộ dữ liệu!
        if (Object.prototype.hasOwnProperty.call(obj, rawKey)) {
          duplicateFixedCount++;
          rawKey = `${rawKey}__dup_${duplicateFixedCount}`;
        }

        if (rest === '' || rest.startsWith('#')) {
          if (idx < cleanLines.length && cleanLines[idx].indent > baseIndent) {
            obj[rawKey] = parseBlock(cleanLines[idx].indent);
          } else {
            obj[rawKey] = {};
          }
        } else {
          const val = unquoteYaml(rest);
          if (val === 'true') obj[rawKey] = true;
          else if (val === 'false') obj[rawKey] = false;
          else if (val !== '' && !isNaN(Number(val))) obj[rawKey] = Number(val);
          else obj[rawKey] = val;
        }
      }
      return obj;
    }

    return { tree: parseBlock(0), duplicateFixedCount };
  }

  function convertTreeToRandomItems(tree, fallbackType = 'BRACELET') {
    if (!tree || typeof tree !== 'object') return [];
    const items = [];

    for (const [rawId, node] of Object.entries(tree)) {
      if (!node || typeof node !== 'object') continue;
      const base = node.base || {};
      const opt = node.option || {};
      const mods = node.modifiers || {};

      const item = {
        id: String(rawId).replace(/__dup_\d+$/, '').toUpperCase(),
        type: fallbackType,
        material: String(base.material || 'PAPER').toUpperCase(),
        name: base.name !== undefined ? String(base.name) : '',
        lore: Array.isArray(base.lore) ? base.lore.map(String) : [],
        tier: base.tier ? String(base.tier).toUpperCase() : '',
        customModelData: base['custom-model-data'] ?? '',
        itemSet: base.set ? String(base.set).toUpperCase() : '',
        baseStats: {},
        capBase: opt.capacity?.base ?? (typeof opt.capacity === 'number' ? opt.capacity : 1),
        capScale: opt.capacity?.scale ?? 1,
        pool: createDefaultPool(false),
        combos: [],
        extras: []
      };

      const reservedBase = new Set(['material', 'name', 'lore', 'tier', 'custom-model-data', 'set']);
      for (const [bk, bv] of Object.entries(base)) {
        if (reservedBase.has(bk)) continue;
        item.baseStats[bk] = Array.isArray(bv) ? bv.join(', ') : bv;
      }

      for (const [mKey, mObj] of Object.entries(mods)) {
        if (!mObj || typeof mObj !== 'object' || !mObj.stats) continue;
        const statEntries = Object.entries(mObj.stats);
        const chance = mObj.chance ?? 1;
        const weight = mObj.weight ?? 1.0;
        const prefix = mObj.prefix ? String(mObj.prefix) : '';
        const suffix = mObj.suffix ? String(mObj.suffix) : '';

        if (statEntries.length > 1) {
          // Đưa vào Gói Combo
          item.combos.push({
            name: mKey.replace(/__dup_\d+$/, ''),
            chance,
            weight,
            prefix,
            suffix,
            stats: statEntries.map(([sid, sval]) => {
              if (sval && typeof sval === 'object' && ('min' in sval || 'max' in sval)) {
                return { id: sid, range: true, val: sval.min ?? 0, min: sval.min ?? 0, max: sval.max ?? sval.min ?? 0 };
              }
              const n = Number(sval) || 0;
              return { id: sid, range: false, val: n, min: n, max: roundSmart(n * 1.5) };
            })
          });
        } else if (statEntries.length === 1) {
          const [sid, sval] = statEntries[0];
          const isRange = Boolean(sval && typeof sval === 'object' && ('min' in sval || 'max' in sval));
          const minV = isRange ? (Number(sval.min) || 0) : (Number(sval) || 0);
          const maxV = isRange ? (Number(sval.max) || minV) : roundSmart(minV * 1.5);

          if (ALL_STAT_LOOKUP[sid]?.isBalanced21) {
            item.pool[sid] = {
              enabled: true,
              range: isRange,
              val: minV,
              min: minV,
              max: maxV,
              chance,
              weight,
              prefix,
              suffix,
              showAffix: Boolean(prefix || suffix)
            };
          } else {
            item.extras.push({
              id: sid,
              enabled: true,
              range: isRange,
              val: minV,
              min: minV,
              max: maxV,
              chance,
              weight,
              prefix,
              suffix
            });
          }
        }
      }

      items.push(item);
    }
    return items;
  }

  // =========================================================================
  // SỰ KIỆN TƯƠNG TÁC & TIỆN ÍCH HÀNG LOẠT (BATCH BALANCER / NEXT TIER)
  // =========================================================================
  function multiplyItemPool(item, mult) {
    if (!mult || isNaN(mult)) return;
    Object.values(item.pool || {}).forEach(entry => {
      if (!entry.enabled) return;
      entry.val = roundSmart((Number(entry.val) || 0) * mult);
      entry.min = roundSmart((Number(entry.min) || 0) * mult);
      entry.max = roundSmart((Number(entry.max) || 0) * mult);
    });
    (item.combos || []).forEach(cb => {
      (cb.stats || []).forEach(st => {
        st.val = roundSmart((Number(st.val) || 0) * mult);
        st.min = roundSmart((Number(st.min) || 0) * mult);
        st.max = roundSmart((Number(st.max) || 0) * mult);
      });
    });
    (item.extras || []).forEach(ex => {
      ex.val = roundSmart((Number(ex.val) || 0) * mult);
      ex.min = roundSmart((Number(ex.min) || 0) * mult);
      ex.max = roundSmart((Number(ex.max) || 0) * mult);
    });
  }

  function suggestNextTierIdentity(oldId, oldName) {
    const ladder = [
      { idFrom: 'DONG', idTo: 'BAC', nameFrom: /Đồng/gi, nameTo: 'Bạc', colorTo: '&f' },
      { idFrom: 'BAC', idTo: 'VANG', nameFrom: /Bạc/gi, nameTo: 'Vàng', colorTo: '&e' },
      { idFrom: 'VANG', idTo: 'BACHKIM', nameFrom: /Vàng/gi, nameTo: 'Bạch Kim', colorTo: '&b' },
      { idFrom: 'BACHKIM', idTo: 'KIMCUONG', nameFrom: /Bạch Kim/gi, nameTo: 'Kim Cương', colorTo: '&3' },
      { idFrom: 'KIMCUONG', idTo: 'THANTHOAI', nameFrom: /Kim Cương/gi, nameTo: 'Thần Thoại', colorTo: '&c' }
    ];
    for (const step of ladder) {
      if (oldId.includes(step.idFrom)) {
        const newId = oldId.replace(step.idFrom, step.idTo);
        let newName = oldName;
        if (step.nameFrom.test(oldName)) {
          newName = oldName.replace(step.nameFrom, step.nameTo).replace(/^&[0-9a-f]/i, step.colorTo);
        }
        return { id: newId, name: newName };
      }
    }
    return { id: `${oldId}_TIER2`, name: `${oldName} &e(+)` };
  }

  function initRandomMMOItemsStudio() {
    if (!document.getElementById('page-mmoitems-random')) return;

    // Đổ danh sách Base Stat Picker & Extra Stat Select
    const basePicker = document.getElementById('mrBaseStatPicker');
    if (basePicker) {
      EXTRA_SERVER_STATS.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = `${s.vi} (${s.id})`;
        basePicker.appendChild(opt);
      });
    }

    const extraSel = document.getElementById('mrExtraStatSelect');
    if (extraSel) {
      EXTRA_SERVER_STATS.filter(s => !s.baseOnly).forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = `${s.vi} (${s.id})`;
        extraSel.appendChild(opt);
      });
    }

    loadStorage();

    // Presets
    document.getElementById('mrPresetSelect')?.addEventListener('change', e => {
      const k = e.target.value;
      if (k && PRESETS[k]) {
        state.items[state.currentIndex] = PRESETS[k]();
        state.lastRollResult = null;
        loadItemToUI();
      }
      e.target.value = '';
    });

    document.getElementById('mrResetBtn')?.addEventListener('click', () => {
      if (!confirm('Đặt lại danh sách Random Item về mẫu Vòng Tay Đồng mặc định?')) return;
      state.items = [createVongTayDongPreset()];
      state.currentIndex = 0;
      state.lastRollResult = null;
      loadItemToUI();
    });

    // Multi-item bar
    document.getElementById('mrAddItemBtn')?.addEventListener('click', () => {
      const next = createVongTayDongPreset();
      next.id = `RANDOM_ITEM_${state.items.length + 1}`;
      next.type = curItem().type || 'BRACELET';
      state.items.push(next);
      state.currentIndex = state.items.length - 1;
      state.lastRollResult = null;
      loadItemToUI();
    });

    document.getElementById('mrNextTierBtn')?.addEventListener('click', () => {
      const factorStr = prompt('Nhập hệ số nhân chỉ số cho bậc trang bị tiếp theo (VD: 1.5 để tăng 50% sức mạnh):', '1.5');
      if (!factorStr) return;
      const mult = parseFloat(factorStr);
      if (isNaN(mult) || mult <= 0) return;

      const clone = JSON.parse(JSON.stringify(curItem()));
      const nextIdent = suggestNextTierIdentity(clone.id || 'ITEM', clone.name || '');
      clone.id = nextIdent.id;
      clone.name = nextIdent.name;
      multiplyItemPool(clone, mult);

      state.items.splice(state.currentIndex + 1, 0, clone);
      state.currentIndex += 1;
      state.lastRollResult = null;
      loadItemToUI();
    });

    document.getElementById('mrDupItemBtn')?.addEventListener('click', () => {
      const clone = JSON.parse(JSON.stringify(curItem()));
      clone.id = `${clone.id}_COPY`;
      state.items.splice(state.currentIndex + 1, 0, clone);
      state.currentIndex += 1;
      state.lastRollResult = null;
      loadItemToUI();
    });

    document.getElementById('mrDelItemBtn')?.addEventListener('click', () => {
      if (state.items.length <= 1) {
        state.items = [createVongTayDongPreset()];
        state.currentIndex = 0;
      } else {
        state.items.splice(state.currentIndex, 1);
        state.currentIndex = Math.max(0, state.currentIndex - 1);
      }
      state.lastRollResult = null;
      loadItemToUI();
    });

    // Base & Option inputs
    document.getElementById('mrColorFormat')?.addEventListener('change', e => {
      state.colorFormat = e.target.value;
      saveStorage();
    });

    document.getElementById('mrItemId')?.addEventListener('input', e => {
      curItem().id = e.target.value.toUpperCase().replace(/\s+/g, '_');
      renderItemTabs();
      refreshAllOutputs(false);
    });

    document.getElementById('mrItemType')?.addEventListener('change', e => {
      const prevT = curItem().type;
      const newT = e.target.value;
      curItem().type = newT;
      if (!curItem().material || curItem().material === SERVER_TYPES[prevT]?.mat) {
        curItem().material = SERVER_TYPES[newT]?.mat || 'PAPER';
        document.getElementById('mrMaterial').value = curItem().material;
      }
      renderItemTabs();
      refreshAllOutputs(false);
    });

    document.getElementById('mrMaterial')?.addEventListener('input', e => {
      curItem().material = e.target.value.toUpperCase().trim();
      refreshAllOutputs(false);
    });

    document.getElementById('mrDisplayName')?.addEventListener('input', e => {
      curItem().name = e.target.value;
      refreshAllOutputs(false);
    });

    document.getElementById('mrLore')?.addEventListener('input', e => {
      curItem().lore = e.target.value ? e.target.value.split('\n') : [];
      refreshAllOutputs(false);
    });

    document.getElementById('mrTier')?.addEventListener('change', e => { curItem().tier = e.target.value; refreshAllOutputs(false); });
    document.getElementById('mrCustomModelData')?.addEventListener('input', e => { curItem().customModelData = e.target.value; refreshAllOutputs(false); });
    document.getElementById('mrItemSet')?.addEventListener('input', e => { curItem().itemSet = e.target.value; refreshAllOutputs(false); });

    basePicker?.addEventListener('change', e => {
      const k = e.target.value;
      if (!k) return;
      const meta = ALL_STAT_LOOKUP[k];
      if (!curItem().baseStats) curItem().baseStats = {};
      if (curItem().baseStats[k] === undefined) {
        curItem().baseStats[k] = meta ? meta.def : 10;
      }
      e.target.value = '';
      renderBaseStatsList();
      refreshAllOutputs(false);
    });

    document.getElementById('mrCapBase')?.addEventListener('change', e => {
      curItem().capBase = Number(e.target.value) || 1;
      renderItemTabs();
      refreshAllOutputs(true);
    });

    document.getElementById('mrEmitComments')?.addEventListener('change', e => {
      state.emitComments = e.target.checked;
      refreshAllOutputs(false);
    });

    document.getElementById('mrToggleAdvOptionBtn')?.addEventListener('click', () => {
      const box = document.getElementById('mrAdvOptionBox');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });

    document.getElementById('mrCapScale')?.addEventListener('input', e => {
      curItem().capScale = e.target.value;
      refreshAllOutputs(false);
    });

    document.getElementById('mrUnlockChanceWeight')?.addEventListener('change', e => {
      state.unlockChanceWeight = e.target.checked;
      renderBalancedGroups();
    });

    // Quick Gradient Popover
    const gradPop = document.getElementById('mrGradPopover');
    const useCol3 = document.getElementById('mrGradUseCol3');
    const col3Inp = document.getElementById('mrGradCol3');

    document.getElementById('mrOpenGradBtn')?.addEventListener('click', () => {
      const hidden = gradPop.style.display === 'none';
      gradPop.style.display = hidden ? 'block' : 'none';
      if (hidden) {
        const rawInp = document.getElementById('mrGradRawText');
        if (!rawInp.value) {
          rawInp.value = (curItem().name || '').replace(/&#[0-9a-fA-F]{6}|[&§][0-9a-fk-or]|<[^>]+>/g, '').trim() || 'Vòng Tay Đồng';
        }
      }
    });
    document.getElementById('mrCloseGradBtn')?.addEventListener('click', () => { gradPop.style.display = 'none'; });
    useCol3?.addEventListener('change', () => { col3Inp.style.display = useCol3.checked ? 'inline-block' : 'none'; });

    function computeGrad() {
      const raw = document.getElementById('mrGradRawText').value;
      const stops = [document.getElementById('mrGradCol1').value, document.getElementById('mrGradCol2').value];
      if (useCol3.checked) stops.push(col3Inp.value);
      return buildGradientText(raw, stops, document.getElementById('mrGradBold').checked, state.colorFormat);
    }

    document.getElementById('mrApplyGradName')?.addEventListener('click', () => {
      const res = computeGrad();
      if (!res) return;
      curItem().name = res;
      document.getElementById('mrDisplayName').value = res;
      refreshAllOutputs(false);
    });

    document.getElementById('mrApplyGradLore')?.addEventListener('click', () => {
      const res = computeGrad();
      if (!res) return;
      if (!curItem().lore) curItem().lore = [];
      curItem().lore.push(res);
      document.getElementById('mrLore').value = curItem().lore.join('\n');
      refreshAllOutputs(false);
    });

    // Batch Balancer Actions
    document.getElementById('mrEnableAll21Btn')?.addEventListener('click', () => {
      BALANCED_GROUPS.forEach(g => g.stats.forEach(s => {
        if (!curItem().pool[s.id]) {
          curItem().pool[s.id] = { enabled: true, range: false, val: s.def, min: s.def, max: roundSmart(s.def * 1.5), chance: 1, weight: 1.0, prefix: '', suffix: '' };
        } else {
          curItem().pool[s.id].enabled = true;
        }
      }));
      renderBalancedGroups();
      refreshAllOutputs(true);
    });

    document.getElementById('mrDisableAllBtn')?.addEventListener('click', () => {
      Object.values(curItem().pool || {}).forEach(e => { e.enabled = false; });
      renderBalancedGroups();
      refreshAllOutputs(true);
    });

    document.querySelectorAll('[data-mr-mult]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mult = parseFloat(btn.getAttribute('data-mr-mult'));
        multiplyItemPool(curItem(), mult);
        renderBalancedGroups();
        renderCombos();
        renderExtras();
        refreshAllOutputs(true);
      });
    });

    document.getElementById('mrApplyCustomMultBtn')?.addEventListener('click', () => {
      const mult = parseFloat(document.getElementById('mrCustomMultInput').value);
      if (isNaN(mult) || mult <= 0) return;
      multiplyItemPool(curItem(), mult);
      renderBalancedGroups();
      renderCombos();
      renderExtras();
      refreshAllOutputs(true);
    });

    document.getElementById('mrAllToRangeBtn')?.addEventListener('click', () => {
      const spreadMode = parseFloat(document.getElementById('mrSpreadPreset').value) || 0.4;
      Object.values(curItem().pool || {}).forEach(entry => {
        if (!entry.enabled) return;
        const base = Number(entry.range ? entry.min : entry.val) || 1;
        entry.range = true;
        if (spreadMode === 0.25) {
          entry.min = roundSmart(base * 0.75);
          entry.max = roundSmart(base * 1.25);
        } else {
          entry.min = roundSmart(base);
          entry.max = roundSmart(base * (1 + spreadMode));
          if (entry.max <= entry.min) entry.max = roundSmart(entry.min + 1);
        }
      });
      renderBalancedGroups();
      refreshAllOutputs(true);
    });

    document.getElementById('mrAllToFlatBtn')?.addEventListener('click', () => {
      Object.values(curItem().pool || {}).forEach(entry => {
        if (!entry.enabled) return;
        if (entry.range) {
          entry.val = Number(entry.min) || Number(entry.val) || 1;
          entry.range = false;
        }
      });
      renderBalancedGroups();
      refreshAllOutputs(true);
    });

    // Combo & Extra stats
    document.getElementById('mrAddComboBtn')?.addEventListener('click', () => {
      if (!curItem().combos) curItem().combos = [];
      curItem().combos.push({
        name: `Combo Đặc Biệt #${curItem().combos.length + 1}`,
        chance: 1,
        weight: 1.0,
        prefix: '',
        suffix: '',
        stats: [
          { id: 'critical-strike-chance', range: false, val: 5, min: 5, max: 8 },
          { id: 'critical-strike-power', range: false, val: 15, min: 15, max: 22 }
        ]
      });
      renderCombos();
      refreshAllOutputs(true);
    });

    document.getElementById('mrUnlockExtraStats')?.addEventListener('change', e => {
      state.unlockExtraStats = e.target.checked;
      document.getElementById('mrExtraStatsBox').style.display = e.target.checked ? 'block' : 'none';
    });

    document.getElementById('mrAddExtraStatBtn')?.addEventListener('click', () => {
      const id = document.getElementById('mrExtraStatSelect').value;
      if (!id) return;
      const meta = ALL_STAT_LOOKUP[id];
      const def = meta ? meta.def : 10;
      if (!curItem().extras) curItem().extras = [];
      curItem().extras.push({ id, enabled: true, range: false, val: def, min: def, max: roundSmart(def * 1.5), chance: 1, weight: 1.0, prefix: '', suffix: '' });
      renderExtras();
      refreshAllOutputs(true);
    });

    // Right Column: Roll Simulator, Preview Mode & Output
    document.querySelectorAll('[data-mr-preview]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-mr-preview]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.previewMode = btn.getAttribute('data-mr-preview');
        renderPreviewAndProbabilities();
      });
    });

    document.getElementById('mrShowRpGlyphs')?.addEventListener('change', e => {
      state.showRpGlyphs = e.target.checked;
      renderPreviewAndProbabilities();
      saveStorage();
    });

    const rollBtn = document.getElementById('mrRollNowBtn');
    rollBtn?.addEventListener('click', () => {
      rollBtn.classList.add('rolling');
      setTimeout(() => rollBtn.classList.remove('rolling'), 150);
      simulateItemRoll();
      renderPreviewAndProbabilities();
    });

    document.querySelectorAll('[data-mr-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-mr-scope]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.yamlScope = btn.getAttribute('data-mr-scope');
        refreshAllOutputs(false);
      });
    });

    const copyBtn = document.getElementById('mrCopyYamlBtn');
    copyBtn?.addEventListener('click', () => {
      const yml = document.getElementById('mrYamlOutput').value;
      if (!yml) return;
      navigator.clipboard.writeText(yml).then(() => {
        const old = copyBtn.innerHTML;
        copyBtn.innerHTML = '✅ Đã Copy!';
        setTimeout(() => { copyBtn.innerHTML = old; }, 1800);
      });
    });

    document.getElementById('mrDownloadYamlBtn')?.addEventListener('click', () => {
      const yml = state.items.map(generateRandomItemYaml).join('\n\n') + '\n';
      const fileName = `${(curItem().type || 'BRACELET').toLowerCase()}_random.yml`;
      const blob = new Blob([yml], { type: 'text/yaml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    });

    // Import YAML Modal
    const importModal = document.getElementById('mrImportModal');
    const importErr = document.getElementById('mrImportError');
    document.getElementById('mrOpenImportBtn')?.addEventListener('click', () => {
      importErr.style.display = 'none';
      importModal.style.display = 'flex';
    });
    document.getElementById('mrCloseImportBtn')?.addEventListener('click', () => { importModal.style.display = 'none'; });
    importModal?.addEventListener('click', e => { if (e.target === importModal) importModal.style.display = 'none'; });

    function handleImport(mode) {
      const raw = document.getElementById('mrImportTextarea').value;
      if (!raw.trim()) {
        importErr.textContent = 'Vui lòng dán nội dung YAML vào ô bên trên.';
        importErr.style.display = 'block';
        return;
      }
      try {
        const { tree, duplicateFixedCount } = parseDuplicateSafeYaml(raw);
        const imported = convertTreeToRandomItems(tree, curItem().type || 'BRACELET');
        if (imported.length === 0) {
          importErr.textContent = 'Không tìm thấy vật phẩm hợp lệ trong đoạn YAML đã dán.';
          importErr.style.display = 'block';
          return;
        }
        if (mode === 'replace') {
          state.items = imported;
          state.currentIndex = 0;
        } else {
          state.items.push(...imported);
          state.currentIndex = state.items.length - imported.length;
        }
        importModal.style.display = 'none';
        document.getElementById('mrImportTextarea').value = '';
        state.lastRollResult = null;
        loadItemToUI();

        if (duplicateFixedCount > 0) {
          alert(`Đã phát hiện và tự động khôi phục ${duplicateFixedCount} nhánh chỉ số bị trùng mã key (VD: trùng 2, 2a, 2b, 2c) trong file YAML gốc của bạn!`);
        }
      } catch (err) {
        importErr.textContent = 'Lỗi phân tích YAML: ' + (err.message || err);
        importErr.style.display = 'block';
      }
    }

    document.getElementById('mrImportReplaceBtn')?.addEventListener('click', () => handleImport('replace'));
    document.getElementById('mrImportAppendBtn')?.addEventListener('click', () => handleImport('append'));

    loadItemToUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRandomMMOItemsStudio);
  } else {
    initRandomMMOItemsStudio();
  }
})();
