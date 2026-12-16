/* ==========================================================================
   SUSHI GANGS STUDIO — PERSONALIZED MMOITEMS CONFIG GENERATOR
   Đồng bộ 1:1 với item-tiers.yml, item-types.yml, lore-format.yml & stats.yml
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'sushi_mmoitems_workspace_v2';

  // =========================================================================
  // 1. CẤU HÌNH ITEM TYPES CHUẨN SERVER (item-types.yml)
  // =========================================================================
  const SERVER_TYPES = {
    SWORD:        { loreName: '&cVũ Khí Cận Chiến', mat: 'IRON_SWORD' },
    STAFF:        { loreName: '<#00E0FF>Pháp Khí', mat: 'DIAMOND_HOE' },
    BOW:          { loreName: '<#9EF908>Vũ Khí Tầm Xa', mat: 'BOW' },
    SHIELD:       { loreName: '<#FFB000> Khiên', mat: 'SHIELD' },
    OFF_CATALYST: { loreName: '<#FFB000>Phụ Kiện', mat: 'PRISMARINE_CRYSTALS' },
    ARMOR:        { loreName: '&eGiáp', mat: 'IRON_CHESTPLATE' },
    TOOL:         { loreName: '&aCông Cụ', mat: 'IRON_PICKAXE' },
    CONSUMABLE:   { loreName: '<#FFEE00>Vật Phẩm Tiêu Hao', mat: 'APPLE' },
    MATERIAL:     { loreName: '<#08F9AB>Nguyên Liệu', mat: 'PAPER' },
    GEM_STONE:    { loreName: '&aNgọc Khảm', mat: 'EMERALD' },
    SKIN:         { loreName: '&fSkin', mat: 'LEATHER' },
    BLOCK:        { loreName: '&7Block', mat: 'STONE' },
    // MMOInventory Custom Types
    RING:         { loreName: '<#A5FFDE>Nhẫn', mat: 'EMERALD' },
    AMULET:       { loreName: '<#A5FFDE>Vòng Cổ', mat: 'EMERALD' },
    BRACELET:     { loreName: '<#A5FFDE>Vòng Tay', mat: 'EMERALD' },
    CORE:         { loreName: '<#A5D0FF>Lõi', mat: 'EMERALD' },
    // Deprecated / Không dùng trên Server
    ACCESSORY:     { loreName: '&cĐừng Quan Tâm Đến Cái Này', mat: 'DIAMOND', deprecated: true },
    CATALYST:      { loreName: '&cĐừng Quan Tâm Đến Cái Này', mat: 'PRISMARINE_SHARD', deprecated: true },
    MAIN_CATALYST: { loreName: '&cĐừng Quan Tâm Đến Cái Này', mat: 'PRISMARINE_CRYSTALS', deprecated: true },
    ORNAMENT:      { loreName: '&cĐừng Quan Tâm Đến Cái Này', mat: 'GOLD_NUGGET', deprecated: true },
    MISCELLANEOUS: { loreName: '<#08F9AB>Nguyên Liệu &c(Không Động vào đây)', mat: 'PAPER', deprecated: true }
  };

  const MI_TYPES = Object.keys(SERVER_TYPES);

  // =========================================================================
  // 2. CẤU HÌNH ITEM TIERS CHUẨN SERVER (item-tiers.yml)
  // =========================================================================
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

  // Danh sách Material 1.20.4 / 1.21+ thông dụng
  const MI_MATERIALS = [
    'NETHERITE_SWORD', 'DIAMOND_SWORD', 'IRON_SWORD', 'GOLDEN_SWORD', 'STONE_SWORD', 'WOODEN_SWORD',
    'DIAMOND_HOE', 'IRON_HOE', 'GOLDEN_HOE', 'NETHERITE_HOE',
    'NETHERITE_AXE', 'DIAMOND_AXE', 'IRON_AXE', 'GOLDEN_AXE', 'TRIDENT', 'MACE',
    'BOW', 'CROSSBOW', 'SHIELD', 'BLAZE_ROD', 'BREEZE_ROD', 'STICK', 'BONE', 'FEATHER', 'AMETHYST_SHARD',
    'NETHERITE_HELMET', 'NETHERITE_CHESTPLATE', 'NETHERITE_LEGGINGS', 'NETHERITE_BOOTS',
    'DIAMOND_HELMET', 'DIAMOND_CHESTPLATE', 'DIAMOND_LEGGINGS', 'DIAMOND_BOOTS',
    'IRON_HELMET', 'IRON_CHESTPLATE', 'IRON_LEGGINGS', 'IRON_BOOTS',
    'GOLDEN_HELMET', 'GOLDEN_CHESTPLATE', 'GOLDEN_LEGGINGS', 'GOLDEN_BOOTS',
    'CHAINMAIL_HELMET', 'CHAINMAIL_CHESTPLATE', 'CHAINMAIL_LEGGINGS', 'CHAINMAIL_BOOTS',
    'LEATHER_HELMET', 'LEATHER_CHESTPLATE', 'LEATHER_LEGGINGS', 'LEATHER_BOOTS', 'TURTLE_HELMET', 'ELYTRA',
    'NETHERITE_PICKAXE', 'DIAMOND_PICKAXE', 'IRON_PICKAXE', 'NETHERITE_SHOVEL', 'SHEARS', 'FISHING_ROD',
    'EMERALD', 'DIAMOND', 'AMETHYST_CLUSTER', 'NETHER_STAR', 'ECHO_SHARD', 'HEART_OF_THE_SEA',
    'PRISMARINE_CRYSTALS', 'PRISMARINE_SHARD', 'ENDER_PEARL', 'ENDER_EYE', 'GHAST_TEAR', 'MAGMA_CREAM', 'DRAGON_BREATH',
    'QUARTZ', 'NETHERITE_INGOT', 'GOLD_INGOT', 'IRON_INGOT', 'COPPER_INGOT', 'COAL', 'REDSTONE', 'LAPIS_LAZULI',
    'APPLE', 'GOLDEN_APPLE', 'ENCHANTED_GOLDEN_APPLE', 'POTION', 'SPLASH_POTION', 'LINGERING_POTION', 'HONEY_BOTTLE',
    'GOLDEN_CARROT', 'COOKED_BEEF', 'BREAD', 'CHORUS_FRUIT', 'SWEET_BERRIES', 'GLOW_BERRIES',
    'PAPER', 'LEATHER', 'PLAYER_HEAD', 'TOTEM_OF_UNDYING', 'BOOK', 'ENCHANTED_BOOK', 'NAME_TAG', 'CLOCK', 'COMPASS',
    'GOLD_NUGGET', 'IRON_NUGGET', 'FLINT', 'PHANTOM_MEMBRANE', 'NAUTILUS_SHELL', 'SHULKER_SHELL', 'STONE',
    'NETHERITE_UPGRADE_SMITHING_TEMPLATE'
  ];

  const MI_BUILTIN_ABILITIES = [
    'FIREBOLT', 'ICE_CRYSTAL', 'EARTHQUAKE', 'LIGHTNING_BEAM', 'ARCANE_HAIL', 'FIRE_METEOR',
    'LIFE_ENDER', 'STARFALL', 'HEAL', 'MINOR_HEAL', 'VAMPIRISM', 'BLINK', 'LEAP', 'DASH',
    'SHOCKWAVE', 'SLASH', 'THRUST', 'CIRCULAR_SLASH', 'HEAVY_CHARGE', 'SWIFT_STRIKES',
    'CONFUSE', 'BLIND', 'STUN', 'FREEZE', 'BURN', 'POISON', 'WITHER', 'SLOW',
    'SMITE', 'CURSED_BEAM', 'BLACK_HOLE', 'MAGICAL_SHIELD', 'OVERLOAD', 'CORRUPTED_FANGS',
    'staff_default', 'staff_special_attack'
  ];

  const MI_ENCHANTS = [
    'sharpness', 'smite', 'bane_of_arthropods', 'fire_aspect', 'knockback', 'looting', 'sweeping',
    'protection', 'fire_protection', 'blast_protection', 'projectile_protection', 'thorns', 'feather_falling',
    'respiration', 'aqua_affinity', 'depth_strider', 'frost_walker', 'soul_speed', 'swift_sneak',
    'efficiency', 'silk_touch', 'unbreaking', 'fortune', 'mending',
    'power', 'punch', 'flame', 'infinity', 'multishot', 'quick_charge', 'piercing',
    'impaling', 'loyalty', 'riptide', 'channeling'
  ];

  const MI_POTION_EFFECTS = [
    'SPEED', 'SLOW', 'FAST_DIGGING', 'SLOW_DIGGING', 'INCREASE_DAMAGE', 'JUMP',
    'REGENERATION', 'DAMAGE_RESISTANCE', 'FIRE_RESISTANCE', 'WATER_BREATHING',
    'INVISIBILITY', 'NIGHT_VISION', 'HEALTH_BOOST', 'ABSORPTION', 'SATURATION',
    'GLOWING', 'LUCK', 'SLOW_FALLING', 'CONDUIT_POWER', 'DOLPHINS_GRACE'
  ];

  // =========================================================================
  // 3. CƠ SỞ DỮ LIỆU CHỈ SỐ CHUẨN SERVER (142+ STATS từ stats.yml & lore-format.yml)
  // fmt: chuỗi hiển thị chính xác trong stats.yml của server
  // =========================================================================
  const MI_STATS = [
    // --- TIỀM NĂNG SERVER & YÊU CẦU (POTENTIAL) ---
    { id: 'required-level', vi: 'Yêu Cầu Cấp Độ', cat: 'potential', type: 'num', unit: '', def: 10, fmt: '&eYêu Cầu Cấp Độ {value}', kw: 'cap do level lv yeu cau gioi han' },
    { id: 'required-class', vi: 'Yêu Cầu Class / Hệ Phái', cat: 'potential', type: 'list', unit: '', def: 'Kiếm Khách', fmt: '&7Yêu Cầu Class: &e{value}&7', kw: 'class he phai nghe nghiep mmocore' },
    { id: 'additional-phy', vi: 'Tiềm Năng Sức Mạnh (+)', cat: 'potential', type: 'num', unit: '', def: 10, fmt: '<#FF003E>Tiềm Năng Sức Mạnh &a+{value}', kw: 'tiem nang suc manh phy vat ly cong str' },
    { id: 'additional-ap', vi: 'Tiềm Năng Ma Pháp (+)', cat: 'potential', type: 'num', unit: '', def: 10, fmt: '<#5600FF>Tiềm Năng Ma Pháp &a+{value}', kw: 'tiem nang ma phap ap phep thuat int' },
    { id: 'additional-proj', vi: 'Tiềm Năng Thiện Xạ (+)', cat: 'potential', type: 'num', unit: '', def: 10, fmt: '<#BBF908>Tiềm Năng Thiện Xạ &a+{value}', kw: 'tiem nang thien xa proj cung ban xa dex' },
    { id: 'additional-hp', vi: 'Tiềm Năng Phòng Ngự (+)', cat: 'potential', type: 'num', unit: '', def: 10, fmt: '<#FFB900>Tiềm Năng Phòng Ngự &a+{value}', kw: 'tiem nang phong ngu hp mau tank vit' },
    { id: 'required-phy', vi: 'Yêu Cầu Tiềm Năng Sức Mạnh', cat: 'potential', type: 'num', unit: '', def: 20, fmt: '<#706A5A>Tiềm Năng Sức Mạnh Cần {value}', kw: 'yeu cau can tiem nang suc manh phy' },
    { id: 'required-ap', vi: 'Yêu Cầu Tiềm Năng Ma Pháp', cat: 'potential', type: 'num', unit: '', def: 20, fmt: '<#706A5A>Tiềm Năng Ma Pháp Cần {value}', kw: 'yeu cau can tiem nang ma phap ap' },
    { id: 'required-proj', vi: 'Yêu Cầu Tiềm Năng Thiện Xạ', cat: 'potential', type: 'num', unit: '', def: 20, fmt: '<#706A5A>Tiềm Năng Thiện Xạ Cần {value}', kw: 'yeu cau can tiem nang thien xa proj' },
    { id: 'required-hp', vi: 'Yêu Cầu Tiềm Năng Phòng Ngự', cat: 'potential', type: 'num', unit: '', def: 20, fmt: '<#706A5A>Tiềm Năng Phòng Ngự Cần {value}', kw: 'yeu cau can tiem nang phong ngu hp' },
    { id: 'custom-myluck', vi: 'May Mắn (Custom MyLuck)', cat: 'potential', type: 'num', unit: '', def: 5, fmt: '&a🍀 &7May Mắn: &f<plus>{value}', kw: 'may man luck myluck custom ti le rot do' },
    { id: 'additional-strength', vi: 'Cộng Strength (MMOCore gốc)', cat: 'potential', type: 'num', unit: '', def: 5, fmt: '&7Strength: &f<plus>{value}', kw: 'strength str mmocore' },
    { id: 'additional-dexterity', vi: 'Cộng Dexterity (MMOCore gốc)', cat: 'potential', type: 'num', unit: '', def: 5, fmt: '&7Dexterity: &f<plus>{value}', kw: 'dexterity dex mmocore' },
    { id: 'additional-intelligence', vi: 'Cộng Intelligence (MMOCore gốc)', cat: 'potential', type: 'num', unit: '', def: 5, fmt: '&7Intelligence: &f<plus>{value}', kw: 'intelligence int mmocore' },
    { id: 'required-secondary-hero-level', vi: 'Yêu Cầu Cấp Heroes Phụ', cat: 'potential', type: 'num', unit: '', def: 5, fmt: '&eYêu Cầu Cấp Phụ {value}', kw: 'secondary hero level' },

    // --- CHIẾN ĐẤU (COMBAT) ---
    { id: 'attack-damage', vi: 'Tấn Công (Attack Damage)', cat: 'combat', type: 'num', unit: '', def: 20, fmt: '&f霅 &7Tấn Công: &f{value}', kw: 'tan cong damage dmg sat thuong don danh kiem' },
    { id: 'attack-speed', vi: 'Tốc Đánh (Attack Speed)', cat: 'combat', type: 'num', unit: '', def: 1.6, fmt: '&f甦 &7Tốc Đánh: &f{value}', kw: 'toc danh aspd speed chem nhanh' },
    { id: 'critical-strike-chance', vi: 'TL.Chí Mạng (%)', cat: 'combat', type: 'num', unit: '%', def: 15, fmt: '&f寠 &7TL.Chí Mạng: &f<plus>{value}%', kw: 'tl chi mang crit chance bao kich ti le' },
    { id: 'critical-strike-power', vi: 'ST.Chí Mạng (%)', cat: 'combat', type: 'num', unit: '%', def: 50, fmt: '&f漡 &7ST.Chí Mạng: &f<plus>{value}%', kw: 'st chi mang crit power crit dmg sat thuong bao kich' },
    { id: 'skill-critical-strike-chance', vi: 'TL.Chí Mạng Kỹ Năng (%)', cat: 'combat', type: 'num', unit: '%', def: 10, fmt: '&f嚋 &7TL.Chí Mạng Kỹ Năng: &f<plus>{value}%', kw: 'tl chi mang ky nang skill crit phep' },
    { id: 'skill-critical-strike-power', vi: 'ST.Chí Mạng Kỹ Năng (%)', cat: 'combat', type: 'num', unit: '%', def: 40, fmt: '&f丄 &7ST.Chí Mạng Kỹ Năng: &f<plus>{value}%', kw: 'st chi mang ky nang skill crit power' },
    { id: 'weapon-damage', vi: 'Sát Thương Đánh Thường (+%)', cat: 'combat', type: 'num', unit: '%', def: 15, fmt: '&f噷 &7Sát Thương Đánh Thường: &f<plus>{value}%', kw: 'weapon dmg danh thuong vu khi' },
    { id: 'skill-damage', vi: 'Sát Thương Kỹ Năng (+%)', cat: 'combat', type: 'num', unit: '%', def: 15, fmt: '&f奤 &7Sát Thương Kỹ Năng: &f<plus>{value}%', kw: 'skill dmg ky nang chieu thuc' },
    { id: 'physical-damage', vi: 'Sát Thương Vật Lý (+%)', cat: 'combat', type: 'num', unit: '%', def: 12, fmt: '&f嚵 &7Sát Thương Vật Lý: &f<plus>{value}%', kw: 'physical dmg vat ly' },
    { id: 'magic-damage', vi: 'Sát Thương Phép (+%)', cat: 'combat', type: 'num', unit: '%', def: 18, fmt: '&f醗 &7Sát Thương Phép: &f<plus>{value}%', kw: 'magic dmg phep thuat phap khi' },
    { id: 'projectile-damage', vi: 'Sát Thương Tầm Xa (+%)', cat: 'combat', type: 'num', unit: '%', def: 15, fmt: '&f嚱 &7Sát Thương Tầm Xa: &f<plus>{value}%', kw: 'tam xa cung ten dan bow arrow' },
    { id: 'pve-damage', vi: 'Sát Thương PvE (+%)', cat: 'combat', type: 'num', unit: '%', def: 20, fmt: '&f嚩 &7Sát Thương PvE: &f<plus>{value}%', kw: 'pve quai boss mob san boss' },
    { id: 'pvp-damage', vi: 'Sát Thương PvP (+%)', cat: 'combat', type: 'num', unit: '%', def: 10, fmt: '&f嚫 &7Sát Thương PvP: &f<plus>{value}%', kw: 'pvp nguoi choi pk' },
    { id: 'lifesteal', vi: 'Hút Máu (%)', cat: 'combat', type: 'num', unit: '%', def: 5, fmt: '&f嚽 &7Hút Máu: &c+{value}%', kw: 'hut mau life steal hoi mau khi danh' },
    { id: 'spell-vampirism', vi: 'Hút Máu Phép (%)', cat: 'combat', type: 'num', unit: '%', def: 8, fmt: '&f觷 &7Hút Máu Phép: &c+{value}%', kw: 'hut mau phep vampirism ky nang' },
    { id: 'range', vi: 'Tầm Đánh (Range)', cat: 'combat', type: 'num', unit: '', def: 4.5, fmt: '&f鷭 &7Tầm Đánh: &f{value}', kw: 'tam danh khoang cach reach staff' },
    { id: 'arrow-velocity', vi: 'Tốc Độ Mũi Tên', cat: 'combat', type: 'num', unit: '', def: 1.5, fmt: '&f榧 &7Tốc Độ Mũi Tên: &f{value}', kw: 'toc do mui ten bay cung bow' },
    { id: 'undead-damage', vi: 'Sát Thương Undead (+%)', cat: 'combat', type: 'num', unit: '%', def: 20, fmt: '&f尩 &7亡灵伤害: &f<plus>{value}%', kw: 'undead thay ma xuong zombie' },
    { id: 'faction-damage-undead', vi: 'Sát Thương Phe Undead (+%)', cat: 'combat', type: 'num', unit: '%', def: 20, fmt: '&f鸰 &7亡灵生物伤害: &f<plus>{value}%', kw: 'faction undead phe xac song' },
    { id: 'blunt-power', vi: 'Lực Đánh Lan (Blunt Power)', cat: 'combat', type: 'num', unit: '', def: 5, fmt: '&f撉 &7钝击威力: &f{value}', kw: 'danh lan bua aoe blunt' },
    { id: 'blunt-rating', vi: 'Tỉ Lệ Đánh Lan (Blunt Rating)', cat: 'combat', type: 'num', unit: '%', def: 20, fmt: '&f遯 &7钝击等级: &f{value}%', kw: 'ti le danh lan bua' },
    { id: 'knockback', vi: 'Đẩy Lùi (Knockback)', cat: 'combat', type: 'num', unit: '', def: 0.5, fmt: '&f讉 &7击退: &f{value}', kw: 'day lui hat vang' },
    { id: 'recoil', vi: 'Độ Giật (Recoil %)', cat: 'combat', type: 'num', unit: '%', def: 5, fmt: '&f矦 &7后坐力: &f{value}%', kw: 'do giat sung' },
    { id: 'note-weight', vi: 'Trọng Lượng Nốt Nhạc (Lute)', cat: 'combat', type: 'num', unit: '', def: 1, fmt: '&f幒 &7重量: &f{value}', kw: 'dan lute am nhac' },
    { id: 'lute-attack-effect', vi: 'Hiệu Ứng Đánh Đàn Lute', cat: 'combat', type: 'str', unit: '', def: 'WAVE', fmt: '&7Lute Effect: &f{value}', kw: 'lute effect dan' },

    // --- PHÒNG THỦ & SINH TỒN (DEFENSE) ---
    { id: 'defense', vi: 'Phòng Thủ (Defense)', cat: 'defense', type: 'num', unit: '', def: 30, fmt: '&f倣 &7Phòng Thủ: &f<plus>{value}', kw: 'phong thu chi so giap rpg def' },
    { id: 'armor', vi: 'Giáp (Armor)', cat: 'defense', type: 'num', unit: '', def: 8, fmt: '&f囕 &7Giáp: &f<plus>{value}', kw: 'giap vanilla ao giap' },
    { id: 'armor-toughness', vi: 'Độ Cứng Giáp (Toughness)', cat: 'defense', type: 'num', unit: '', def: 3, fmt: '&f囖 &7护甲韧性: &f<plus>{value}', kw: 'do cung giap toughness' },
    { id: 'max-health', vi: 'Máu Tối Đa (Max Health)', cat: 'defense', type: 'num', unit: '', def: 25, fmt: '&f嚻 &7Máu Tối Đa: &c <plus>{value}', kw: 'mau toi da hp sinh luc tim' },
    { id: 'health-regeneration', vi: 'Hồi Máu', cat: 'defense', type: 'num', unit: '', def: 2, fmt: '&f嚿 &7Hồi Máu: &f<plus>{value}', kw: 'hoi mau regen phuc hoi hp' },
    { id: 'max-absorption', vi: 'Lá Chắn Máu Ảo (Max Absorption)', cat: 'defense', type: 'num', unit: '', def: 10, fmt: '&7Máu Ảo Tối Đa: &e<plus>{value}', kw: 'mau ao giap ao la chan absorption' },
    { id: 'damage-reduction', vi: 'Kháng Sát Thương Tổng (%)', cat: 'defense', type: 'num', unit: '%', def: 10, fmt: '&f櫋 &7Kháng Sát Thương: &f<plus>{value}%', kw: 'khang sat thuong giam sat thuong mien thuong' },
    { id: 'physical-damage-reduction', vi: 'Kháng Vật Lý (%)', cat: 'defense', type: 'num', unit: '%', def: 12, fmt: '&f揾 &7Kháng Vật Lý: &f<plus>{value}%', kw: 'khang vat ly giam don danh' },
    { id: 'magic-damage-reduction', vi: 'Kháng Phép (%)', cat: 'defense', type: 'num', unit: '%', def: 15, fmt: '&f藅 &7Kháng Phép: &f<plus>{value}%', kw: 'khang phep magic resist' },
    { id: 'projectile-damage-reduction', vi: 'Kháng Tầm Xa (%)', cat: 'defense', type: 'num', unit: '%', def: 15, fmt: '&f亸 &7Kháng Tầm Xa: &f<plus>{value}%', kw: 'khang tam xa chong ten cung' },
    { id: 'pve-damage-reduction', vi: 'Kháng Sát Thương PvE (%)', cat: 'defense', type: 'num', unit: '%', def: 15, fmt: '&f嚬 &7Kháng Sát Thương PvE: &f<plus>{value}%', kw: 'khang pve quai boss' },
    { id: 'pvp-damage-reduction', vi: 'Kháng Sát Thương PvP (%)', cat: 'defense', type: 'num', unit: '%', def: 10, fmt: '&f嚪 &7Kháng Sát Thương PvP: &f<plus>{value}%', kw: 'khang pvp nguoi choi' },
    { id: 'fall-damage-reduction', vi: 'Giảm ST Rơi (%)', cat: 'defense', type: 'num', unit: '%', def: 30, fmt: '&f縗 &7Giảm ST Rơi: &f<plus>{value}%', kw: 'giam st roi nga giay' },
    { id: 'fire-damage-reduction', vi: 'Kháng Lửa / Thiêu Đốt (%)', cat: 'defense', type: 'num', unit: '%', def: 20, fmt: '&f囃 &7火焰伤害减免: &f<plus>{value}%', kw: 'khang lua chay lava' },
    { id: 'block-power', vi: 'Sức Đỡ Đòn (%)', cat: 'defense', type: 'num', unit: '%', def: 35, fmt: '&f葅 &7Sức Đỡ Đòn: &f<plus>{value}%', kw: 'suc do don khien block power' },
    { id: 'block-rating', vi: 'Tỉ Lệ Đỡ Đòn (%)', cat: 'defense', type: 'num', unit: '%', def: 15, fmt: '&f囒 &7Tỉ Lệ Đỡ Đòn: &f<plus>{value}%', kw: 'ti le do don khien block' },
    { id: 'block-cooldown-reduction', vi: 'Giảm Hồi Đỡ Đòn (%)', cat: 'defense', type: 'num', unit: '%', def: 10, fmt: '&f囐 &7Giảm Hồi Đỡ Đòn: &f<plus>{value}%', kw: 'giam hoi do don khien' },
    { id: 'dodge-rating', vi: 'Tỉ Lệ Né Đòn (%)', cat: 'defense', type: 'num', unit: '%', def: 10, fmt: '&f囆 &7Tỉ Lệ Né Đòn: &f<plus>{value}%', kw: 'ne don ne tranh dodge' },
    { id: 'dodge-cooldown-reduction', vi: 'Giảm Hồi Né Đòn (%)', cat: 'defense', type: 'num', unit: '%', def: 10, fmt: '&f囇 &7Giảm Hồi Né Đòn: &f<plus>{value}%', kw: 'giam hoi ne don dodge' },
    { id: 'parry-rating', vi: 'Tỉ Lệ Chặn Đòn / Gạt Kiếm (%)', cat: 'defense', type: 'num', unit: '%', def: 10, fmt: '&f嚸 &7Tỉ Lệ Chặn Đòn: &f<plus>{value}%', kw: 'chan don gat kiem phan don parry' },
    { id: 'parry-cooldown-reduction', vi: 'Giảm Hồi Chặn Đòn (%)', cat: 'defense', type: 'num', unit: '%', def: 10, fmt: '&f噧 &7Giảm Hồi Chặn Đòn: &f<plus>{value}%', kw: 'giam hoi chan don parry' },
    { id: 'knockback-resistance', vi: 'Kháng Đẩy Lùi (%)', cat: 'defense', type: 'num', unit: '%', def: 20, fmt: '&f頺 &7Kháng Đẩy Lùi: &f<plus>{value}%', kw: 'khang day lui chong hat tung' },
    { id: 'movement-speed', vi: 'Tốc Chạy (Movement Speed)', cat: 'defense', type: 'num', unit: '', def: 0.03, fmt: '&f嚺 &7Tốc Chạy: &f<plus>{value}', kw: 'toc chay di chuyen nhanh giay' },

    // --- MA LỰC, KINH NGHIỆM & NGHỀ (RPG) ---
    { id: 'max-mana', vi: 'Ma Lực Tối Đa (Max Mana)', cat: 'rpg', type: 'num', unit: '', def: 50, fmt: '&f龘 &7Ma Lực Tối Đa: &f<plus>{value}', kw: 'ma luc mana mp nang luong' },
    { id: 'mana-regeneration', vi: 'Hồi Ma Lực (Mana Regen)', cat: 'rpg', type: 'num', unit: '', def: 4, fmt: '&f瞂 &7Hồi Ma Lực: &f<plus>{value}', kw: 'hoi ma luc hoi mana mp' },
    { id: 'mana-cost', vi: 'Tiêu Hao Ma Lực (Mana Cost)', cat: 'rpg', type: 'num', unit: '', def: 10, fmt: '&f灋 &7消耗 &9{value} 魔力', kw: 'tieu hao ton mana ma luc' },
    { id: 'max-stamina', vi: 'Thể Lực Tối Đa (Max Stamina)', cat: 'rpg', type: 'num', unit: '', def: 30, fmt: '&f龖 &7Thể Lực Tối Đa: &f<plus>{value}', kw: 'the luc stamina suc ben' },
    { id: 'stamina-regeneration', vi: 'Hồi Thể Lực (Stamina Regen)', cat: 'rpg', type: 'num', unit: '', def: 3, fmt: '&f嚈 &7Hồi Thể Lực: &f<plus>{value}', kw: 'hoi the luc stamina' },
    { id: 'stamina-cost', vi: 'Tiêu Hao Thể Lực (Stamina Cost)', cat: 'rpg', type: 'num', unit: '', def: 10, fmt: '&f曍 &7消耗 &9{value} 体力', kw: 'tieu hao ton stamina the luc' },
    { id: 'cooldown-reduction', vi: 'Giảm Hồi Chiêu (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&f隺 &7Giảm Hồi Chiêu: &f<plus>{value}%', kw: 'giam hoi chieu cdr' },
    { id: 'additional-experience', vi: 'Tăng Kinh Nghiệm Nhận (%)', cat: 'rpg', type: 'num', unit: '%', def: 15, fmt: '&f顡 &7Tăng Kinh Nghiệm Nhận: &f<plus>{value}%', kw: 'tang kinh nghiem exp xp cay cap' },
    { id: 'profession-mining', vi: 'Yêu Cầu Nghề Đào Mỏ', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e采矿等级: &c{value}', kw: 'nghe dao mo mining' },
    { id: 'profession-smithing', vi: 'Yêu Cầu Nghề Rèn', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e铁匠锻造等级: &c{value}', kw: 'nghe ren smithing' },
    { id: 'profession-smelting', vi: 'Yêu Cầu Nghề Luyện Kim', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e冶炼等级: &c{value}', kw: 'nghe luyen kim smelting' },
    { id: 'profession-fishing', vi: 'Yêu Cầu Nghề Câu Cá', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e钓鱼等级: &c{value}', kw: 'nghe cau ca fishing' },
    { id: 'profession-farming', vi: 'Yêu Cầu Nghề Nông Trại', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e种植等级: &c{value}', kw: 'nghe nong trai farming' },
    { id: 'profession-woodcutting', vi: 'Yêu Cầu Nghề Đốn Gỗ', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e伐木等级: &c{value}', kw: 'nghe don go chat cay' },
    { id: 'profession-alchemy', vi: 'Yêu Cầu Nghề Giả Kim', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e炼金术等级: &c{value}', kw: 'nghe gia kim pha thuoc' },
    { id: 'profession-enchanting', vi: 'Yêu Cầu Nghề Phù Phép', cat: 'rpg', type: 'num', unit: '', def: 5, fmt: '&e附魔等级: &c{value}', kw: 'nghe phu phep enchanting' },
    { id: 'additional-experience-mining', vi: 'Tăng EXP Nghề Đào Mỏ (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7挖掘额外经验: &f<plus>{value}%', kw: 'exp nghe dao mo' },
    { id: 'additional-experience-smithing', vi: 'Tăng EXP Nghề Rèn (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7锻造额外经验: &f<plus>{value}%', kw: 'exp nghe ren' },
    { id: 'additional-experience-smelting', vi: 'Tăng EXP Nghề Luyện Kim (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7熔炼额外经验: &f<plus>{value}%', kw: 'exp nghe luyen kim' },
    { id: 'additional-experience-fishing', vi: 'Tăng EXP Nghề Câu Cá (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7EXP Câu Cá: &f<plus>{value}%', kw: 'exp nghe cau ca' },
    { id: 'additional-experience-farming', vi: 'Tăng EXP Nghề Nông Trại (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7额外农业经验值: &f<plus>{value}%', kw: 'exp nghe nong trai' },
    { id: 'additional-experience-woodcutting', vi: 'Tăng EXP Nghề Đốn Gỗ (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7伐木额外经验: &f<plus>{value}%', kw: 'exp nghe don go' },
    { id: 'additional-experience-alchemy', vi: 'Tăng EXP Nghề Giả Kim (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7额外炼金经验值: &f<plus>{value}%', kw: 'exp nghe gia kim' },
    { id: 'additional-experience-enchanting', vi: 'Tăng EXP Nghề Phù Phép (%)', cat: 'rpg', type: 'num', unit: '%', def: 10, fmt: '&7额外附魔经验值: &f<plus>{value}%', kw: 'exp nghe phu phep' },
    { id: 'soulbinding-chance', vi: 'Tỉ Lệ Khóa Linh Hồn (%)', cat: 'rpg', type: 'num', unit: '%', def: 100, fmt: '&f🤣 &7有 &a{value}% &7的概率使物品与你绑定', kw: 'khoa linh hon soulbound' },
    { id: 'soulbound-break-chance', vi: 'Tỉ Lệ Phá Khóa Linh Hồn (%)', cat: 'rpg', type: 'num', unit: '%', def: 50, fmt: '&f😅 &7有 &a{value}% &7的概率打破物品的灵魂绑定', kw: 'pha khoa linh hon' },
    { id: 'soulbound-level', vi: 'Cấp Khóa Linh Hồn', cat: 'rpg', type: 'num', unit: '', def: 1, fmt: '&f😆 &7绑定等级为 &e{value}', kw: 'cap khoa linh hon' },

    // --- THUỘC TÍNH VANILLA 1.20.5 / 1.21+ (ATTR121 trong lore-format.yml) ---
    { id: 'sneaking-speed', vi: 'Tốc Độ Đi Rón Rén (Sneaking Speed)', cat: 'attr121', type: 'num', unit: '', def: 0.1, fmt: '&f嚺 &7Tốc Độ Đi Rón Rén: &f<plus>{value}', kw: 'toc do di ron ren ngoi sneaking 1.21' },
    { id: 'entity-interaction-range', vi: 'Tầm Đánh Thực Thể 1.21 (Entity Reach)', cat: 'attr121', type: 'num', unit: '', def: 1.0, fmt: '&7Tầm Đánh Thực Thể: &f<plus>{value}', kw: 'tam danh thuc the reach 1.21 entity range' },
    { id: 'block-interaction-range', vi: 'Tầm Đặt/Phá Khối 1.21 (Block Reach)', cat: 'attr121', type: 'num', unit: '', def: 1.5, fmt: '&7Tầm Tương Tác Khối: &f<plus>{value}', kw: 'tam dat pha khoi block reach 1.21' },
    { id: 'block-break-speed', vi: 'Tốc Độ Phá Khối 1.21', cat: 'attr121', type: 'num', unit: '', def: 0.5, fmt: '&7Tốc Độ Phá Khối: &f<plus>{value}', kw: 'toc do dap pha khoi dao nhanh 1.21' },
    { id: 'mining-efficiency', vi: 'Hiệu Suất Đào Mỏ 1.21', cat: 'attr121', type: 'num', unit: '', def: 5, fmt: '&7Hiệu Suất Đào: &f<plus>{value}', kw: 'hieu suat dao mo mining efficiency 1.21' },
    { id: 'submerged-mining-speed', vi: 'Tốc Độ Đào Dưới Nước 1.21', cat: 'attr121', type: 'num', unit: '', def: 0.5, fmt: '&7Đào Dưới Nước: &f<plus>{value}', kw: 'dao duoi nuoc submerged 1.21' },
    { id: 'sweeping-damage-ratio', vi: 'Tỉ Lệ Sát Thương Quét Kiếm 1.21', cat: 'attr121', type: 'num', unit: '', def: 0.5, fmt: '&7ST Quét Kiếm: &f<plus>{value}', kw: 'quet kiem danh lan sweeping 1.21' },
    { id: 'scale', vi: 'Kích Thước Nhân Vật (Scale 1.21)', cat: 'attr121', type: 'num', unit: '', def: 0.2, fmt: '&7Kích Thước: &f<plus>{value}', kw: 'kich thuoc to nho phong to thu nho scale 1.21' },
    { id: 'gravity', vi: 'Trọng Lực (Gravity 1.21)', cat: 'attr121', type: 'num', unit: '', def: -0.02, fmt: '&7Trọng Lực: &f<plus>{value}', kw: 'trong luc bay lo lung gravity 1.21' },
    { id: 'jump-strength', vi: 'Lực Bật Nhảy (Jump Strength 1.21)', cat: 'attr121', type: 'num', unit: '', def: 0.15, fmt: '&7Lực Nhảy: &f<plus>{value}', kw: 'nhay cao bat nhay jump 1.21' },
    { id: 'step-height', vi: 'Độ Cao Bước Chân (Step Height 1.21)', cat: 'attr121', type: 'num', unit: '', def: 0.5, fmt: '&7Bước Cao: &f<plus>{value}', kw: 'buoc len khoi step height 1.21' },
    { id: 'safe-fall-distance', vi: 'Độ Cao Rơi An Toàn 1.21', cat: 'attr121', type: 'num', unit: '', def: 3, fmt: '&7Độ Cao Rơi An Toàn: &f<plus>{value}', kw: 'do cao roi an toan safe fall' },
    { id: 'fall-damage-multiplier', vi: 'Hệ Số Sát Thương Rơi 1.21', cat: 'attr121', type: 'num', unit: '', def: -0.2, fmt: '&7Hệ Số ST Rơi: &f<plus>{value}', kw: 'he so sat thuong roi' },
    { id: 'burning-time', vi: 'Thời Gian Cháy (Burning Time 1.21)', cat: 'attr121', type: 'num', unit: '', def: -0.3, fmt: '&7Thời Gian Cháy: &f<plus>{value}', kw: 'thoi gian bi chay lua' },
    { id: 'explosion-knockback-resistance', vi: 'Kháng Hất Văng Nổ 1.21', cat: 'attr121', type: 'num', unit: '', def: 0.5, fmt: '&7Kháng Nổ Đẩy Lùi: &f<plus>{value}', kw: 'khang no tnt creeper' },
    { id: 'movement-efficiency', vi: 'Đi Trên Cát Linh Hồn / Mạng Nhện 1.21', cat: 'attr121', type: 'num', unit: '', def: 0.5, fmt: '&7Hiệu Suất Địa Hình: &f<plus>{value}', kw: 'di tren cat linh hon bun' },
    { id: 'water-movement-efficiency', vi: 'Tốc Độ Bơi Dưới Nước 1.21', cat: 'attr121', type: 'num', unit: '', def: 0.5, fmt: '&7Tốc Bơi Dưới Nước: &f<plus>{value}', kw: 'boi nhanh duoi nuoc depth strider' },
    { id: 'oxygen-bonus', vi: 'Dưỡng Khí Dưới Nước 1.21', cat: 'attr121', type: 'num', unit: '', def: 2, fmt: '&7Dưỡng Khí: &f<plus>{value}', kw: 'tho duoi nuoc oxy' },

    // --- ĐỘ BỀN, NGỌC & CÔNG CỤ (DURABILITY & UTILITY) ---
    { id: 'max-durability', vi: 'Độ Bền Tối Đa (Max Durability)', cat: 'durability', type: 'num', unit: '', def: 1500, fmt: '&f熋 &7Độ Bền: {value} / {value}', kw: 'do ben hong sua chua durability' },
    { id: 'will-break', vi: 'Vỡ Mất Đồ Khi Cạn Độ Bền', cat: 'durability', type: 'bool', unit: '', def: false, fmt: '', kw: 'vo mat do will break' },
    { id: 'lost-when-broken', vi: 'Biến Mất Khi Vỡ', cat: 'durability', type: 'bool', unit: '', def: false, fmt: '', kw: 'bien mat khi vo' },
    { id: 'repair-type', vi: 'Nhóm Vật Liệu Sửa Chữa (Repair Type)', cat: 'durability', type: 'str', unit: '', def: 'steel', fmt: '', kw: 'nhom sua chua repair type' },
    { id: 'repair', vi: 'Điểm Sửa Chữa Độ Bền', cat: 'durability', type: 'num', unit: '', def: 250, fmt: '&f敊 &7Sửa Chữa: &f{value}', kw: 'sua chua diem do ben da sua' },
    { id: 'repair-percent', vi: 'Sửa Chữa Theo % Độ Bền', cat: 'durability', type: 'num', unit: '%', def: 25, fmt: '&f敊 &7Sửa Chữa: &f{value}%', kw: 'sua chua phan tram' },
    { id: 'gem-color', vi: 'Màu Định Danh Viên Ngọc (Gem Color)', cat: 'durability', type: 'str', unit: '', def: 'Red', fmt: '', kw: 'mau vien ngoc kham socket' },
    { id: 'success-rate', vi: 'Tỉ Lệ Thành Công (%)', cat: 'durability', type: 'num', unit: '%', def: 85, fmt: '&f &7Tỉ Lệ Thành Công: &a{value}%', kw: 'ti le thanh cong kham ngoc' },
    { id: 'item-type-restriction', vi: 'Giới Hạn Loại Đồ Được Khảm', cat: 'durability', type: 'str', unit: '', def: 'WEAPON', fmt: '', kw: 'gioi han vu khi giap ngoc' },
    { id: 'gem-upgrade-scaling', vi: 'Tăng Chỉ Số Ngọc Theo Cường Hóa', cat: 'durability', type: 'str', unit: '', def: 'SUBSEQUENT', fmt: '', kw: 'ngoc tang theo cap cuong hoa' },
    { id: 'can-identify', vi: 'Có Thể Thẩm Định Vật Phẩm', cat: 'durability', type: 'bool', unit: '', def: true, fmt: '&f僭 &7Có Thể Thẩm Định Vật Phẩm', kw: 'tham dinh giam dinh do an' },
    { id: 'can-deconstruct', vi: 'Có Thể Phân Rã Vật Phẩm', cat: 'durability', type: 'bool', unit: '', def: true, fmt: '&f虿 &7可拆卸等级物品', kw: 'phan ra tach do' },
    { id: 'can-deskin', vi: 'Có Thể Tháo Skin', cat: 'durability', type: 'bool', unit: '', def: true, fmt: '&f苻 &7可去皮肤物品', kw: 'thao skin' },
    { id: 'pickaxe-power', vi: 'Cấp Đào Mỏ (Pickaxe Power)', cat: 'durability', type: 'num', unit: '', def: 5, fmt: '&f😃 &7挖掘等级: &a{value}', kw: 'cap dao mo cup pickaxe' },
    { id: 'autosmelt', vi: 'Tự Động Nung Quặng (Autosmelt)', cat: 'durability', type: 'bool', unit: '', def: true, fmt: '&f😂 &7自动熔炼', kw: 'tu nung quang' },
    { id: 'bouncing-crack', vi: 'Đào Lan Nhiều Khối (Bouncing Crack)', cat: 'durability', type: 'bool', unit: '', def: true, fmt: '&f鯈 &7隔山打牛', kw: 'dao lan 3x3' },
    { id: 'displayed-type', vi: 'Ghi Đè Tên Phân Loại Trên Lore', cat: 'durability', type: 'str', unit: '', def: '&cThần Binh Thượng Cổ', fmt: '', kw: 'ten loai hien thi lore' },
    { id: 'stack-size', vi: 'Giới Hạn Xếp Chồng (1-64)', cat: 'durability', type: 'num', unit: '', def: 64, fmt: '', kw: 'xep chong stack' },
    { id: 'crafting-permission', vi: 'Permission Cần Để Chế Tạo', cat: 'durability', type: 'str', unit: '', def: 'sushigangs.craft', fmt: '', kw: 'quyen che tao' },
    { id: 'commands', vi: 'Lệnh Chạy Khi Dùng', cat: 'durability', type: 'list', unit: '', def: 'spawn', fmt: '', kw: 'chay lenh command' },

    // --- TIÊU HAO / THUỐC (CONSUMABLE) ---
    { id: 'restore-health', vi: 'Hồi Máu Khi Dùng', cat: 'consumable', type: 'num', unit: '', def: 50, fmt: '&f掵 &7Hồi &f{value} &7Máu', kw: 'hoi mau binh thuoc an uong' },
    { id: 'restore-mana', vi: 'Hồi Ma Lực Khi Dùng', cat: 'consumable', type: 'num', unit: '', def: 60, fmt: '&f茷 &7Hồi &f{value} &7Ma Lực', kw: 'hoi ma luc mana binh thuoc' },
    { id: 'restore-stamina', vi: 'Hồi Thể Lực Khi Dùng', cat: 'consumable', type: 'num', unit: '', def: 40, fmt: '&f搱 &7Hồi &f{value} &7Thể Lực', kw: 'hoi the luc stamina' },
    { id: 'restore-food', vi: 'Hồi Thức Ăn (Food)', cat: 'consumable', type: 'num', unit: '', def: 6, fmt: '&f奭 &7Hồi &f{value} &7Thức Ăn', kw: 'hoi thuc an chong doi' },
    { id: 'restore-saturation', vi: 'Hồi Độ Bão Hòa (Saturation)', cat: 'consumable', type: 'num', unit: '', def: 8, fmt: '&f翮 &7Hồi &f{value} &7Độ Bão Hòa', kw: 'hoi do bao hoa no' },
    { id: 'item-cooldown', vi: 'Thời Gian Hồi Sử Dụng (Giây)', cat: 'consumable', type: 'num', unit: 's', def: 10, fmt: '&f埆 &7&f{value}s&f &7Hồi Sử Dụng', kw: 'hoi su dung cooldown binh thuoc' },
    { id: 'max-consume', vi: 'Số Lần Sử Dụng Tối Đa', cat: 'consumable', type: 'num', unit: '', def: 3, fmt: '&f &7Số Lần Sử Dụng: &f{value}', kw: 'so lan su dung luot dung' },
    { id: 'consume-seconds', vi: 'Thời Gian Ăn / Uống (Giây)', cat: 'consumable', type: 'num', unit: 's', def: 1.0, fmt: '', kw: 'thoi gian nhai uong' },
    { id: 'vanilla-eating', vi: 'Hoạt Ảnh Ăn Uống Vanilla', cat: 'consumable', type: 'bool', unit: '', def: true, fmt: '', kw: 'hoat anh an uong' },
    { id: 'inedible', vi: 'Cấm Ăn Trực Tiếp', cat: 'consumable', type: 'bool', unit: '', def: true, fmt: '', kw: 'cam an inedible' },
    { id: 'self-consumable', vi: 'Tự Tiêu Thụ Khi Click Phải', cat: 'consumable', type: 'bool', unit: '', def: true, fmt: '', kw: 'tu tieu thu click phai' }
  ];

  const STAT_MAP = {};
  MI_STATS.forEach(s => { STAT_MAP[s.id] = s; });

  // Thứ tự hiển thị chính xác từ lore-format.yml của server
  const LORE_REQ_ORDER = [
    'required-class', 'required-level', 'required-secondary-hero-level',
    'required-hp', 'required-phy', 'required-ap', 'required-proj',
    'additional-hp', 'additional-phy', 'additional-ap', 'additional-proj',
    'profession-alchemy', 'profession-enchanting', 'profession-farming', 'profession-fishing',
    'profession-mining', 'profession-smelting', 'profession-smithing', 'profession-woodcutting',
    'success-rate'
  ];

  const LORE_MAIN_STATS_ORDER = [
    'custom-myluck', 'can-identify', 'can-deconstruct', 'can-deskin',
    'attack-damage', 'knockback', 'recoil', 'note-weight', 'attack-speed', 'arrow-velocity',
    'critical-strike-chance', 'critical-strike-power', 'skill-critical-strike-chance', 'skill-critical-strike-power',
    'range', 'pvp-damage', 'pve-damage', 'blunt-power', 'blunt-rating',
    'weapon-damage', 'magic-damage', 'skill-damage', 'physical-damage', 'projectile-damage',
    'defense', 'damage-reduction', 'fall-damage-reduction', 'fire-damage-reduction',
    'magic-damage-reduction', 'projectile-damage-reduction', 'physical-damage-reduction',
    'pve-damage-reduction', 'pvp-damage-reduction', 'undead-damage', 'faction-damage-undead',
    'block-power', 'block-rating', 'dodge-rating', 'parry-rating',
    'block-cooldown-reduction', 'dodge-cooldown-reduction', 'parry-cooldown-reduction',
    'armor', 'armor-toughness', 'knockback-resistance',
    'max-health', 'max-mana', 'max-stamina', 'health-regeneration', 'mana-regeneration', 'stamina-regeneration',
    'movement-speed', 'block-break-speed', 'block-interaction-range', 'entity-interaction-range',
    'fall-damage-multiplier', 'gravity', 'jump-strength', 'max-absorption', 'safe-fall-distance',
    'scale', 'step-height', 'burning-time', 'explosion-knockback-resistance', 'mining-efficiency',
    'movement-efficiency', 'oxygen-bonus', 'sneaking-speed', 'submerged-mining-speed',
    'sweeping-damage-ratio', 'water-movement-efficiency', 'lute-attack-effect',
    'two-handed', 'handworn', 'autosmelt', 'bouncing-crack', 'pickaxe-power',
    'restore-health', 'restore-food', 'restore-saturation', 'restore-mana', 'restore-stamina',
    'soulbinding-chance', 'soulbound-break-chance', 'soulbound-level',
    'repair', 'repair-percent', 'item-cooldown', 'lifesteal', 'spell-vampirism',
    'additional-dexterity', 'additional-strength', 'additional-intelligence', 'additional-experience',
    'additional-experience-alchemy', 'additional-experience-enchanting', 'additional-experience-farming',
    'additional-experience-fishing', 'additional-experience-mining', 'additional-experience-smelting',
    'additional-experience-smithing', 'additional-experience-woodcutting',
    'cooldown-reduction', 'mana-cost', 'stamina-cost', 'max-consume'
  ];

  const ELEMENT_META = {
    fire:     { label: 'Hỏa (Fire)', color: '#ff5555' },
    ice:      { label: 'Băng (Ice)', color: '#55ffff' },
    earth:    { label: 'Thổ (Earth)', color: '#aa7744' },
    wind:     { label: 'Phong (Wind)', color: '#aaffcc' },
    thunder:  { label: 'Lôi (Thunder)', color: '#ffff55' },
    water:    { label: 'Thủy (Water)', color: '#5599ff' },
    light:    { label: 'Quang (Light)', color: '#fff3a1' },
    darkness: { label: 'Ám (Darkness)', color: '#aa55ff' }
  };

  const BOOLEAN_FLAGS = [
    'unbreakable', 'two-handed', 'handworn', 'hide-enchants', 'hide-armor-trim',
    'hide-potion-effects', 'hide-dye', 'unstackable', 'disable-interaction',
    'disable-crafting', 'disable-smelting', 'disable-enchanting', 'disable-repairing'
  ];

  // =========================================================================
  // 4. MẪU DỰNG SẴN CHUẨN SERVER (8 PRESETS)
  // =========================================================================
  const PRESETS = {
    boss_sword: () => ({
      id: 'THANH_KIEM_HOA_LONG',
      type: 'SWORD',
      material: 'NETHERITE_SWORD',
      name: '&#FF4D4D&lT&#FF663F&lh&#FF8031&lá&#FF9923&ln&#FFB315&lh &#FFCC07&lK&#FFD700&li&#FFCC07&lế&#FFB315&lm &#FF9923&lH&#FF8031&lỏ&#FF663F&la &#FF4D4D&lL&#FF3333&lo&#FF1A1A&ln&#FF0000&lg',
      lore: [
        '&7Thánh kiếm rèn từ trái tim Hỏa Long thượng cổ,',
        '&7mỗi nhát chém làm tan chảy mọi lớp phòng ngự.'
      ],
      tier: 'ARTIFACT',
      itemSet: 'DRAGON_SET',
      revisionId: 1,
      customModelData: 1001,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unbreakable': true, 'hide-enchants': true },
      stats: {
        'required-level': { rng: false, val: 60 },
        'required-class': { rng: false, val: 'Kiếm Khách, Chiến Binh' },
        'required-phy': { rng: false, val: 45 },
        'additional-phy': { rng: false, val: 20 },
        'attack-damage': { rng: true, base: 55, scale: 1.8, spread: 0.1, maxSpread: 0.2 },
        'attack-speed': { rng: false, val: 1.8 },
        'critical-strike-chance': { rng: false, val: 25 },
        'critical-strike-power': { rng: true, base: 70, scale: 2, spread: 0.1, maxSpread: 0.15 },
        'pve-damage': { rng: false, val: 25 },
        'lifesteal': { rng: false, val: 6 }
      },
      elements: { fire: { damage: 25, defense: 0, weakness: 0 } },
      abilities: [{ type: 'FIRE_METEOR', mode: 'RIGHT_CLICK', cooldown: 10, mana: 35, stamina: '', damage: 120, extra: '' }],
      gems: ['Red', 'Red', 'Uncolored'],
      enchants: [{ id: 'sharpness', level: 6 }],
      permEffects: [],
      upgrade: { enabled: true, template: 'weapon-artifact', max: 15, min: 0, success: 60, ref: 'dragon-stone', workbench: true, destroy: false },
      crafting: createEmptyCrafting()
    }),

    arcane_staff: () => ({
      id: 'QUYEN_TRUONG_TINH_HA',
      type: 'STAFF',
      material: 'DIAMOND_HOE',
      name: '<gradient:#00E0FF:#8B5CF6><bold>Quyền Trượng Tinh Hà</bold></gradient>',
      lore: ['&7Hội tụ tinh hoa ngân hà, khuếch đại ma pháp cực đại.'],
      tier: 'MASTERWORD',
      itemSet: 'ASTRAL_SET',
      revisionId: 1,
      customModelData: 1104,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unbreakable': true },
      stats: {
        'required-level': { rng: false, val: 50 },
        'required-class': { rng: false, val: 'Pháp Sư' },
        'required-ap': { rng: false, val: 40 },
        'additional-ap': { rng: false, val: 25 },
        'attack-damage': { rng: false, val: 18 },
        'magic-damage': { rng: true, base: 45, scale: 1.5, spread: 0.1, maxSpread: 0.2 },
        'skill-damage': { rng: false, val: 30 },
        'skill-critical-strike-chance': { rng: false, val: 20 },
        'skill-critical-strike-power': { rng: false, val: 60 },
        'max-mana': { rng: false, val: 120 },
        'mana-regeneration': { rng: false, val: 8 },
        'cooldown-reduction': { rng: false, val: 15 }
      },
      elements: { thunder: { damage: 20, defense: 0, weakness: 0 } },
      abilities: [{ type: 'STARFALL', mode: 'RIGHT_CLICK', cooldown: 8, mana: 40, stamina: '', damage: 95, extra: '' }],
      gems: ['Blue', 'Purple'],
      enchants: [],
      permEffects: [],
      upgrade: { enabled: true, template: 'staff-default', max: 12, min: 0, success: 70, ref: 'astral-stone', workbench: true, destroy: false },
      crafting: createEmptyCrafting()
    }),

    crit_bow: () => ({
      id: 'CUNG_BAO_TUYET',
      type: 'BOW',
      material: 'BOW',
      name: '&#7DD3FC&lCung Bão Tuyết',
      lore: ['&7Mỗi mũi tên bắn ra mang theo hàn khí đóng băng mục tiêu.'],
      tier: 'LEGENDARY',
      itemSet: '',
      revisionId: 1,
      customModelData: 3010,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unbreakable': true },
      stats: {
        'required-level': { rng: false, val: 45 },
        'required-class': { rng: false, val: 'Cung Thủ, Xạ Thủ' },
        'required-proj': { rng: false, val: 35 },
        'additional-proj': { rng: false, val: 18 },
        'projectile-damage': { rng: true, base: 38, scale: 1.4, spread: 0.1, maxSpread: 0.2 },
        'critical-strike-chance': { rng: false, val: 35 },
        'critical-strike-power': { rng: false, val: 80 },
        'arrow-velocity': { rng: false, val: 2.2 },
        'movement-speed': { rng: false, val: 0.02 }
      },
      elements: { ice: { damage: 20, defense: 0, weakness: 0 } },
      abilities: [{ type: 'ICE_CRYSTAL', mode: 'SHIFT_LEFT_CLICK', cooldown: 8, mana: 20, stamina: '', damage: 55, extra: '' }],
      gems: ['Blue', 'Green'],
      enchants: [{ id: 'power', level: 5 }, { id: 'infinity', level: 1 }],
      permEffects: [],
      upgrade: { enabled: false, template: '', max: 10, min: 0, success: 100, ref: '', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    }),

    tank_armor: () => ({
      id: 'GIAP_HO_VE_CO_DAI',
      type: 'ARMOR',
      material: 'NETHERITE_CHESTPLATE',
      name: '&#FFA500&lGiáp Hộ Vệ Cổ Đại',
      lore: ['&7Chiến giáp khắc cổ ngữ kiên cố như tường thành bất diệt.'],
      tier: 'EPIC',
      itemSet: 'GUARDIAN_SET',
      revisionId: 1,
      customModelData: 2005,
      dyeColor: '',
      trimMaterial: 'gold',
      trimPattern: 'silence',
      skullTexture: '',
      flags: { 'unbreakable': true },
      stats: {
        'required-level': { rng: false, val: 40 },
        'required-hp': { rng: false, val: 30 },
        'additional-hp': { rng: false, val: 22 },
        'armor': { rng: false, val: 12 },
        'defense': { rng: true, base: 50, scale: 2, spread: 0.08, maxSpread: 0.15 },
        'max-health': { rng: true, base: 60, scale: 3, spread: 0.1, maxSpread: 0.2 },
        'damage-reduction': { rng: false, val: 12 },
        'pve-damage-reduction': { rng: false, val: 15 },
        'block-rating': { rng: false, val: 15 },
        'knockback-resistance': { rng: false, val: 30 }
      },
      elements: {},
      abilities: [],
      gems: ['Blue', 'Yellow'],
      enchants: [{ id: 'protection', level: 5 }],
      permEffects: [{ id: 'DAMAGE_RESISTANCE', level: 1 }],
      upgrade: { enabled: true, template: 'armor-default', max: 10, min: 0, success: 75, ref: 'armor-stone', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    }),

    blood_ring: () => ({
      id: 'NHAN_HUYET_NGUYET',
      type: 'RING',
      material: 'EMERALD',
      name: '&#F43F5E&lNhẫn Huyết Nguyệt',
      lore: ['&7Chiếc nhẫn cổ gia tăng tiềm năng và khả năng hút sinh lực.'],
      tier: 'SUPERIOR',
      itemSet: 'BLOODMOON_SET',
      revisionId: 1,
      customModelData: 4012,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unstackable': true },
      stats: {
        'required-level': { rng: false, val: 30 },
        'additional-phy': { rng: false, val: 8 },
        'additional-ap': { rng: false, val: 8 },
        'custom-myluck': { rng: false, val: 5 },
        'critical-strike-chance': { rng: false, val: 10 },
        'lifesteal': { rng: false, val: 6 },
        'spell-vampirism': { rng: false, val: 8 }
      },
      elements: {},
      abilities: [],
      gems: ['Purple'],
      enchants: [],
      permEffects: [],
      upgrade: { enabled: false, template: '', max: 10, min: 0, success: 100, ref: '', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    }),

    dragon_core: () => ({
      id: 'LOI_THAN_LONG',
      type: 'CORE',
      material: 'EMERALD',
      name: '&#A5D0FF&lLõi Thần Long',
      lore: ['&7Lõi năng lượng thuần khiết khai mở cả 4 nguồn Tiềm Năng.'],
      tier: 'LEGENDARY',
      itemSet: 'DRAGON_SET',
      revisionId: 1,
      customModelData: 4500,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unstackable': true },
      stats: {
        'required-level': { rng: false, val: 55 },
        'additional-hp': { rng: false, val: 15 },
        'additional-phy': { rng: false, val: 15 },
        'additional-ap': { rng: false, val: 15 },
        'additional-proj': { rng: false, val: 15 },
        'max-health': { rng: false, val: 40 },
        'max-mana': { rng: false, val: 50 },
        'cooldown-reduction': { rng: false, val: 10 }
      },
      elements: {},
      abilities: [],
      gems: ['Uncolored'],
      enchants: [],
      permEffects: [],
      upgrade: { enabled: false, template: '', max: 10, min: 0, success: 100, ref: '', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    }),

    power_gem: () => ({
      id: 'NGOC_HUYET_LONG',
      type: 'GEM_STONE',
      material: 'EMERALD',
      name: '&#EF4444&lNgọc Huyết Long &7(Cấp III)',
      lore: ['&7Kéo thả vào trang bị có &a[Red]&7 để khảm chỉ số.'],
      tier: 'EPIC',
      itemSet: '',
      revisionId: 1,
      customModelData: 5001,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: {},
      stats: {
        'gem-color': { rng: false, val: 'Red' },
        'success-rate': { rng: false, val: 85 },
        'item-type-restriction': { rng: false, val: 'SWORD,BOW,STAFF' },
        'additional-phy': { rng: false, val: 6 },
        'attack-damage': { rng: false, val: 10 },
        'critical-strike-power': { rng: false, val: 18 }
      },
      elements: {},
      abilities: [],
      gems: [],
      enchants: [],
      permEffects: [],
      upgrade: { enabled: false, template: '', max: 10, min: 0, success: 100, ref: '', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    }),

    elixir: () => ({
      id: 'THAN_DUOC_PHUC_SINH',
      type: 'CONSUMABLE',
      material: 'APPLE',
      name: '&#FFEE00&lThần Dược Phục Sinh',
      lore: ['&7Phục hồi lượng lớn Máu, Ma Lực và Thể Lực ngay tức khắc.'],
      tier: 'RARE',
      itemSet: '',
      revisionId: 1,
      customModelData: 6002,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'hide-potion-effects': true },
      stats: {
        'restore-health': { rng: false, val: 80 },
        'restore-mana': { rng: false, val: 80 },
        'restore-stamina': { rng: false, val: 50 },
        'item-cooldown': { rng: false, val: 15 },
        'max-consume': { rng: false, val: 5 },
        'vanilla-eating': { rng: false, val: true }
      },
      elements: {},
      abilities: [],
      gems: [],
      enchants: [],
      permEffects: [],
      upgrade: { enabled: false, template: '', max: 10, min: 0, success: 100, ref: '', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    })
  };

  // =========================================================================
  // TIỆN ÍCH CHUẨN HÓA & XỬ LÝ MÀU MINECRAFT
  // =========================================================================
  function createEmptyCrafting() {
    return {
      mode: 'none',
      outputAmount: 1,
      shaped: Array.from({ length: 9 }, () => ({ source: 'AIR', mat: 'DIAMOND', mmoType: 'MATERIAL', mmoId: '', amount: 1 })),
      shapeless: [{ spec: 'v DIAMOND 2' }],
      furnace: { input: 'v IRON_INGOT 1', ticks: 200, exp: 1.0 },
      smithing: {
        template: 'v NETHERITE_UPGRADE_SMITHING_TEMPLATE 1',
        input1: 'v DIAMOND_SWORD 1',
        input2: 'm MATERIAL DRAGON_INGOT 1',
        keepEnchants: true,
        keepUpgrades: true,
        dropGems: false
      }
    };
  }

  function createDefaultItem(index = 1) {
    return {
      id: index === 1 ? 'KIEM_TAN_THU' : `VAT_PHAM_${index}`,
      type: 'SWORD',
      material: 'IRON_SWORD',
      name: '&#FDE047&lKiếm Tân Thủ',
      lore: ['&7Vũ khí rèn bởi &eSushiGangs Studio&7.'],
      tier: 'RARE',
      itemSet: '',
      revisionId: 1,
      customModelData: '',
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: {},
      stats: {
        'required-level': { rng: false, val: 1 },
        'additional-phy': { rng: false, val: 5 },
        'attack-damage': { rng: false, val: 12 },
        'attack-speed': { rng: false, val: 1.6 },
        'critical-strike-chance': { rng: false, val: 10 }
      },
      elements: {},
      abilities: [],
      gems: [],
      enchants: [],
      permEffects: [],
      upgrade: { enabled: false, template: '', max: 10, min: 0, success: 80, ref: '', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    };
  }

  function normVi(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function yamlQuote(str) {
    const s = String(str ?? '');
    return `'${s.replace(/'/g, "''")}'`;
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
      const stopStr = stops.join(':');
      const inner = bold ? `<bold>${rawText}</bold>` : rawText;
      return `<gradient:${stopStr}>${inner}</gradient>`;
    }
    const chars = Array.from(rawText);
    if (chars.length === 1) {
      return `&#${stops[0].slice(1)}${bold ? '&l' : ''}${chars[0]}`;
    }
    let out = '';
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === ' ') {
        out += ' ';
        continue;
      }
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

  // Làm sạch ký tự icon ResourcePack (CJK đơn ở đầu dòng hoặc Emoji cuối Tier) khi xem trên trình duyệt web
  function cleanRpPlaceholder(fmtLine, showRawGlyphs) {
    if (showRawGlyphs) return fmtLine;
    // Bỏ `&f<1 ký tự CJK/Emoji> ` ở đầu chuỗi trong stats.yml và thay bằng dấu bullet gọn `&8▸ `
    return fmtLine.replace(/^&f[\u{4E00}-\u{9FFF}\u{3400}-\u{4DBF}\u{1F300}-\u{1FAFF}]\s*/u, '&8▸ ')
                  .replace(/^&f\s+/, '');
  }

  // =========================================================================
  // TRẠNG THÁI WORKSPACE
  // =========================================================================
  let state = {
    items: [createDefaultItem(1)],
    currentIndex: 0,
    colorFormat: 'legacy',
    yamlScope: 'single',
    statCat: 'all',
    statQuery: '',
    craftSelectedSlots: [0],
    showRpGlyphs: false
  };

  function loadWorkspaceFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
        state.items = parsed.items;
        state.currentIndex = Math.min(parsed.currentIndex || 0, state.items.length - 1);
        state.colorFormat = parsed.colorFormat || 'legacy';
        state.showRpGlyphs = Boolean(parsed.showRpGlyphs);
      }
    } catch (e) {}
  }

  function saveWorkspaceToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        items: state.items,
        currentIndex: state.currentIndex,
        colorFormat: state.colorFormat,
        showRpGlyphs: state.showRpGlyphs
      }));
    } catch (e) {}
  }

  function curItem() {
    return state.items[state.currentIndex];
  }

  // =========================================================================
  // SINH MÃ YAML CHUẨN MMOITEMS
  // =========================================================================
  function formatCraftSlotSpec(slot) {
    if (!slot || slot.source === 'AIR') return 'AIR';
    const amt = Math.max(1, parseInt(slot.amount, 10) || 1);
    if (slot.source === 'mmoitem') {
      const t = (slot.mmoType || 'MATERIAL').trim().toUpperCase();
      const id = (slot.mmoId || 'ITEM_ID').trim().toUpperCase();
      return `m ${t} ${id} ${amt}`;
    }
    const mat = (slot.mat || 'DIAMOND').trim().toUpperCase();
    return `v ${mat} ${amt}`;
  }

  function generateItemYaml(item) {
    const rawId = (item.id || 'CUSTOM_ITEM').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '_');
    const lines = [];
    lines.push(`${rawId}:`);
    lines.push(`  base:`);
    lines.push(`    material: ${(item.material || 'STONE').trim().toUpperCase()}`);

    if (item.name && item.name.trim()) {
      lines.push(`    name: ${yamlQuote(item.name.trim())}`);
    }

    if (item.customModelData !== '' && item.customModelData !== null && !isNaN(item.customModelData)) {
      lines.push(`    custom-model-data: ${Number(item.customModelData)}`);
    }

    if (item.lore && item.lore.length > 0) {
      const nonEmptyLore = item.lore.filter(l => l !== undefined);
      if (nonEmptyLore.length > 0) {
        lines.push(`    lore:`);
        nonEmptyLore.forEach(l => lines.push(`      - ${yamlQuote(l)}`));
      }
    }

    if (item.tier && item.tier.trim()) {
      lines.push(`    tier: ${item.tier.trim().toUpperCase()}`);
    }
    if (item.itemSet && item.itemSet.trim()) {
      lines.push(`    set: ${item.itemSet.trim().toUpperCase()}`);
    }
    if (item.revisionId && Number(item.revisionId) > 0) {
      lines.push(`    revision-id: ${Number(item.revisionId)}`);
    }

    if (item.dyeColor && item.dyeColor.trim()) {
      lines.push(`    dye-color: ${yamlQuote(item.dyeColor.trim())}`);
    }
    if (item.trimMaterial) lines.push(`    trim-material: ${item.trimMaterial}`);
    if (item.trimPattern) lines.push(`    trim-pattern: ${item.trimPattern}`);
    if (item.skullTexture && item.skullTexture.trim()) {
      lines.push(`    skull-texture:`);
      lines.push(`      value: ${yamlQuote(item.skullTexture.trim())}`);
    }

    if (item.flags) {
      BOOLEAN_FLAGS.forEach(flag => {
        if (item.flags[flag]) lines.push(`    ${flag}: true`);
      });
    }

    // Active Stats
    Object.keys(item.stats || {}).forEach(key => {
      const entry = item.stats[key];
      const meta = STAT_MAP[key] || { type: 'num' };
      if (!entry) return;

      if (meta.type === 'bool') {
        lines.push(`    ${key}: ${Boolean(entry.val)}`);
      } else if (meta.type === 'list') {
        const arr = String(entry.val || '').split(',').map(s => s.trim()).filter(Boolean);
        if (arr.length > 0) {
          lines.push(`    ${key}:`);
          arr.forEach(v => lines.push(`      - ${yamlQuote(v)}`));
        }
      } else if (meta.type === 'str') {
        if (String(entry.val || '').trim()) {
          lines.push(`    ${key}: ${yamlQuote(String(entry.val).trim())}`);
        }
      } else {
        if (entry.rng) {
          const baseVal = Number(entry.base) || 0;
          lines.push(`    ${key}:`);
          lines.push(`      base: ${baseVal}`);
          if (entry.scale !== '' && entry.scale !== undefined && Number(entry.scale) !== 0) lines.push(`      scale: ${Number(entry.scale)}`);
          if (entry.spread !== '' && entry.spread !== undefined && Number(entry.spread) !== 0) lines.push(`      spread: ${Number(entry.spread)}`);
          if (entry.maxSpread !== '' && entry.maxSpread !== undefined && Number(entry.maxSpread) !== 0) lines.push(`      max-spread: ${Number(entry.maxSpread)}`);
        } else if (entry.val !== '' && entry.val !== undefined) {
          const numVal = isNaN(Number(entry.val)) ? yamlQuote(entry.val) : Number(entry.val);
          lines.push(`    ${key}: ${numVal}`);
        }
      }
    });

    // Elements
    const validElems = Object.keys(item.elements || {}).filter(ek => {
      const el = item.elements[ek];
      return el && (Number(el.damage) || Number(el.defense) || Number(el.weakness));
    });
    if (validElems.length > 0) {
      lines.push(`    element:`);
      validElems.forEach(ek => {
        const el = item.elements[ek];
        lines.push(`      ${ek}:`);
        if (Number(el.damage)) lines.push(`        damage: ${Number(el.damage)}`);
        if (Number(el.defense)) lines.push(`        defense: ${Number(el.defense)}`);
        if (Number(el.weakness)) lines.push(`        weakness: ${Number(el.weakness)}`);
      });
    }

    if (item.gems && item.gems.length > 0) {
      lines.push(`    gem-sockets:`);
      item.gems.forEach(g => lines.push(`      - ${g}`));
    }

    if (item.enchants && item.enchants.length > 0) {
      const validEnch = item.enchants.filter(e => e.id && e.id.trim());
      if (validEnch.length > 0) {
        lines.push(`    enchants:`);
        validEnch.forEach(e => lines.push(`      ${e.id.trim().toLowerCase()}: ${Number(e.level) || 1}`));
      }
    }

    if (item.permEffects && item.permEffects.length > 0) {
      const validEff = item.permEffects.filter(e => e.id && e.id.trim());
      if (validEff.length > 0) {
        lines.push(`    perm-effects:`);
        validEff.forEach(e => lines.push(`      ${e.id.trim().toUpperCase()}: ${Number(e.level) || 1}`));
      }
    }

    if (item.abilities && item.abilities.length > 0) {
      const validAb = item.abilities.filter(a => a.type && a.type.trim());
      if (validAb.length > 0) {
        lines.push(`    ability:`);
        validAb.forEach((ab, idx) => {
          lines.push(`      ability${idx + 1}:`);
          lines.push(`        type: ${ab.type.trim()}`);
          lines.push(`        mode: ${ab.mode || 'RIGHT_CLICK'}`);
          if (ab.cooldown !== '' && ab.cooldown !== undefined) lines.push(`        cooldown: ${Number(ab.cooldown)}`);
          if (ab.mana !== '' && ab.mana !== undefined) lines.push(`        mana: ${Number(ab.mana)}`);
          if (ab.stamina !== '' && ab.stamina !== undefined) lines.push(`        stamina: ${Number(ab.stamina)}`);
          if (ab.damage !== '' && ab.damage !== undefined) lines.push(`        damage: ${Number(ab.damage)}`);
          if (ab.extra && ab.extra.trim()) {
            ab.extra.split(';').map(p => p.trim()).filter(Boolean).forEach(pair => {
              const eqIdx = pair.indexOf('=');
              if (eqIdx > 0) {
                const k = pair.slice(0, eqIdx).trim();
                const v = pair.slice(eqIdx + 1).trim();
                lines.push(`        ${k}: ${isNaN(Number(v)) ? yamlQuote(v) : Number(v)}`);
              }
            });
          }
        });
      }
    }

    if (item.upgrade && item.upgrade.enabled) {
      lines.push(`    upgrade:`);
      if (item.upgrade.template) lines.push(`      template: ${item.upgrade.template.trim()}`);
      if (item.upgrade.max !== '' && item.upgrade.max !== undefined) lines.push(`      max: ${Number(item.upgrade.max)}`);
      if (item.upgrade.min !== '' && item.upgrade.min !== undefined && Number(item.upgrade.min) !== 0) lines.push(`      min: ${Number(item.upgrade.min)}`);
      if (item.upgrade.success !== '' && item.upgrade.success !== undefined) lines.push(`      success: ${Number(item.upgrade.success)}`);
      if (item.upgrade.ref) lines.push(`      reference: ${item.upgrade.ref.trim()}`);
      if (item.upgrade.workbench) lines.push(`      workbench: true`);
      if (item.upgrade.destroy) lines.push(`      destroy: true`);
    }

    const cr = item.crafting;
    if (cr && cr.mode && cr.mode !== 'none') {
      lines.push(`    crafting:`);
      if (cr.mode === 'shaped') {
        const s = cr.shaped || [];
        const r1 = [0, 1, 2].map(i => formatCraftSlotSpec(s[i])).join('|');
        const r2 = [3, 4, 5].map(i => formatCraftSlotSpec(s[i])).join('|');
        const r3 = [6, 7, 8].map(i => formatCraftSlotSpec(s[i])).join('|');
        lines.push(`      shaped:`);
        lines.push(`        '1':`);
        if (Number(cr.outputAmount) > 1) lines.push(`          output-amount: ${Number(cr.outputAmount)}`);
        lines.push(`          input:`);
        lines.push(`            - ${r1}`);
        lines.push(`            - ${r2}`);
        lines.push(`            - ${r3}`);
      } else if (cr.mode === 'shapeless') {
        const list = (cr.shapeless || []).map(x => (x.spec || '').trim()).filter(Boolean);
        if (list.length > 0) {
          lines.push(`      shapeless:`);
          lines.push(`        '1':`);
          if (Number(cr.outputAmount) > 1) lines.push(`          output-amount: ${Number(cr.outputAmount)}`);
          lines.push(`          input:`);
          list.forEach(sp => lines.push(`            - ${sp}`));
        }
      } else if (cr.mode === 'furnace' || cr.mode === 'blast' || cr.mode === 'smoker') {
        lines.push(`      ${cr.mode}:`);
        lines.push(`        '1':`);
        lines.push(`          input: ${(cr.furnace?.input || 'v IRON_INGOT 1').trim()}`);
        lines.push(`          time: ${Number(cr.furnace?.ticks) || 200}`);
        lines.push(`          experience: ${Number(cr.furnace?.exp) || 1.0}`);
      } else if (cr.mode === 'smithing') {
        const sm = cr.smithing || {};
        lines.push(`      smithing:`);
        lines.push(`        '1':`);
        if (sm.template && sm.template.trim()) lines.push(`          template: ${sm.template.trim()}`);
        lines.push(`          input: ${(sm.input1 || 'v DIAMOND_SWORD 1').trim()}|${(sm.input2 || 'v NETHERITE_INGOT 1').trim()}`);
        lines.push(`          drop-gems: ${Boolean(sm.dropGems)}`);
        lines.push(`          keep-enchants: ${Boolean(sm.keepEnchants)}`);
        lines.push(`          keep-upgrades: ${Boolean(sm.keepUpgrades)}`);
      }
    }

    return lines.join('\n');
  }

  // =========================================================================
  // 5. LIVE LORE PREVIEW 1:1 THEO lore-format.yml & stats.yml CỦA SERVER
  // =========================================================================
  const MODE_LABELS = {
    RIGHT_CLICK: 'Chuột Phải',
    LEFT_CLICK: 'Chuột Trái',
    SHIFT_RIGHT_CLICK: 'Shift + Chuột Phải',
    SHIFT_LEFT_CLICK: 'Shift + Chuột Trái',
    ATTACK: 'Đánh Trúng',
    DAMAGED: 'Khi Bị Đánh',
    DAMAGED_BY_ENTITY: 'Bị Đánh Bởi Thực Thể',
    SNEAK: 'Khi Ngồi',
    TIMER: 'Định Kỳ',
    LOGIN: 'Khi Vào Server'
  };

  function renderServerStatLine(key, entry, showRawGlyphs) {
    const meta = STAT_MAP[key];
    let valNum = entry.rng ? (Number(entry.base) || 0) : Number(entry.val);
    let valDisplay = '';

    if (entry.rng) {
      const base = Number(entry.base) || 0;
      const maxSp = Number(entry.maxSpread) || Number(entry.spread) || 0;
      if (maxSp > 0) {
        const minV = +(base * (1 - maxSp)).toFixed(1);
        const maxV = +(base * (1 + maxSp)).toFixed(1);
        valDisplay = `${minV}➔${maxV}`;
      } else {
        valDisplay = `${base}${Number(entry.scale) ? ` (+${entry.scale}/lv)` : ''}`;
      }
    } else {
      valDisplay = String(entry.val ?? '');
    }

    if (meta && meta.type === 'bool') {
      if (!entry.val) return null;
      const tpl = meta.fmt || `&7${meta.vi}`;
      return renderMcRichText(cleanRpPlaceholder(tpl, showRawGlyphs), '#AAAAAA');
    }

    const plusSign = (!isNaN(valNum) && valNum >= 0) ? '+' : '';
    let tpl = (meta && meta.fmt) ? meta.fmt : `&8▸ &7${meta ? meta.vi : key}: &f<plus>{value}`;
    tpl = cleanRpPlaceholder(tpl, showRawGlyphs);
    tpl = tpl.replace(/<plus>/g, plusSign).replace(/\{value\}/g, valDisplay);
    return renderMcRichText(tpl, '#AAAAAA');
  }

  function renderLiveTooltip() {
    const box = document.getElementById('miLiveTooltip');
    const badge = document.getElementById('miPreviewTypeBadge');
    if (!box) return;

    const item = curItem();
    const typeKey = (item.type || 'SWORD').toUpperCase();
    const typeMeta = SERVER_TYPES[typeKey];
    if (badge) {
      badge.textContent = typeKey;
      badge.style.color = typeMeta?.deprecated ? '#ff6b6b' : 'var(--accent-2)';
    }

    const rawRp = state.showRpGlyphs;
    const rows = [];
    const pushLine = (html) => rows.push(`<div class="mc-tooltip__line">${html}</div>`);
    const pushSection = (linesArr, customBarText = '') => {
      if (!linesArr || linesArr.length === 0) return;
      if (customBarText) {
        pushLine(renderMcRichText(customBarText, '#555555'));
      } else if (rows.length > 0) {
        rows.push('<div class="mc-tooltip__sep"></div>');
      }
      linesArr.forEach(pushLine);
    };

    // [0] TÊN VẬT PHẨM + PHÙ PHÉP VANILLA
    const titleHtml = item.name ? renderMcRichText(item.name, '#FFFFFF') : `<span style="color:#FFFFFF">${escHtml(item.id || 'Item')}</span>`;
    const upgTag = (item.upgrade && item.upgrade.enabled && item.upgrade.max)
      ? ` <span style="color:#FFAA00">(+${escHtml(item.upgrade.max)})</span>`
      : '';
    pushLine(titleHtml + upgTag);

    if (typeMeta?.deprecated) {
      pushLine(`<span style="color:#FF5555; font-size:0.82rem;">⚠ Lưu ý: Loại ${escHtml(typeKey)} đang đánh dấu Không Dùng trong item-types.yml!</span>`);
    }

    if (item.enchants && item.enchants.length > 0 && !item.flags?.['hide-enchants']) {
      item.enchants.forEach(e => {
        if (e.id) {
          const pretty = e.id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
          pushLine(`<span style="color:#AAAAAA">${escHtml(pretty)} ${escHtml(e.level)}</span>`);
        }
      });
    }

    // [1] #item-type# (Dòng 12 lore-format.yml: item-type: '&c{type}')
    const customDispType = item.stats?.['displayed-type']?.val;
    const rawTypeLabel = customDispType || (typeMeta ? typeMeta.loreName : typeKey);
    pushLine(renderMcRichText(`&c${rawTypeLabel}`, '#FF5555'));

    // [2] YÊU CẦU & 4 TIỀM NĂNG SERVER (Dòng 14-33 lore-format.yml)
    const reqSection = [];
    LORE_REQ_ORDER.forEach(k => {
      if (item.stats && item.stats[k] !== undefined) {
        const line = renderServerStatLine(k, item.stats[k], rawRp);
        if (line) reqSection.push(line);
      }
    });
    pushSection(reqSection);

    // [3] CHỈ SỐ CHÍNH THEO ĐÚNG THỨ TỰ lore-format.yml (Dòng 38-143)
    const handledKeys = new Set([...LORE_REQ_ORDER, 'displayed-type', 'max-durability', 'gem-color', 'item-type-restriction', 'gem-upgrade-scaling', 'will-break', 'lost-when-broken', 'repair-type', 'stack-size', 'crafting-permission', 'commands', 'consume-seconds', 'vanilla-eating', 'inedible', 'self-consumable']);
    const mainStatsSection = [];

    // Cờ two-handed / handworn từ flags cũng hiển thị trong stats.yml
    LORE_MAIN_STATS_ORDER.forEach(k => {
      handledKeys.add(k);
      if (k === 'two-handed' && item.flags?.['two-handed'] && !item.stats?.[k]) {
        mainStatsSection.push(renderServerStatLine('two-handed', { val: true }, rawRp));
        return;
      }
      if (k === 'handworn' && item.flags?.['handworn'] && !item.stats?.[k]) {
        mainStatsSection.push(renderServerStatLine('handworn', { val: true }, rawRp));
        return;
      }
      if (item.stats && item.stats[k] !== undefined) {
        const line = renderServerStatLine(k, item.stats[k], rawRp);
        if (line) mainStatsSection.push(line);
      }
    });

    // Các chỉ số custom ngoài danh sách chuẩn
    Object.keys(item.stats || {}).forEach(k => {
      if (!handledKeys.has(k)) {
        const line = renderServerStatLine(k, item.stats[k], rawRp);
        if (line) mainStatsSection.push(line);
      }
    });
    pushSection(mainStatsSection);

    // [4] #elements# (Dòng 146 lore-format.yml)
    const elemSection = [];
    Object.keys(item.elements || {}).forEach(ek => {
      const el = item.elements[ek];
      const em = ELEMENT_META[ek] || { label: ek, color: '#FDE047' };
      if (Number(el.damage)) elemSection.push(`<span style="color:${em.color}">✦ +${Number(el.damage)} Sát Thương ${escHtml(em.label)}</span>`);
      if (Number(el.defense)) elemSection.push(`<span style="color:${em.color}">❈ +${Number(el.defense)} Kháng ${escHtml(em.label)}</span>`);
      if (Number(el.weakness)) elemSection.push(`<span style="color:#FF6B6B">✧ +${Number(el.weakness)}% Điểm Yếu ${escHtml(em.label)}</span>`);
    });
    pushSection(elemSection);

    // [5] #abilities# (Dòng 152 lore-format.yml — format chuẩn stats.yml dòng 29-30)
    // ability-format: '&a>&8| &7{trigger} &8|&e|&8| &7{ability}'
    // ability-modifier: ' &f>&8|&7 {modifier}&8: &f{value}'
    const abSection = [];
    if (item.abilities && item.abilities.length > 0) {
      item.abilities.filter(a => a.type && a.type.trim()).forEach((ab, idx) => {
        if (idx > 0) abSection.push('');
        const trig = MODE_LABELS[ab.mode] || ab.mode;
        abSection.push(renderMcRichText(`&a>&8| &7${trig} &8|&e|&8| &7${ab.type}`, '#AAAAAA'));
        if (ab.damage !== '' && ab.damage !== undefined) abSection.push(renderMcRichText(` &f>&8|&7 Sát Thương&8: &f${ab.damage}`, '#AAAAAA'));
        if (ab.mana !== '' && ab.mana !== undefined) abSection.push(renderMcRichText(` &f>&8|&7 Ma Lực&8: &f${ab.mana}`, '#AAAAAA'));
        if (ab.cooldown !== '' && ab.cooldown !== undefined) abSection.push(renderMcRichText(` &f>&8|&7 Hồi Chiêu&8: &f${ab.cooldown}s`, '#AAAAAA'));
      });
    }
    pushSection(abSection);

    // [6] #perm-effects# (Dòng 155-156 lore-format.yml có thanh tiêu đề Effects!)
    if (item.permEffects && item.permEffects.length > 0 && !item.flags?.['hide-potion-effects']) {
      const effLines = item.permEffects.filter(e => e.id).map(e =>
        renderMcRichText(`&f &7Hiệu ứng: &f${e.id} ${e.level}`, '#AAAAAA')
      );
      pushSection(effLines, '&8&m--------&b&l &nEffects&8 &m---------------');
    }

    // [7] #gem-stones# (Dòng 160 lore-format.yml — empty-gem-socket: '&f鵼 &7Ô Ngọc &a[{name}&a] Trống')
    if (item.gems && item.gems.length > 0) {
      const gemLines = item.gems.map(g => {
        const tpl = cleanRpPlaceholder(`&f鵼 &7Ô Ngọc &a[${g}&a] Trống`, rawRp);
        return renderMcRichText(tpl, '#AAAAAA');
      });
      pushSection(gemLines);
    }

    // [8] #lore# & #gem-stone-lore# (Dòng 163-164 lore-format.yml)
    const loreLines = [];
    if (item.lore && item.lore.some(l => l.trim() !== '')) {
      item.lore.forEach(l => loreLines.push(l ? renderMcRichText(l, '#AAAAAA') : '&nbsp;'));
    }
    if (typeKey === 'GEM_STONE') {
      const gemLoreTpl = rawRp ? '&f😁 &8[&2*&8] &aCó thể khảm vào vật phẩm' : '&8[&2*&8] &aCó thể khảm vào vật phẩm';
      loreLines.push(renderMcRichText(gemLoreTpl, '#55FF55'));
    }
    pushSection(loreLines);

    // [9] #set# (Dòng 166 lore-format.yml)
    if (item.itemSet && item.itemSet.trim()) {
      pushSection([renderMcRichText(`&6★ Bộ Trang Bị: &e${item.itemSet.trim()}`, '#FFAA00')]);
    }

    // [10] #tier# & #durability# Ở CUỐI CÙNG (Dòng 168-169 lore-format.yml!)
    const bottomSection = [];
    const tierKey = (item.tier || '').trim().toUpperCase();
    if (tierKey) {
      const tMeta = SERVER_TIERS[tierKey];
      const tierVal = tMeta ? (rawRp ? tMeta.raw : tMeta.clean) : `&e${tierKey}`;
      const tierTpl = cleanRpPlaceholder(`&f噾 &7Phẩm Chất: ${tierVal}`, rawRp);
      bottomSection.push(renderMcRichText(tierTpl, '#AAAAAA'));
    }
    if (item.stats?.['max-durability']) {
      const d = item.stats['max-durability'].rng ? item.stats['max-durability'].base : item.stats['max-durability'].val;
      const durTpl = cleanRpPlaceholder(`&f熋 &7Độ Bền: &f${d} / ${d}`, rawRp);
      bottomSection.push(renderMcRichText(durTpl, '#AAAAAA'));
    }
    pushSection(bottomSection);

    box.innerHTML = rows.join('');
  }

  // =========================================================================
  // ĐỒNG BỘ GIAO DIỆN FORM
  // =========================================================================
  function refreshPreviewAndYaml() {
    renderLiveTooltip();

    const out = document.getElementById('miYamlOutput');
    const totalSpan = document.getElementById('miTotalItemsCount');
    const statBadge = document.getElementById('miActiveStatCount');

    if (totalSpan) totalSpan.textContent = state.items.length;
    if (statBadge) {
      const count = Object.keys(curItem().stats || {}).length + Object.keys(curItem().elements || {}).length;
      statBadge.textContent = count;
    }

    if (out) {
      out.value = state.yamlScope === 'all'
        ? state.items.map(generateItemYaml).join('\n\n')
        : generateItemYaml(curItem());
    }

    saveWorkspaceToStorage();
  }

  function renderItemTabs() {
    const wrap = document.getElementById('miItemTabs');
    if (!wrap) return;
    wrap.innerHTML = '';

    state.items.forEach((it, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mi-item-tab' + (idx === state.currentIndex ? ' active' : '');
      btn.innerHTML = `<span>${escHtml(it.id || 'ITEM')}</span> <small>[${escHtml(it.type || 'SWORD')}]</small>`;
      btn.addEventListener('click', () => {
        state.currentIndex = idx;
        loadCurrentItemToUI();
      });
      wrap.appendChild(btn);
    });
  }

  function renderStatCatalog() {
    const catalog = document.getElementById('miStatCatalog');
    if (!catalog) return;
    catalog.innerHTML = '';

    const q = normVi(state.statQuery.trim());
    const cat = state.statCat;
    const item = curItem();

    const filtered = MI_STATS.filter(s => {
      if (cat !== 'all' && s.cat !== cat) return false;
      if (!q) return true;
      return normVi(`${s.id} ${s.vi} ${s.kw}`).includes(q);
    });

    filtered.forEach(s => {
      const isAdded = Boolean(item.stats && item.stats[s.id]);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mi-stat-chip' + (isAdded ? ' added' : '');
      btn.title = `${s.vi} (${s.id})`;
      btn.innerHTML = `
        <div class="mi-stat-chip__info">
          <div class="mi-stat-chip__vi">${escHtml(s.vi)}</div>
          <div class="mi-stat-chip__id">${escHtml(s.id)}</div>
        </div>
        <span class="mi-stat-chip__action">${isAdded ? '✓' : '+'}</span>
      `;
      btn.addEventListener('click', () => {
        if (item.stats[s.id]) {
          delete item.stats[s.id];
        } else if (s.type === 'num') {
          item.stats[s.id] = { rng: false, val: s.def, base: s.def, scale: 0, spread: 0.1, maxSpread: 0.2 };
        } else {
          item.stats[s.id] = { rng: false, val: s.def };
        }
        renderStatCatalog();
        renderActiveStats();
        refreshPreviewAndYaml();
      });
      catalog.appendChild(btn);
    });

    const customBtn = document.createElement('button');
    customBtn.type = 'button';
    customBtn.className = 'mi-stat-chip';
    customBtn.style.borderStyle = 'dashed';
    const suggestedKey = state.statQuery.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');
    customBtn.innerHTML = `
      <div class="mi-stat-chip__info">
        <div class="mi-stat-chip__vi" style="color: var(--accent-1);">+ Thêm Chỉ Số Custom</div>
        <div class="mi-stat-chip__id">${suggestedKey ? escHtml(suggestedKey) : 'Nhập key custom-stats.yml...'}</div>
      </div>
      <span class="mi-stat-chip__action">+</span>
    `;
    customBtn.addEventListener('click', () => {
      const key = prompt('Nhập mã YAML của chỉ số tùy chỉnh (VD: custom-myluck, faction-damage-boss):', suggestedKey || '');
      if (!key) return;
      const cleanKey = key.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '-');
      if (!cleanKey) return;
      item.stats[cleanKey] = { rng: false, val: 10, base: 10, scale: 0, spread: 0.1, maxSpread: 0.2 };
      renderStatCatalog();
      renderActiveStats();
      refreshPreviewAndYaml();
    });
    catalog.appendChild(customBtn);
  }

  function renderActiveStats() {
    const list = document.getElementById('miActiveStatsList');
    if (!list) return;
    list.innerHTML = '';

    const item = curItem();
    const keys = Object.keys(item.stats || {});
    if (keys.length === 0) {
      list.innerHTML = '<div style="color: var(--text-dark); font-size: 0.88rem; padding: 10px 0;">Chưa gắn chỉ số nào. Hãy tìm kiếm và nhấp chọn chỉ số ở bảng phía trên!</div>';
      return;
    }

    keys.forEach(key => {
      const entry = item.stats[key];
      const meta = STAT_MAP[key] || { id: key, vi: `Custom: ${key}`, type: 'num', unit: '' };
      const row = document.createElement('div');
      row.className = 'mi-stat-row';

      let rightControls = '';
      if (meta.type === 'bool') {
        rightControls = `<label class="mi-chk-inline"><input type="checkbox" class="mi-stat-bool" ${entry.val ? 'checked' : ''}> Bật (true)</label>`;
      } else if (meta.type === 'str' || meta.type === 'list') {
        rightControls = `<input type="text" class="mi-input mi-mono mi-stat-val" style="width: 220px; padding: 6px 10px;" value="${escHtml(entry.val ?? '')}">`;
      } else {
        rightControls = `
          ${!entry.rng ? `<input type="number" step="any" class="mi-input mi-mono mi-stat-val" style="width: 120px; padding: 6px 10px;" value="${escHtml(entry.val ?? entry.base ?? 0)}">` : ''}
          <button type="button" class="mi-rng-toggle ${entry.rng ? 'active' : ''}" title="Chuyển đổi Cố định / Ngẫu nhiên theo cấp">${entry.rng ? '🎲 RNG Bật' : '🎲 RNG'}</button>
        `;
      }

      row.innerHTML = `
        <div class="mi-stat-row__top">
          <div class="mi-stat-row__title">
            <strong>${escHtml(meta.vi)}</strong>
            <code>${escHtml(key)}</code>
          </div>
          <div class="mi-stat-row__controls">
            ${rightControls}
            <button type="button" class="mi-chip-btn mi-chip-btn--danger mi-stat-del" style="padding: 4px 9px;">✕</button>
          </div>
        </div>
        ${(meta.type === 'num' && entry.rng) ? `
          <div class="mi-rng-grid">
            <div>
              <label>base (Gốc)</label>
              <input type="number" step="any" class="mi-input mi-mono mi-rng-base" style="padding: 6px 8px;" value="${escHtml(entry.base ?? entry.val ?? 0)}">
            </div>
            <div>
              <label>scale (+/Cấp)</label>
              <input type="number" step="any" class="mi-input mi-mono mi-rng-scale" style="padding: 6px 8px;" value="${escHtml(entry.scale ?? 0)}">
            </div>
            <div>
              <label>spread (Độ lệch)</label>
              <input type="number" step="0.01" class="mi-input mi-mono mi-rng-spread" style="padding: 6px 8px;" value="${escHtml(entry.spread ?? 0.1)}">
            </div>
            <div>
              <label>max-spread (Tối đa)</label>
              <input type="number" step="0.01" class="mi-input mi-mono mi-rng-max" style="padding: 6px 8px;" value="${escHtml(entry.maxSpread ?? 0.2)}">
            </div>
          </div>
        ` : ''}
      `;

      row.querySelector('.mi-stat-bool')?.addEventListener('change', e => { entry.val = e.target.checked; refreshPreviewAndYaml(); });
      row.querySelector('.mi-stat-val')?.addEventListener('input', e => { entry.val = e.target.value; entry.base = e.target.value; refreshPreviewAndYaml(); });

      row.querySelector('.mi-rng-toggle')?.addEventListener('click', () => {
        entry.rng = !entry.rng;
        if (entry.rng) {
          if (entry.base === undefined) entry.base = Number(entry.val) || 0;
          if (entry.scale === undefined) entry.scale = 0;
          if (entry.spread === undefined) entry.spread = 0.1;
          if (entry.maxSpread === undefined) entry.maxSpread = 0.2;
        } else {
          entry.val = entry.base ?? 0;
        }
        renderActiveStats();
        refreshPreviewAndYaml();
      });

      if (entry.rng) {
        row.querySelector('.mi-rng-base')?.addEventListener('input', e => { entry.base = e.target.value; refreshPreviewAndYaml(); });
        row.querySelector('.mi-rng-scale')?.addEventListener('input', e => { entry.scale = e.target.value; refreshPreviewAndYaml(); });
        row.querySelector('.mi-rng-spread')?.addEventListener('input', e => { entry.spread = e.target.value; refreshPreviewAndYaml(); });
        row.querySelector('.mi-rng-max')?.addEventListener('input', e => { entry.maxSpread = e.target.value; refreshPreviewAndYaml(); });
      }

      row.querySelector('.mi-stat-del')?.addEventListener('click', () => {
        delete item.stats[key];
        renderStatCatalog();
        renderActiveStats();
        refreshPreviewAndYaml();
      });

      list.appendChild(row);
    });
  }

  function renderElements() {
    const list = document.getElementById('miElementsList');
    if (!list) return;
    list.innerHTML = '';

    const item = curItem();
    const keys = Object.keys(item.elements || {});
    if (keys.length === 0) {
      list.innerHTML = '<div style="color: var(--text-dark); font-size: 0.88rem;">Chưa thêm sát thương/kháng nguyên tố nào.</div>';
      return;
    }

    keys.forEach(ek => {
      const el = item.elements[ek];
      const meta = ELEMENT_META[ek] || { label: ek, color: '#fde047' };
      const row = document.createElement('div');
      row.className = 'mi-stat-row';
      row.innerHTML = `
        <div class="mi-stat-row__top" style="margin-bottom: 8px;">
          <strong style="color: ${meta.color};">${escHtml(meta.label)}</strong>
          <button type="button" class="mi-chip-btn mi-chip-btn--danger mi-el-del" style="padding: 3px 9px;">✕</button>
        </div>
        <div class="mi-grid-3">
          <div class="mi-field">
            <label>Sát thương (damage)</label>
            <input type="number" step="any" class="mi-input mi-mono mi-el-dmg" value="${escHtml(el.damage ?? 0)}">
          </div>
          <div class="mi-field">
            <label>Kháng (defense)</label>
            <input type="number" step="any" class="mi-input mi-mono mi-el-def" value="${escHtml(el.defense ?? 0)}">
          </div>
          <div class="mi-field">
            <label>Điểm yếu (weakness %)</label>
            <input type="number" step="any" class="mi-input mi-mono mi-el-weak" value="${escHtml(el.weakness ?? 0)}">
          </div>
        </div>
      `;
      row.querySelector('.mi-el-dmg').addEventListener('input', e => { el.damage = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('.mi-el-def').addEventListener('input', e => { el.defense = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('.mi-el-weak').addEventListener('input', e => { el.weakness = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('.mi-el-del').addEventListener('click', () => {
        delete item.elements[ek];
        renderElements();
        refreshPreviewAndYaml();
      });
      list.appendChild(row);
    });
  }

  function renderAbilities() {
    const list = document.getElementById('miAbilitiesList');
    if (!list) return;
    list.innerHTML = '';

    const item = curItem();
    if (!item.abilities || item.abilities.length === 0) {
      list.innerHTML = '<div style="color: var(--text-dark); font-size: 0.88rem;">Chưa có kỹ năng nào. Nhấn "+ Thêm Kỹ Năng" để gắn skill MMOItems hoặc MythicMobs.</div>';
      return;
    }

    item.abilities.forEach((ab, idx) => {
      const card = document.createElement('div');
      card.className = 'mi-card-item';
      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <strong style="color: var(--accent-1); font-size: 0.88rem;">⚡ Kỹ Năng #${idx + 1} (ability${idx + 1})</strong>
          <button type="button" class="mi-chip-btn mi-chip-btn--danger mi-ab-del" style="padding: 3px 9px;">✕</button>
        </div>
        <div class="mi-grid-2" style="margin-bottom: 10px;">
          <div class="mi-field">
            <label>Skill ID (MMOItems hoặc MythicMobs)</label>
            <input type="text" list="miBuiltinAbilitiesList" class="mi-input mi-mono mi-ab-type" placeholder="VD: FIREBOLT hoặc DragonSlash_MM" value="${escHtml(ab.type || '')}">
          </div>
          <div class="mi-field">
            <label>Cách Kích Hoạt (Trigger Mode)</label>
            <select class="mi-select mi-ab-mode">
              ${['RIGHT_CLICK', 'LEFT_CLICK', 'SHIFT_RIGHT_CLICK', 'SHIFT_LEFT_CLICK', 'ATTACK', 'DAMAGED', 'DAMAGED_BY_ENTITY', 'SNEAK', 'TIMER', 'LOGIN'].map(m =>
                `<option value="${m}" ${ab.mode === m ? 'selected' : ''}>${m}</option>`
              ).join('')}
            </select>
          </div>
        </div>
        <div class="mi-grid-3">
          <div class="mi-field">
            <label>Hồi Chiêu (Cooldown s)</label>
            <input type="number" step="any" class="mi-input mi-mono mi-ab-cd" placeholder="VD: 8" value="${escHtml(ab.cooldown ?? '')}">
          </div>
          <div class="mi-field">
            <label>Tiêu Hao Ma Lực (Mana)</label>
            <input type="number" step="any" class="mi-input mi-mono mi-ab-mana" placeholder="VD: 20" value="${escHtml(ab.mana ?? '')}">
          </div>
          <div class="mi-field">
            <label>Sát Thương (Damage)</label>
            <input type="number" step="any" class="mi-input mi-mono mi-ab-dmg" placeholder="VD: 40" value="${escHtml(ab.damage ?? '')}">
          </div>
        </div>
        <div class="mi-field" style="margin-top: 8px;">
          <label>Tham Số Phụ (Tùy chọn — dạng <code>duration=5;amplifier=2;ignite=4</code>)</label>
          <input type="text" class="mi-input mi-mono mi-ab-extra" placeholder="VD: duration=4;knockback=1.5" value="${escHtml(ab.extra || '')}">
        </div>
      `;
      card.querySelector('.mi-ab-type').addEventListener('input', e => { ab.type = e.target.value; refreshPreviewAndYaml(); });
      card.querySelector('.mi-ab-mode').addEventListener('change', e => { ab.mode = e.target.value; refreshPreviewAndYaml(); });
      card.querySelector('.mi-ab-cd').addEventListener('input', e => { ab.cooldown = e.target.value; refreshPreviewAndYaml(); });
      card.querySelector('.mi-ab-mana').addEventListener('input', e => { ab.mana = e.target.value; refreshPreviewAndYaml(); });
      card.querySelector('.mi-ab-dmg').addEventListener('input', e => { ab.damage = e.target.value; refreshPreviewAndYaml(); });
      card.querySelector('.mi-ab-extra').addEventListener('input', e => { ab.extra = e.target.value; refreshPreviewAndYaml(); });
      card.querySelector('.mi-ab-del').addEventListener('click', () => {
        item.abilities.splice(idx, 1);
        renderAbilities();
        refreshPreviewAndYaml();
      });
      list.appendChild(card);
    });
  }

  function renderGems() {
    const wrap = document.getElementById('miGemsList');
    if (!wrap) return;
    wrap.innerHTML = '';
    const item = curItem();
    if (!item.gems || item.gems.length === 0) {
      wrap.innerHTML = '<span style="color: var(--text-dark); font-size: 0.85rem;">Chưa có ô ngọc nào.</span>';
      return;
    }
    item.gems.forEach((g, idx) => {
      const pill = document.createElement('span');
      pill.className = 'mi-gem-pill';
      pill.innerHTML = `<span>◇ [${escHtml(g)}]</span><button type="button" title="Xóa">&times;</button>`;
      pill.querySelector('button').addEventListener('click', () => {
        item.gems.splice(idx, 1);
        renderGems();
        refreshPreviewAndYaml();
      });
      wrap.appendChild(pill);
    });
  }

  function renderEnchants() {
    const wrap = document.getElementById('miEnchantsList');
    if (!wrap) return;
    wrap.innerHTML = '';
    const item = curItem();
    if (!item.enchants || item.enchants.length === 0) {
      wrap.innerHTML = '<span style="color: var(--text-dark); font-size: 0.85rem;">Chưa có phù phép.</span>';
      return;
    }
    item.enchants.forEach((en, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'display: flex; gap: 8px; align-items: center;';
      row.innerHTML = `
        <select class="mi-select mi-mono" style="flex: 1;">
          ${MI_ENCHANTS.map(id => `<option value="${id}" ${en.id === id ? 'selected' : ''}>${id}</option>`).join('')}
          ${!MI_ENCHANTS.includes(en.id) && en.id ? `<option value="${escHtml(en.id)}" selected>${escHtml(en.id)}</option>` : ''}
        </select>
        <input type="number" min="1" class="mi-input mi-mono" style="width: 75px;" value="${escHtml(en.level ?? 1)}">
        <button type="button" class="mi-chip-btn mi-chip-btn--danger">✕</button>
      `;
      row.querySelector('select').addEventListener('change', e => { en.id = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('input').addEventListener('input', e => { en.level = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('button').addEventListener('click', () => {
        item.enchants.splice(idx, 1);
        renderEnchants();
        refreshPreviewAndYaml();
      });
      wrap.appendChild(row);
    });
  }

  function renderPermEffects() {
    const wrap = document.getElementById('miPermEffectsList');
    if (!wrap) return;
    wrap.innerHTML = '';
    const item = curItem();
    if (!item.permEffects || item.permEffects.length === 0) {
      wrap.innerHTML = '<span style="color: var(--text-dark); font-size: 0.85rem;">Chưa có hiệu ứng vĩnh viễn.</span>';
      return;
    }
    item.permEffects.forEach((ef, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'display: flex; gap: 8px; align-items: center;';
      row.innerHTML = `
        <select class="mi-select mi-mono" style="flex: 1;">
          ${MI_POTION_EFFECTS.map(id => `<option value="${id}" ${ef.id === id ? 'selected' : ''}>${id}</option>`).join('')}
          ${!MI_POTION_EFFECTS.includes(ef.id) && ef.id ? `<option value="${escHtml(ef.id)}" selected>${escHtml(ef.id)}</option>` : ''}
        </select>
        <input type="number" min="1" class="mi-input mi-mono" style="width: 75px;" value="${escHtml(ef.level ?? 1)}">
        <button type="button" class="mi-chip-btn mi-chip-btn--danger">✕</button>
      `;
      row.querySelector('select').addEventListener('change', e => { ef.id = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('input').addEventListener('input', e => { ef.level = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('button').addEventListener('click', () => {
        item.permEffects.splice(idx, 1);
        renderPermEffects();
        refreshPreviewAndYaml();
      });
      wrap.appendChild(row);
    });
  }

  // =========================================================================
  // CRAFTING BUILDER UI
  // =========================================================================
  function renderCraftingUI() {
    const item = curItem();
    if (!item.crafting) item.crafting = createEmptyCrafting();
    const cr = item.crafting;

    document.getElementById('miCraftType').value = cr.mode || 'none';
    document.getElementById('miCraftEmptyMsg').style.display = cr.mode === 'none' ? 'block' : 'none';
    document.getElementById('miCraftShapedBox').style.display = cr.mode === 'shaped' ? 'block' : 'none';
    document.getElementById('miCraftShapelessBox').style.display = cr.mode === 'shapeless' ? 'block' : 'none';
    document.getElementById('miCraftFurnaceBox').style.display = ['furnace', 'blast', 'smoker'].includes(cr.mode) ? 'block' : 'none';
    document.getElementById('miCraftSmithingBox').style.display = cr.mode === 'smithing' ? 'block' : 'none';

    if (cr.mode === 'shaped') {
      renderCraft3x3Grid();
      loadCraftSlotForm();
      document.getElementById('miCraftOutputAmount').value = cr.outputAmount || 1;
    } else if (cr.mode === 'shapeless') {
      renderShapelessList();
    } else if (['furnace', 'blast', 'smoker'].includes(cr.mode)) {
      document.getElementById('miFurnaceInput').value = cr.furnace?.input || 'v IRON_INGOT 1';
      document.getElementById('miFurnaceTicks').value = cr.furnace?.ticks ?? 200;
      document.getElementById('miFurnaceExp').value = cr.furnace?.exp ?? 1.0;
    } else if (cr.mode === 'smithing') {
      document.getElementById('miSmithTemplate').value = cr.smithing?.template || '';
      document.getElementById('miSmithInput1').value = cr.smithing?.input1 || '';
      document.getElementById('miSmithInput2').value = cr.smithing?.input2 || '';
      document.getElementById('miSmithKeepEnchants').checked = Boolean(cr.smithing?.keepEnchants);
      document.getElementById('miSmithKeepUpgrades').checked = Boolean(cr.smithing?.keepUpgrades);
      document.getElementById('miSmithDropGems').checked = Boolean(cr.smithing?.dropGems);
    }
  }

  function renderCraft3x3Grid() {
    const grid = document.getElementById('miCraftGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const cr = curItem().crafting;

    for (let i = 0; i < 9; i++) {
      const slot = cr.shaped[i] || { source: 'AIR', amount: 1 };
      const cell = document.createElement('div');
      cell.className = 'mi-craft-cell' + (state.craftSelectedSlots.includes(i) ? ' selected' : '');

      let labelHtml = '';
      if (slot.source === 'vanilla') {
        labelHtml = `<div class="mi-craft-cell__label">${escHtml((slot.mat || 'ITEM').slice(0, 11))}</div>`;
      } else if (slot.source === 'mmoitem') {
        labelHtml = `<div class="mi-craft-cell__label is-mmo">${escHtml((slot.mmoId || slot.mmoType || 'MMO').slice(0, 11))}</div>`;
      }

      const amtHtml = (slot.source !== 'AIR' && Number(slot.amount) > 1)
        ? `<span class="mi-craft-cell__amt">${Number(slot.amount)}</span>`
        : '';

      cell.innerHTML = `<span class="mi-craft-cell__idx">#${i + 1}</span>${labelHtml}${amtHtml}`;

      cell.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey) {
          if (state.craftSelectedSlots.includes(i)) {
            if (state.craftSelectedSlots.length > 1) {
              state.craftSelectedSlots = state.craftSelectedSlots.filter(x => x !== i);
            }
          } else {
            state.craftSelectedSlots.push(i);
          }
        } else {
          state.craftSelectedSlots = [i];
        }
        state.craftSelectedSlots.sort((a, b) => a - b);
        renderCraft3x3Grid();
        loadCraftSlotForm();
      });

      grid.appendChild(cell);
    }
  }

  function loadCraftSlotForm() {
    const cr = curItem().crafting;
    const primaryIdx = state.craftSelectedSlots[0] ?? 0;
    const slot = cr.shaped[primaryIdx] || { source: 'AIR', mat: 'DIAMOND', mmoType: 'MATERIAL', mmoId: '', amount: 1 };

    document.getElementById('miCraftSelectedLabel').textContent = state.craftSelectedSlots.map(i => `#${i + 1}`).join(', ');
    document.getElementById('miCraftIngSource').value = slot.source || 'AIR';
    document.getElementById('miCraftIngFields').style.display = slot.source === 'AIR' ? 'none' : 'block';
    document.getElementById('miCraftVanillaWrap').style.display = slot.source === 'vanilla' ? 'block' : 'none';
    document.getElementById('miCraftMmoWrap').style.display = slot.source === 'mmoitem' ? 'grid' : 'none';

    document.getElementById('miCraftVanillaMat').value = slot.mat || 'DIAMOND';
    document.getElementById('miCraftMmoType').value = slot.mmoType || 'MATERIAL';
    document.getElementById('miCraftMmoId').value = slot.mmoId || '';
    document.getElementById('miCraftIngAmount').value = slot.amount || 1;
  }

  function applyCraftSlotChanges() {
    const cr = curItem().crafting;
    const src = document.getElementById('miCraftIngSource').value;
    const mat = document.getElementById('miCraftVanillaMat').value.trim().toUpperCase();
    const mmoType = document.getElementById('miCraftMmoType').value.trim().toUpperCase();
    const mmoId = document.getElementById('miCraftMmoId').value.trim().toUpperCase();
    const amt = Math.max(1, parseInt(document.getElementById('miCraftIngAmount').value, 10) || 1);

    document.getElementById('miCraftIngFields').style.display = src === 'AIR' ? 'none' : 'block';
    document.getElementById('miCraftVanillaWrap').style.display = src === 'vanilla' ? 'block' : 'none';
    document.getElementById('miCraftMmoWrap').style.display = src === 'mmoitem' ? 'grid' : 'none';

    state.craftSelectedSlots.forEach(idx => {
      cr.shaped[idx] = { source: src, mat, mmoType, mmoId, amount: amt };
    });
    renderCraft3x3Grid();
    refreshPreviewAndYaml();
  }

  function renderShapelessList() {
    const wrap = document.getElementById('miShapelessList');
    if (!wrap) return;
    wrap.innerHTML = '';
    const cr = curItem().crafting;
    if (!cr.shapeless) cr.shapeless = [];
    cr.shapeless.forEach((ing, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'display: flex; gap: 8px; align-items: center;';
      row.innerHTML = `
        <input type="text" class="mi-input mi-mono" placeholder="VD: v DIAMOND 2 hoặc m MATERIAL RUBY 1" value="${escHtml(ing.spec || '')}">
        <button type="button" class="mi-chip-btn mi-chip-btn--danger">✕</button>
      `;
      row.querySelector('input').addEventListener('input', e => { ing.spec = e.target.value; refreshPreviewAndYaml(); });
      row.querySelector('button').addEventListener('click', () => {
        cr.shapeless.splice(idx, 1);
        renderShapelessList();
        refreshPreviewAndYaml();
      });
      wrap.appendChild(row);
    });
  }

  function ensureSelectHasOption(selectEl, val) {
    if (!selectEl || !val) return;
    const exists = Array.from(selectEl.options).some(o => o.value === val);
    if (!exists) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = `${val} (Custom)`;
      selectEl.appendChild(opt);
    }
  }

  function loadCurrentItemToUI() {
    const item = curItem();
    renderItemTabs();

    document.getElementById('miColorFormat').value = state.colorFormat;
    document.getElementById('miShowRpGlyphs').checked = Boolean(state.showRpGlyphs);
    document.getElementById('miItemId').value = item.id || '';

    const typeSel = document.getElementById('miItemType');
    const typeVal = (item.type || 'SWORD').toUpperCase();
    ensureSelectHasOption(typeSel, typeVal);
    typeSel.value = typeVal;

    const tierSel = document.getElementById('miTier');
    const tierVal = (item.tier || '').toUpperCase();
    if (tierVal) ensureSelectHasOption(tierSel, tierVal);
    tierSel.value = tierVal;

    document.getElementById('miMaterial').value = item.material || 'IRON_SWORD';
    document.getElementById('miDisplayName').value = item.name || '';
    document.getElementById('miLore').value = (item.lore || []).join('\n');
    document.getElementById('miItemSet').value = item.itemSet || '';
    document.getElementById('miRevisionId').value = item.revisionId ?? '';

    document.getElementById('miCustomModelData').value = item.customModelData ?? '';
    document.getElementById('miDyeColor').value = item.dyeColor || '';
    document.getElementById('miTrimMaterial').value = item.trimMaterial || '';
    document.getElementById('miTrimPattern').value = item.trimPattern || '';
    document.getElementById('miSkullTexture').value = item.skullTexture || '';

    document.querySelectorAll('[data-mi-flag]').forEach(chk => {
      const flag = chk.getAttribute('data-mi-flag');
      chk.checked = Boolean(item.flags && item.flags[flag]);
    });

    const upg = item.upgrade || {};
    document.getElementById('miUpgradeEnabled').checked = Boolean(upg.enabled);
    document.getElementById('miUpgradeFields').style.display = upg.enabled ? 'block' : 'none';
    document.getElementById('miUpgTemplate').value = upg.template || '';
    document.getElementById('miUpgMax').value = upg.max ?? '';
    document.getElementById('miUpgMin').value = upg.min ?? '';
    document.getElementById('miUpgSuccess').value = upg.success ?? '';
    document.getElementById('miUpgRef').value = upg.ref || '';
    document.getElementById('miUpgWorkbench').checked = Boolean(upg.workbench);
    document.getElementById('miUpgDestroy').checked = Boolean(upg.destroy);

    renderStatCatalog();
    renderActiveStats();
    renderElements();
    renderAbilities();
    renderGems();
    renderEnchants();
    renderPermEffects();
    renderCraftingUI();
    refreshPreviewAndYaml();
  }

  // =========================================================================
  // TRÌNH IMPORT NGƯỢC YAML MMOITEMS
  // =========================================================================
  function stripInlineYamlComment(str) {
    let inSingle = false;
    let inDouble = false;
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

  function unquoteYamlVal(val) {
    const s = stripInlineYamlComment(val);
    if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
      const q = s[0];
      const body = s.slice(1, -1);
      return q === "'" ? body.replace(/''/g, "'") : body.replace(/\\"/g, '"');
    }
    return s;
  }

  function parseSimpleYamlTree(yamlText) {
    const rawLines = yamlText.replace(/\r\n/g, '\n').split('\n');
    const cleanLines = [];

    for (const raw of rawLines) {
      if (!raw.trim() || raw.trim().startsWith('#')) continue;
      const indent = raw.match(/^\s*/)[0].length;
      cleanLines.push({ indent, text: raw.trim() });
    }

    let idx = 0;
    function parseBlock(minIndent) {
      if (idx >= cleanLines.length || cleanLines[idx].indent < minIndent) return null;

      if (cleanLines[idx].text.startsWith('- ') || cleanLines[idx].text === '-') {
        const arr = [];
        const baseIndent = cleanLines[idx].indent;
        while (idx < cleanLines.length && cleanLines[idx].indent === baseIndent && (cleanLines[idx].text.startsWith('- ') || cleanLines[idx].text === '-')) {
          const itemStr = cleanLines[idx].text.slice(1).trim();
          idx++;
          arr.push(unquoteYamlVal(itemStr));
        }
        return arr;
      }

      const obj = {};
      const baseIndent = cleanLines[idx].indent;
      while (idx < cleanLines.length && cleanLines[idx].indent === baseIndent) {
        const line = cleanLines[idx].text;
        const colonIdx = line.indexOf(':');
        if (colonIdx === -1) { idx++; continue; }
        const rawKey = unquoteYamlVal(line.slice(0, colonIdx));
        const rest = line.slice(colonIdx + 1).trim();
        idx++;

        if (rest === '' || rest.startsWith('#')) {
          if (idx < cleanLines.length && cleanLines[idx].indent > baseIndent) {
            obj[rawKey] = parseBlock(cleanLines[idx].indent);
          } else {
            obj[rawKey] = {};
          }
        } else if (rest.startsWith('[') && rest.endsWith(']')) {
          obj[rawKey] = rest.slice(1, -1).split(',').map(x => unquoteYamlVal(x)).filter(Boolean);
        } else {
          const val = unquoteYamlVal(rest);
          if (val === 'true') obj[rawKey] = true;
          else if (val === 'false') obj[rawKey] = false;
          else if (val !== '' && !isNaN(Number(val))) obj[rawKey] = Number(val);
          else obj[rawKey] = val;
        }
      }
      return obj;
    }

    return parseBlock(0);
  }

  function parseCraftToken(tok) {
    const t = (tok || 'AIR').trim();
    if (!t || t.toUpperCase() === 'AIR') {
      return { source: 'AIR', mat: 'DIAMOND', mmoType: 'MATERIAL', mmoId: '', amount: 1 };
    }
    const parts = t.split(/\s+/);
    if (parts[0].toLowerCase() === 'm' && parts.length >= 3) {
      return { source: 'mmoitem', mat: 'DIAMOND', mmoType: parts[1].toUpperCase(), mmoId: parts[2].toUpperCase(), amount: Number(parts[3]) || 1 };
    }
    if (parts[0].toLowerCase() === 'v' && parts.length >= 2) {
      return { source: 'vanilla', mat: parts[1].toUpperCase(), mmoType: 'MATERIAL', mmoId: '', amount: Number(parts[2]) || 1 };
    }
    if (parts[0].includes('.')) {
      const [mt, mid] = parts[0].split('.');
      return { source: 'mmoitem', mat: 'DIAMOND', mmoType: mt.toUpperCase(), mmoId: mid.toUpperCase(), amount: Number(parts[1]) || 1 };
    }
    return { source: 'vanilla', mat: parts[0].toUpperCase(), mmoType: 'MATERIAL', mmoId: '', amount: Number(parts[1]) || 1 };
  }

  function convertYamlObjectToItems(tree, fallbackType = 'SWORD') {
    if (!tree || typeof tree !== 'object') return [];
    const results = [];

    for (const [itemId, node] of Object.entries(tree)) {
      if (!node || typeof node !== 'object') continue;
      const base = (node.base && typeof node.base === 'object') ? node.base : node;
      const item = createDefaultItem();
      item.id = String(itemId).toUpperCase();
      item.type = fallbackType;
      item.stats = {};
      item.elements = {};
      item.abilities = [];
      item.gems = [];
      item.enchants = [];
      item.permEffects = [];
      item.flags = {};

      const reserved = new Set([
        'material', 'name', 'lore', 'tier', 'set', 'revision-id', 'custom-model-data',
        'dye-color', 'trim-material', 'trim-pattern', 'skull-texture',
        'element', 'ability', 'gem-sockets', 'enchants', 'perm-effects', 'upgrade', 'crafting',
        ...BOOLEAN_FLAGS
      ]);

      item.material = String(base.material || 'IRON_SWORD').toUpperCase();
      item.name = base.name !== undefined ? String(base.name) : '';
      item.lore = Array.isArray(base.lore) ? base.lore.map(String) : [];
      item.tier = base.tier ? String(base.tier).toUpperCase() : '';
      item.itemSet = base.set ? String(base.set).toUpperCase() : '';
      item.revisionId = base['revision-id'] ?? '';
      item.customModelData = base['custom-model-data'] ?? '';
      item.dyeColor = base['dye-color'] ? String(base['dye-color']) : '';
      item.trimMaterial = base['trim-material'] ? String(base['trim-material']) : '';
      item.trimPattern = base['trim-pattern'] ? String(base['trim-pattern']) : '';

      if (base['skull-texture']) {
        item.skullTexture = typeof base['skull-texture'] === 'object'
          ? String(base['skull-texture'].value || '')
          : String(base['skull-texture']);
      }

      BOOLEAN_FLAGS.forEach(f => {
        if (base[f] === true) item.flags[f] = true;
      });

      if (base.element && typeof base.element === 'object') {
        for (const [ek, ev] of Object.entries(base.element)) {
          if (ev && typeof ev === 'object') {
            item.elements[ek.toLowerCase()] = {
              damage: ev.damage ?? 0,
              defense: ev.defense ?? 0,
              weakness: ev.weakness ?? 0
            };
          }
        }
      }

      if (Array.isArray(base['gem-sockets'])) {
        item.gems = base['gem-sockets'].map(String);
      }

      if (base.enchants && typeof base.enchants === 'object') {
        for (const [eid, elv] of Object.entries(base.enchants)) {
          item.enchants.push({ id: eid.toLowerCase(), level: Number(elv) || 1 });
        }
      }

      if (base['perm-effects'] && typeof base['perm-effects'] === 'object') {
        for (const [pid, plv] of Object.entries(base['perm-effects'])) {
          item.permEffects.push({ id: pid.toUpperCase(), level: Number(plv) || 1 });
        }
      }

      if (base.ability && typeof base.ability === 'object') {
        for (const abObj of Object.values(base.ability)) {
          if (!abObj || typeof abObj !== 'object') continue;
          const extras = [];
          for (const [ak, av] of Object.entries(abObj)) {
            if (!['type', 'mode', 'cooldown', 'mana', 'stamina', 'damage'].includes(ak)) {
              extras.push(`${ak}=${av}`);
            }
          }
          item.abilities.push({
            type: String(abObj.type || ''),
            mode: String(abObj.mode || 'RIGHT_CLICK').toUpperCase(),
            cooldown: abObj.cooldown ?? '',
            mana: abObj.mana ?? '',
            stamina: abObj.stamina ?? '',
            damage: abObj.damage ?? '',
            extra: extras.join(';')
          });
        }
      }

      if (base.upgrade && typeof base.upgrade === 'object') {
        item.upgrade = {
          enabled: true,
          template: String(base.upgrade.template || ''),
          max: base.upgrade.max ?? 10,
          min: base.upgrade.min ?? 0,
          success: base.upgrade.success ?? 100,
          ref: String(base.upgrade.reference || ''),
          workbench: Boolean(base.upgrade.workbench),
          destroy: Boolean(base.upgrade.destroy)
        };
      }

      if (base.crafting && typeof base.crafting === 'object') {
        const cr = createEmptyCrafting();
        if (base.crafting.shaped) {
          const first = Object.values(base.crafting.shaped)[0];
          if (first && Array.isArray(first.input)) {
            cr.mode = 'shaped';
            cr.outputAmount = Number(first['output-amount']) || 1;
            const cells = [];
            first.input.slice(0, 3).forEach(rowStr => {
              const cols = String(rowStr).split('|');
              for (let c = 0; c < 3; c++) cells.push(parseCraftToken(cols[c] || 'AIR'));
            });
            while (cells.length < 9) cells.push(parseCraftToken('AIR'));
            cr.shaped = cells;
          }
        } else if (base.crafting.shapeless) {
          const first = Object.values(base.crafting.shapeless)[0];
          if (first && Array.isArray(first.input)) {
            cr.mode = 'shapeless';
            cr.outputAmount = Number(first['output-amount']) || 1;
            cr.shapeless = first.input.map(s => ({ spec: String(s) }));
          }
        } else {
          for (const fMode of ['furnace', 'blast', 'smoker']) {
            if (base.crafting[fMode]) {
              const first = Object.values(base.crafting[fMode])[0];
              if (first) {
                cr.mode = fMode;
                cr.furnace = {
                  input: String(first.input || 'v IRON_INGOT 1'),
                  ticks: Number(first.time) || 200,
                  exp: Number(first.experience) || 1.0
                };
              }
            }
          }
          if (base.crafting.smithing) {
            const first = Object.values(base.crafting.smithing)[0];
            if (first) {
              cr.mode = 'smithing';
              const parts = String(first.input || '|').split('|');
              cr.smithing = {
                template: String(first.template || ''),
                input1: (parts[0] || '').trim(),
                input2: (parts[1] || '').trim(),
                dropGems: Boolean(first['drop-gems']),
                keepEnchants: first['keep-enchants'] !== false,
                keepUpgrades: first['keep-upgrades'] !== false
              };
            }
          }
        }
        item.crafting = cr;
      }

      for (const [k, v] of Object.entries(base)) {
        if (reserved.has(k)) continue;
        if (v && typeof v === 'object' && !Array.isArray(v) && ('base' in v)) {
          item.stats[k] = {
            rng: true,
            val: v.base ?? 0,
            base: v.base ?? 0,
            scale: v.scale ?? 0,
            spread: v.spread ?? 0,
            maxSpread: v['max-spread'] ?? 0
          };
        } else if (Array.isArray(v)) {
          item.stats[k] = { rng: false, val: v.join(', ') };
        } else {
          item.stats[k] = { rng: false, val: v, base: typeof v === 'number' ? v : 0 };
        }
      }

      results.push(item);
    }

    return results;
  }

  // =========================================================================
  // KHỞI TẠO SỰ KIỆN
  // =========================================================================
  function initMMOItemsStudio() {
    if (!document.getElementById('page-mmoitems')) return;

    const typesDl = document.getElementById('miTypesList');
    if (typesDl) MI_TYPES.forEach(t => { const o = document.createElement('option'); o.value = t; typesDl.appendChild(o); });

    const matsDl = document.getElementById('miMaterialsList');
    if (matsDl) MI_MATERIALS.forEach(m => { const o = document.createElement('option'); o.value = m; matsDl.appendChild(o); });

    const abDl = document.getElementById('miBuiltinAbilitiesList');
    if (abDl) MI_BUILTIN_ABILITIES.forEach(a => { const o = document.createElement('option'); o.value = a; abDl.appendChild(o); });

    loadWorkspaceFromStorage();

    document.querySelectorAll('.mi-nav-tab').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        const target = tabBtn.getAttribute('data-mi-tab');
        document.querySelectorAll('.mi-nav-tab').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.mi-tab-pane').forEach(p => p.classList.remove('active'));
        tabBtn.classList.add('active');
        document.getElementById(`mi-pane-${target}`)?.classList.add('active');
      });
    });

    document.getElementById('miShowRpGlyphs')?.addEventListener('change', e => {
      state.showRpGlyphs = e.target.checked;
      refreshPreviewAndYaml();
    });

    document.getElementById('miAddItemBtn')?.addEventListener('click', () => {
      const next = createDefaultItem(state.items.length + 1);
      const curT = curItem().type || 'SWORD';
      next.type = curT;
      next.material = SERVER_TYPES[curT]?.mat || 'IRON_SWORD';
      state.items.push(next);
      state.currentIndex = state.items.length - 1;
      loadCurrentItemToUI();
    });

    document.getElementById('miDupItemBtn')?.addEventListener('click', () => {
      const copy = JSON.parse(JSON.stringify(curItem()));
      copy.id = `${copy.id}_COPY`;
      state.items.splice(state.currentIndex + 1, 0, copy);
      state.currentIndex += 1;
      loadCurrentItemToUI();
    });

    document.getElementById('miDelItemBtn')?.addEventListener('click', () => {
      if (state.items.length <= 1) {
        state.items = [createDefaultItem(1)];
        state.currentIndex = 0;
      } else {
        state.items.splice(state.currentIndex, 1);
        state.currentIndex = Math.max(0, state.currentIndex - 1);
      }
      loadCurrentItemToUI();
    });

    document.getElementById('miPresetSelect')?.addEventListener('change', e => {
      const key = e.target.value;
      if (key && PRESETS[key]) {
        state.items[state.currentIndex] = PRESETS[key]();
        loadCurrentItemToUI();
      }
      e.target.value = '';
    });

    document.getElementById('miResetWorkspaceBtn')?.addEventListener('click', () => {
      if (!confirm('Đặt lại toàn bộ danh sách Item MMOItems về mặc định?')) return;
      state.items = [createDefaultItem(1)];
      state.currentIndex = 0;
      loadCurrentItemToUI();
    });

    document.getElementById('miColorFormat')?.addEventListener('change', e => {
      state.colorFormat = e.target.value;
      saveWorkspaceToStorage();
    });

    document.getElementById('miItemId')?.addEventListener('input', e => {
      curItem().id = e.target.value.toUpperCase().replace(/\s+/g, '_');
      renderItemTabs();
      refreshPreviewAndYaml();
    });

    // Tự gợi ý Material chuẩn từ item-types.yml khi đổi Type
    document.getElementById('miItemType')?.addEventListener('change', e => {
      const prevType = curItem().type;
      const newType = e.target.value.toUpperCase().trim();
      const prevDefaultMat = SERVER_TYPES[prevType]?.mat;
      curItem().type = newType;
      if (!curItem().material || curItem().material === prevDefaultMat) {
        if (SERVER_TYPES[newType]?.mat) {
          curItem().material = SERVER_TYPES[newType].mat;
          document.getElementById('miMaterial').value = curItem().material;
        }
      }
      renderItemTabs();
      refreshPreviewAndYaml();
    });

    document.getElementById('miMaterial')?.addEventListener('input', e => {
      curItem().material = e.target.value.toUpperCase().trim();
      refreshPreviewAndYaml();
    });

    document.getElementById('miDisplayName')?.addEventListener('input', e => {
      curItem().name = e.target.value;
      refreshPreviewAndYaml();
    });

    document.getElementById('miLore')?.addEventListener('input', e => {
      curItem().lore = e.target.value ? e.target.value.split('\n') : [];
      refreshPreviewAndYaml();
    });

    document.getElementById('miTier')?.addEventListener('change', e => { curItem().tier = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miItemSet')?.addEventListener('input', e => { curItem().itemSet = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miRevisionId')?.addEventListener('input', e => { curItem().revisionId = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miCustomModelData')?.addEventListener('input', e => { curItem().customModelData = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miDyeColor')?.addEventListener('input', e => { curItem().dyeColor = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miDyePicker')?.addEventListener('input', e => {
      const rgb = hexToRgbObj(e.target.value);
      const val = `${rgb.r} ${rgb.g} ${rgb.b}`;
      document.getElementById('miDyeColor').value = val;
      curItem().dyeColor = val;
      refreshPreviewAndYaml();
    });
    document.getElementById('miTrimMaterial')?.addEventListener('change', e => { curItem().trimMaterial = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miTrimPattern')?.addEventListener('change', e => { curItem().trimPattern = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miSkullTexture')?.addEventListener('input', e => { curItem().skullTexture = e.target.value; refreshPreviewAndYaml(); });

    document.querySelectorAll('[data-mi-flag]').forEach(chk => {
      chk.addEventListener('change', () => {
        const flag = chk.getAttribute('data-mi-flag');
        if (!curItem().flags) curItem().flags = {};
        curItem().flags[flag] = chk.checked;
        refreshPreviewAndYaml();
      });
    });

    const gradPop = document.getElementById('miGradPopover');
    const useCol3 = document.getElementById('miGradUseCol3');
    const col3Input = document.getElementById('miGradCol3');

    document.getElementById('miOpenGradBtn')?.addEventListener('click', () => {
      const isHidden = gradPop.style.display === 'none';
      gradPop.style.display = isHidden ? 'block' : 'none';
      if (isHidden) {
        const rawInput = document.getElementById('miGradRawText');
        if (!rawInput.value) {
          rawInput.value = (curItem().name || '').replace(/&#[0-9a-fA-F]{6}|[&§][0-9a-fk-or]|<[^>]+>/g, '').trim() || 'Thần Kiếm Sushi';
        }
      }
    });

    document.getElementById('miCloseGradBtn')?.addEventListener('click', () => { gradPop.style.display = 'none'; });
    useCol3?.addEventListener('change', () => { col3Input.style.display = useCol3.checked ? 'inline-block' : 'none'; });

    function computeQuickGrad() {
      const raw = document.getElementById('miGradRawText').value;
      const stops = [document.getElementById('miGradCol1').value, document.getElementById('miGradCol2').value];
      if (useCol3.checked) stops.push(col3Input.value);
      const bold = document.getElementById('miGradBold').checked;
      return buildGradientText(raw, stops, bold, state.colorFormat);
    }

    document.getElementById('miApplyGradName')?.addEventListener('click', () => {
      const res = computeQuickGrad();
      if (!res) return;
      curItem().name = res;
      document.getElementById('miDisplayName').value = res;
      refreshPreviewAndYaml();
    });

    document.getElementById('miApplyGradLore')?.addEventListener('click', () => {
      const res = computeQuickGrad();
      if (!res) return;
      if (!curItem().lore) curItem().lore = [];
      curItem().lore.push(res);
      document.getElementById('miLore').value = curItem().lore.join('\n');
      refreshPreviewAndYaml();
    });

    document.getElementById('miStatSearchInput')?.addEventListener('input', e => {
      state.statQuery = e.target.value;
      renderStatCatalog();
    });

    document.querySelectorAll('#miStatCategoryPills .mi-cat-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#miStatCategoryPills .mi-cat-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.statCat = pill.getAttribute('data-cat');
        renderStatCatalog();
      });
    });

    document.getElementById('miClearAllStatsBtn')?.addEventListener('click', () => {
      curItem().stats = {};
      renderStatCatalog();
      renderActiveStats();
      refreshPreviewAndYaml();
    });

    document.getElementById('miAddElementBtn')?.addEventListener('click', () => {
      const ek = document.getElementById('miElementPicker').value;
      if (!curItem().elements) curItem().elements = {};
      if (!curItem().elements[ek]) {
        curItem().elements[ek] = { damage: 15, defense: 0, weakness: 0 };
        renderElements();
        refreshPreviewAndYaml();
      }
    });

    document.getElementById('miAddAbilityBtn')?.addEventListener('click', () => {
      if (!curItem().abilities) curItem().abilities = [];
      curItem().abilities.push({ type: 'FIREBOLT', mode: 'RIGHT_CLICK', cooldown: 8, mana: 20, stamina: '', damage: 30, extra: '' });
      renderAbilities();
      refreshPreviewAndYaml();
    });

    document.querySelectorAll('[data-add-gem]').forEach(btn => {
      btn.addEventListener('click', () => {
        curItem().gems.push(btn.getAttribute('data-add-gem'));
        renderGems();
        refreshPreviewAndYaml();
      });
    });

    document.getElementById('miAddCustomGemBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('miCustomGemInput');
      const val = inp.value.trim();
      if (!val) return;
      curItem().gems.push(val);
      inp.value = '';
      renderGems();
      refreshPreviewAndYaml();
    });

    document.getElementById('miAddEnchantBtn')?.addEventListener('click', () => {
      curItem().enchants.push({ id: 'sharpness', level: 5 });
      renderEnchants();
      refreshPreviewAndYaml();
    });

    document.getElementById('miAddPermEffectBtn')?.addEventListener('click', () => {
      curItem().permEffects.push({ id: 'SPEED', level: 1 });
      renderPermEffects();
      refreshPreviewAndYaml();
    });

    document.getElementById('miUpgradeEnabled')?.addEventListener('change', e => {
      curItem().upgrade.enabled = e.target.checked;
      document.getElementById('miUpgradeFields').style.display = e.target.checked ? 'block' : 'none';
      refreshPreviewAndYaml();
    });
    document.getElementById('miUpgTemplate')?.addEventListener('input', e => { curItem().upgrade.template = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miUpgMax')?.addEventListener('input', e => { curItem().upgrade.max = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miUpgMin')?.addEventListener('input', e => { curItem().upgrade.min = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miUpgSuccess')?.addEventListener('input', e => { curItem().upgrade.success = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miUpgRef')?.addEventListener('input', e => { curItem().upgrade.ref = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miUpgWorkbench')?.addEventListener('change', e => { curItem().upgrade.workbench = e.target.checked; refreshPreviewAndYaml(); });
    document.getElementById('miUpgDestroy')?.addEventListener('change', e => { curItem().upgrade.destroy = e.target.checked; refreshPreviewAndYaml(); });

    document.getElementById('miCraftType')?.addEventListener('change', e => {
      curItem().crafting.mode = e.target.value;
      renderCraftingUI();
      refreshPreviewAndYaml();
    });
    document.getElementById('miCraftIngSource')?.addEventListener('change', applyCraftSlotChanges);
    document.getElementById('miCraftVanillaMat')?.addEventListener('input', applyCraftSlotChanges);
    document.getElementById('miCraftMmoType')?.addEventListener('input', applyCraftSlotChanges);
    document.getElementById('miCraftMmoId')?.addEventListener('input', applyCraftSlotChanges);
    document.getElementById('miCraftIngAmount')?.addEventListener('input', applyCraftSlotChanges);
    document.getElementById('miCraftOutputAmount')?.addEventListener('input', e => {
      curItem().crafting.outputAmount = e.target.value;
      refreshPreviewAndYaml();
    });

    document.getElementById('miCraftClearSlotBtn')?.addEventListener('click', () => {
      state.craftSelectedSlots.forEach(idx => {
        curItem().crafting.shaped[idx] = { source: 'AIR', mat: 'DIAMOND', mmoType: 'MATERIAL', mmoId: '', amount: 1 };
      });
      renderCraft3x3Grid();
      loadCraftSlotForm();
      refreshPreviewAndYaml();
    });

    document.getElementById('miCraftClearAllBtn')?.addEventListener('click', () => {
      curItem().crafting.shaped = Array.from({ length: 9 }, () => ({ source: 'AIR', mat: 'DIAMOND', mmoType: 'MATERIAL', mmoId: '', amount: 1 }));
      renderCraft3x3Grid();
      loadCraftSlotForm();
      refreshPreviewAndYaml();
    });

    document.getElementById('miAddShapelessIngBtn')?.addEventListener('click', () => {
      if (curItem().crafting.shapeless.length >= 9) return;
      curItem().crafting.shapeless.push({ spec: 'v DIAMOND 1' });
      renderShapelessList();
      refreshPreviewAndYaml();
    });

    document.getElementById('miFurnaceInput')?.addEventListener('input', e => { curItem().crafting.furnace.input = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miFurnaceTicks')?.addEventListener('input', e => { curItem().crafting.furnace.ticks = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miFurnaceExp')?.addEventListener('input', e => { curItem().crafting.furnace.exp = e.target.value; refreshPreviewAndYaml(); });

    document.getElementById('miSmithTemplate')?.addEventListener('input', e => { curItem().crafting.smithing.template = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miSmithInput1')?.addEventListener('input', e => { curItem().crafting.smithing.input1 = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miSmithInput2')?.addEventListener('input', e => { curItem().crafting.smithing.input2 = e.target.value; refreshPreviewAndYaml(); });
    document.getElementById('miSmithKeepEnchants')?.addEventListener('change', e => { curItem().crafting.smithing.keepEnchants = e.target.checked; refreshPreviewAndYaml(); });
    document.getElementById('miSmithKeepUpgrades')?.addEventListener('change', e => { curItem().crafting.smithing.keepUpgrades = e.target.checked; refreshPreviewAndYaml(); });
    document.getElementById('miSmithDropGems')?.addEventListener('change', e => { curItem().crafting.smithing.dropGems = e.target.checked; refreshPreviewAndYaml(); });

    document.querySelectorAll('.mi-scope-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mi-scope-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.yamlScope = btn.getAttribute('data-yaml-scope');
        refreshPreviewAndYaml();
      });
    });

    const copyBtn = document.getElementById('miCopyYamlBtn');
    copyBtn?.addEventListener('click', () => {
      const yaml = document.getElementById('miYamlOutput').value;
      if (!yaml) return;
      navigator.clipboard.writeText(yaml).then(() => {
        const old = copyBtn.innerHTML;
        copyBtn.innerHTML = '✅ Đã Copy!';
        setTimeout(() => { copyBtn.innerHTML = old; }, 1800);
      });
    });

    document.getElementById('miDownloadYamlBtn')?.addEventListener('click', () => {
      const yaml = state.items.map(generateItemYaml).join('\n\n') + '\n';
      const fileName = `${(curItem().type || 'SWORD').toLowerCase()}.yml`;
      const blob = new Blob([yaml], { type: 'text/yaml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    });

    const importModal = document.getElementById('miImportModal');
    const importErr = document.getElementById('miImportError');
    document.getElementById('miOpenImportBtn')?.addEventListener('click', () => {
      importErr.style.display = 'none';
      importModal.style.display = 'flex';
    });
    document.getElementById('miCloseImportBtn')?.addEventListener('click', () => {
      importModal.style.display = 'none';
    });
    importModal?.addEventListener('click', e => {
      if (e.target === importModal) importModal.style.display = 'none';
    });

    function runImport(mode) {
      const raw = document.getElementById('miImportTextarea').value;
      if (!raw.trim()) {
        importErr.textContent = 'Vui lòng dán nội dung YAML cần import vào ô bên trên.';
        importErr.style.display = 'block';
        return;
      }
      try {
        const tree = parseSimpleYamlTree(raw);
        const imported = convertYamlObjectToItems(tree, curItem().type || 'SWORD');
        if (imported.length === 0) {
          importErr.textContent = 'Không tìm thấy cấu trúc Item MMOItems hợp lệ (VD: ITEM_ID: -> base: -> ...).';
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
        document.getElementById('miImportTextarea').value = '';
        loadCurrentItemToUI();
      } catch (err) {
        importErr.textContent = 'Lỗi phân tích YAML: ' + (err.message || err);
        importErr.style.display = 'block';
      }
    }

    document.getElementById('miImportReplaceBtn')?.addEventListener('click', () => runImport('replace'));
    document.getElementById('miImportAppendBtn')?.addEventListener('click', () => runImport('append'));

    loadCurrentItemToUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMMOItemsStudio);
  } else {
    initMMOItemsStudio();
  }
})();
