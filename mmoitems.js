/* ==========================================================================
   SUSHI GANGS STUDIO — MMOITEMS 6.9 / 6.10+ ITEM CONFIG GENERATOR
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'sushi_mmoitems_workspace_v1';

  // Danh sách MMOItems Types chuẩn
  const MI_TYPES = [
    'SWORD', 'DAGGER', 'SPEAR', 'HAMMER', 'GAUNTLET', 'WHIP', 'STAFF', 'BOW',
    'CROSSBOW', 'MUSKET', 'LUTE', 'CATALYST', 'OFF_CATALYST', 'MAIN_CATALYST',
    'ORNAMENT', 'ARMOR', 'SHIELD', 'TOOL', 'CONSUMABLE', 'GEM_STONE',
    'ACCESSORY', 'MATERIAL', 'MISCELLANEOUS', 'SKIN'
  ];

  // Danh sách Material 1.20.4 thông dụng
  const MI_MATERIALS = [
    'NETHERITE_SWORD', 'DIAMOND_SWORD', 'IRON_SWORD', 'GOLDEN_SWORD', 'STONE_SWORD', 'WOODEN_SWORD',
    'NETHERITE_AXE', 'DIAMOND_AXE', 'IRON_AXE', 'GOLDEN_AXE', 'TRIDENT', 'MACE',
    'BOW', 'CROSSBOW', 'SHIELD', 'BLAZE_ROD', 'BREEZE_ROD', 'STICK', 'BONE', 'FEATHER', 'AMETHYST_SHARD',
    'NETHERITE_HELMET', 'NETHERITE_CHESTPLATE', 'NETHERITE_LEGGINGS', 'NETHERITE_BOOTS',
    'DIAMOND_HELMET', 'DIAMOND_CHESTPLATE', 'DIAMOND_LEGGINGS', 'DIAMOND_BOOTS',
    'IRON_HELMET', 'IRON_CHESTPLATE', 'IRON_LEGGINGS', 'IRON_BOOTS',
    'GOLDEN_HELMET', 'GOLDEN_CHESTPLATE', 'GOLDEN_LEGGINGS', 'GOLDEN_BOOTS',
    'CHAINMAIL_HELMET', 'CHAINMAIL_CHESTPLATE', 'CHAINMAIL_LEGGINGS', 'CHAINMAIL_BOOTS',
    'LEATHER_HELMET', 'LEATHER_CHESTPLATE', 'LEATHER_LEGGINGS', 'LEATHER_BOOTS', 'TURTLE_HELMET', 'ELYTRA',
    'NETHERITE_PICKAXE', 'DIAMOND_PICKAXE', 'IRON_PICKAXE', 'NETHERITE_SHOVEL', 'DIAMOND_HOE', 'SHEARS', 'FISHING_ROD',
    'EMERALD', 'DIAMOND', 'RUBY', 'AMETHYST_CLUSTER', 'NETHER_STAR', 'ECHO_SHARD', 'HEART_OF_THE_SEA',
    'ENDER_PEARL', 'ENDER_EYE', 'GHAST_TEAR', 'MAGMA_CREAM', 'DRAGON_BREATH', 'PRISMARINE_SHARD', 'PRISMARINE_CRYSTALS',
    'QUARTZ', 'NETHERITE_INGOT', 'GOLD_INGOT', 'IRON_INGOT', 'COPPER_INGOT', 'COAL', 'REDSTONE', 'LAPIS_LAZULI',
    'POTION', 'SPLASH_POTION', 'LINGERING_POTION', 'HONEY_BOTTLE', 'GOLDEN_APPLE', 'ENCHANTED_GOLDEN_APPLE',
    'GOLDEN_CARROT', 'COOKED_BEEF', 'BREAD', 'CHORUS_FRUIT', 'SWEET_BERRIES', 'GLOW_BERRIES',
    'PLAYER_HEAD', 'TOTEM_OF_UNDYING', 'BOOK', 'ENCHANTED_BOOK', 'PAPER', 'NAME_TAG', 'CLOCK', 'COMPASS',
    'GOLD_NUGGET', 'IRON_NUGGET', 'FLINT', 'LEATHER', 'PHANTOM_MEMBRANE', 'NAUTILUS_SHELL', 'SHULKER_SHELL', 'NETHERITE_UPGRADE_SMITHING_TEMPLATE'
  ];

  // Kỹ năng có sẵn thông dụng trong MMOItems
  const MI_BUILTIN_ABILITIES = [
    'FIREBOLT', 'ICE_CRYSTAL', 'EARTHQUAKE', 'LIGHTNING_BEAM', 'ARCANE_HAIL', 'FIRE_METEOR',
    'LIFE_ENDER', 'STARFALL', 'HEAL', 'MINOR_HEAL', 'VAMPIRISM', 'BLINK', 'LEAP', 'DASH',
    'SHOCKWAVE', 'SLASH', 'THRUST', 'CIRCULAR_SLASH', 'HEAVY_CHARGE', 'SWIFT_STRIKES',
    'CONFUSE', 'BLIND', 'STUN', 'FREEZE', 'BURN', 'POISON', 'WITHER', 'SLOW',
    'SMITE', 'CURSED_BEAM', 'BLACK_HOLE', 'MAGICAL_SHIELD', 'OVERLOAD', 'CORRUPTED_FANGS'
  ];

  // Phù phép Vanilla 1.20+
  const MI_ENCHANTS = [
    'sharpness', 'smite', 'bane_of_arthropods', 'fire_aspect', 'knockback', 'looting', 'sweeping',
    'protection', 'fire_protection', 'blast_protection', 'projectile_protection', 'thorns', 'feather_falling',
    'respiration', 'aqua_affinity', 'depth_strider', 'frost_walker', 'soul_speed', 'swift_sneak',
    'efficiency', 'silk_touch', 'unbreaking', 'fortune', 'mending',
    'power', 'punch', 'flame', 'infinity', 'multishot', 'quick_charge', 'piercing',
    'impaling', 'loyalty', 'riptide', 'channeling'
  ];

  // Hiệu ứng Potion Vĩnh viễn
  const MI_POTION_EFFECTS = [
    'SPEED', 'SLOW', 'FAST_DIGGING', 'SLOW_DIGGING', 'INCREASE_DAMAGE', 'JUMP',
    'REGENERATION', 'DAMAGE_RESISTANCE', 'FIRE_RESISTANCE', 'WATER_BREATHING',
    'INVISIBILITY', 'NIGHT_VISION', 'HEALTH_BOOST', 'ABSORPTION', 'SATURATION',
    'GLOWING', 'LUCK', 'SLOW_FALLING', 'CONDUIT_POWER', 'DOLPHINS_GRACE'
  ];

  // =========================================================================
  // CƠ SỞ DỮ LIỆU CHỈ SỐ MMOITEMS (118+ STATS)
  // type: 'num' (hỗ trợ RNG base/scale/spread/max-spread), 'bool', 'str', 'list'
  // =========================================================================
  const MI_STATS = [
    // --- CHIẾN ĐẤU (COMBAT) ---
    { id: 'attack-damage', vi: 'Sát thương vật lý', cat: 'combat', type: 'num', unit: '', def: 15, kw: 'damage dmg cong kich sat thuong don danh kiem' },
    { id: 'attack-speed', vi: 'Tốc độ đánh', cat: 'combat', type: 'num', unit: '', def: 1.6, kw: 'toc danh aspd speed chem nhanh' },
    { id: 'critical-strike-chance', vi: 'Tỉ lệ chí mạng', cat: 'combat', type: 'num', unit: '%', def: 15, kw: 'crit chance chi mang bao kich ti le' },
    { id: 'critical-strike-power', vi: 'Sát thương chí mạng', cat: 'combat', type: 'num', unit: '%', def: 50, kw: 'crit power crit dmg sat thuong chi mang bao kich' },
    { id: 'skill-critical-strike-chance', vi: 'Tỉ lệ chí mạng kỹ năng', cat: 'combat', type: 'num', unit: '%', def: 10, kw: 'skill crit phep chi mang ky nang' },
    { id: 'skill-critical-strike-power', vi: 'Sát thương chí mạng kỹ năng', cat: 'combat', type: 'num', unit: '%', def: 40, kw: 'skill crit power sat thuong phep chi mang' },
    { id: 'weapon-damage', vi: 'Sát thương vũ khí (+%)', cat: 'combat', type: 'num', unit: '%', def: 12, kw: 'weapon dmg tang sat thuong vu khi' },
    { id: 'skill-damage', vi: 'Sát thương kỹ năng (+%)', cat: 'combat', type: 'num', unit: '%', def: 15, kw: 'skill dmg spell phep ky nang chieu thuc' },
    { id: 'physical-damage', vi: 'Sát thương vật lý (+%)', cat: 'combat', type: 'num', unit: '%', def: 10, kw: 'physical dmg vat ly phan tram' },
    { id: 'magic-damage', vi: 'Sát thương phép thuật (+%)', cat: 'combat', type: 'num', unit: '%', def: 15, kw: 'magic dmg phep thuat ma thuat' },
    { id: 'projectile-damage', vi: 'Sát thương đạn / cung tên (+%)', cat: 'combat', type: 'num', unit: '%', def: 15, kw: 'arrow bow cung no ban xa dan' },
    { id: 'pve-damage', vi: 'Sát thương lên Quái (PvE)', cat: 'combat', type: 'num', unit: '%', def: 20, kw: 'pve mob boss quai vat san boss' },
    { id: 'pvp-damage', vi: 'Sát thương lên Người (PvP)', cat: 'combat', type: 'num', unit: '%', def: 10, kw: 'pvp player nguoi choi pk' },
    { id: 'undead-damage', vi: 'Sát thương lên Xác sống (Undead)', cat: 'combat', type: 'num', unit: '%', def: 25, kw: 'zombie skeleton undead thay ma xuong' },
    { id: 'lifesteal', vi: 'Hút máu đòn đánh', cat: 'combat', type: 'num', unit: '%', def: 5, kw: 'hut mau life steal hoi mau khi danh' },
    { id: 'spell-vampirism', vi: 'Hút máu kỹ năng (Phép)', cat: 'combat', type: 'num', unit: '%', def: 8, kw: 'hut mau phep vampirism ky nang spell' },
    { id: 'armor-penetration', vi: 'Xuyên giáp (Custom/MythicLib)', cat: 'combat', type: 'num', unit: '', def: 10, kw: 'xuyen giap pha giap lethality penetration' },
    { id: 'cooldown-reduction', vi: 'Giảm hồi chiêu', cat: 'combat', type: 'num', unit: '%', def: 10, kw: 'cdr hoi chieu giam thoi gian cho' },
    { id: 'range', vi: 'Tầm đánh xa (Range)', cat: 'combat', type: 'num', unit: '', def: 4.5, kw: 'tam xa khoang cach danh reach' },
    { id: 'arrow-velocity', vi: 'Tốc độ bay của mũi tên', cat: 'combat', type: 'num', unit: '', def: 1.5, kw: 'toc do ten bay cung no bow' },
    { id: 'knockback', vi: 'Lực đẩy lùi mục tiêu', cat: 'combat', type: 'num', unit: '', def: 0.5, kw: 'day lui hat vang knockback' },
    { id: 'recoil', vi: 'Độ giật súng (Musket Recoil)', cat: 'combat', type: 'num', unit: '', def: 0.2, kw: 'do giat sung musket' },
    { id: 'note-weight', vi: 'Trọng lượng nốt nhạc (Lute)', cat: 'combat', type: 'num', unit: '', def: 1, kw: 'dan lute am nhac' },
    { id: 'blunt-power', vi: 'Sát thương đánh lan (Blunt Power)', cat: 'combat', type: 'num', unit: '', def: 5, kw: 'danh lan aoe bua hammer' },
    { id: 'blunt-rating', vi: 'Tỉ lệ đánh lan (Blunt Rating)', cat: 'combat', type: 'num', unit: '%', def: 25, kw: 'ti le danh lan bua aoe' },
    { id: 'handworn', vi: 'Vật phẩm đeo tay phụ', cat: 'combat', type: 'bool', unit: '', def: true, kw: 'offhand tay trai tay phu' },
    { id: 'two-handed', vi: 'Vũ khí cầm 2 tay', cat: 'combat', type: 'bool', unit: '', def: true, kw: 'hai tay nang cham' },

    // --- PHÒNG THỦ & SINH TỒN (DEFENSE) ---
    { id: 'armor', vi: 'Giáp cơ bản (Armor)', cat: 'defense', type: 'num', unit: '', def: 8, kw: 'giap vanilla defense ao giap' },
    { id: 'armor-toughness', vi: 'Độ cứng giáp (Toughness)', cat: 'defense', type: 'num', unit: '', def: 3, kw: 'do cung ben giap toughness' },
    { id: 'defense', vi: 'Điểm Phòng Thủ RPG (Defense)', cat: 'defense', type: 'num', unit: '', def: 25, kw: 'phong thu chi so giap rpg' },
    { id: 'max-health', vi: 'Máu tối đa (Max Health)', cat: 'defense', type: 'num', unit: ' HP', def: 20, kw: 'mau hp sinh luc tim' },
    { id: 'health-regeneration', vi: 'Hồi máu mỗi giây', cat: 'defense', type: 'num', unit: '', def: 2, kw: 'hoi mau regen phuc hoi hp' },
    { id: 'max-health-regeneration', vi: 'Hồi máu theo % Máu tối đa', cat: 'defense', type: 'num', unit: '%', def: 1.5, kw: 'hoi phan tram mau regen' },
    { id: 'max-absorption', vi: 'Lá chắn máu ảo tối đa (Absorption)', cat: 'defense', type: 'num', unit: '', def: 10, kw: 'mau vang giap ao la chan' },
    { id: 'damage-reduction', vi: 'Giảm sát thương tổng', cat: 'defense', type: 'num', unit: '%', def: 10, kw: 'giam sat thuong mien thuong tank' },
    { id: 'physical-damage-reduction', vi: 'Kháng sát thương vật lý', cat: 'defense', type: 'num', unit: '%', def: 12, kw: 'khang vat ly giam don danh' },
    { id: 'magic-damage-reduction', vi: 'Kháng phép thuật', cat: 'defense', type: 'num', unit: '%', def: 15, kw: 'khang phep magic resist mr' },
    { id: 'projectile-damage-reduction', vi: 'Kháng đạn / cung tên', cat: 'defense', type: 'num', unit: '%', def: 15, kw: 'khang ten chong dan cung' },
    { id: 'pve-damage-reduction', vi: 'Giảm sát thương từ Quái (PvE)', cat: 'defense', type: 'num', unit: '%', def: 15, kw: 'khang quai boss pve tank' },
    { id: 'pvp-damage-reduction', vi: 'Giảm sát thương từ Người (PvP)', cat: 'defense', type: 'num', unit: '%', def: 10, kw: 'khang nguoi pvp pk' },
    { id: 'fire-damage-reduction', vi: 'Kháng sát thương Lửa', cat: 'defense', type: 'num', unit: '%', def: 20, kw: 'khang lua chay lava' },
    { id: 'fall-damage-reduction', vi: 'Giảm sát thương Rơi ngã', cat: 'defense', type: 'num', unit: '%', def: 30, kw: 'roi nga giay nhe' },
    { id: 'block-rating', vi: 'Tỉ lệ Đỡ đòn (Block Rating)', cat: 'defense', type: 'num', unit: '%', def: 15, kw: 'do don khien chan' },
    { id: 'block-power', vi: 'Hiệu quả Đỡ đòn (Block Power)', cat: 'defense', type: 'num', unit: '%', def: 35, kw: 'suc manh do don giam sat thuong khien' },
    { id: 'block-cooldown-reduction', vi: 'Giảm hồi Đỡ đòn', cat: 'defense', type: 'num', unit: '%', def: 10, kw: 'hoi khien block cdr' },
    { id: 'dodge-rating', vi: 'Tỉ lệ Né tránh (Dodge)', cat: 'defense', type: 'num', unit: '%', def: 10, kw: 'ne don ne tranh nhanh nhen' },
    { id: 'dodge-cooldown-reduction', vi: 'Giảm hồi Né tránh', cat: 'defense', type: 'num', unit: '%', def: 10, kw: 'hoi ne tranh dodge cdr' },
    { id: 'parry-rating', vi: 'Tỉ lệ Phản đòn / Gạt kiếm (Parry)', cat: 'defense', type: 'num', unit: '%', def: 10, kw: 'gat kiem phan don parry' },
    { id: 'parry-cooldown-reduction', vi: 'Giảm hồi Gạt kiếm', cat: 'defense', type: 'num', unit: '%', def: 10, kw: 'hoi gat kiem parry cdr' },
    { id: 'knockback-resistance', vi: 'Kháng đẩy lùi', cat: 'defense', type: 'num', unit: '', def: 0.3, kw: 'chong day lui vung vang' },
    { id: 'movement-speed', vi: 'Tốc độ di chuyển', cat: 'defense', type: 'num', unit: '', def: 0.03, kw: 'toc chay nhanh giay move speed' },
    { id: 'speed-malus-reduction', vi: 'Giảm phạt tốc chạy vũ khí nặng', cat: 'defense', type: 'num', unit: '%', def: 50, kw: 'giam cham hai tay' },

    // --- MMOCORE, TÀI NGUYÊN & YÊU CẦU (RPG) ---
    { id: 'required-level', vi: 'Yêu cầu Cấp độ (Level)', cat: 'rpg', type: 'num', unit: '', def: 10, kw: 'cap do level lv yeu cau gioi han' },
    { id: 'required-class', vi: 'Yêu cầu Hệ / Phái (Phân cách dấu phẩy)', cat: 'rpg', type: 'list', unit: '', def: 'Chiến Binh, Kiếm Khách', kw: 'class he phai nghe nghiep mmocore' },
    { id: 'max-mana', vi: 'Năng lượng tối đa (Max Mana)', cat: 'rpg', type: 'num', unit: '', def: 50, kw: 'mana mp nang luong phep' },
    { id: 'mana-regeneration', vi: 'Hồi Mana mỗi giây', cat: 'rpg', type: 'num', unit: '', def: 3, kw: 'hoi mana mp regen' },
    { id: 'max-stamina', vi: 'Thể lực tối đa (Max Stamina)', cat: 'rpg', type: 'num', unit: '', def: 30, kw: 'stamina the luc suc ben' },
    { id: 'stamina-regeneration', vi: 'Hồi Thể lực (Stamina Regen)', cat: 'rpg', type: 'num', unit: '', def: 2, kw: 'hoi the luc stamina' },
    { id: 'max-stellium', vi: 'Stellium tối đa', cat: 'rpg', type: 'num', unit: '', def: 20, kw: 'stellium tai nguyen' },
    { id: 'stellium-regeneration', vi: 'Hồi Stellium', cat: 'rpg', type: 'num', unit: '', def: 1, kw: 'hoi stellium' },
    { id: 'additional-experience', vi: 'Tăng Kinh Nghiệm nhận được', cat: 'rpg', type: 'num', unit: '%', def: 15, kw: 'exp xp kinh nghiem cay cap' },
    { id: 'required-strength', vi: 'Yêu cầu Sức mạnh (MMOCore Strength)', cat: 'rpg', type: 'num', unit: '', def: 10, kw: 'str suc manh diem tiem nang' },
    { id: 'required-dexterity', vi: 'Yêu cầu Nhanh nhẹn (MMOCore Dexterity)', cat: 'rpg', type: 'num', unit: '', def: 10, kw: 'dex nhanh nhen kheo leo' },
    { id: 'required-intelligence', vi: 'Yêu cầu Trí tuệ (MMOCore Intelligence)', cat: 'rpg', type: 'num', unit: '', def: 10, kw: 'int tri tue phep' },
    { id: 'additional-strength', vi: 'Cộng điểm Sức mạnh (Strength)', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'cong str suc manh' },
    { id: 'additional-dexterity', vi: 'Cộng điểm Nhanh nhẹn (Dexterity)', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'cong dex nhanh nhen' },
    { id: 'additional-intelligence', vi: 'Cộng điểm Trí tuệ (Intelligence)', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'cong int tri tue' },
    { id: 'profession-mining', vi: 'Yêu cầu cấp Nghề Đào Mỏ', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'nghe dao mo khai khoang mining' },
    { id: 'profession-smithing', vi: 'Yêu cầu cấp Nghề Rèn', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'nghe ren smithing' },
    { id: 'profession-fishing', vi: 'Yêu cầu cấp Nghề Câu Cá', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'nghe cau ca fishing' },
    { id: 'profession-farming', vi: 'Yêu cầu cấp Nghề Nông Trại', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'nghe nong trai trong trot farming' },
    { id: 'profession-woodcutting', vi: 'Yêu cầu cấp Nghề Đốn Gỗ', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'nghe chat cay don go' },
    { id: 'profession-alchemy', vi: 'Yêu cầu cấp Nghề Giả Kim', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'nghe pha thuoc gia kim' },
    { id: 'profession-enchanting', vi: 'Yêu cầu cấp Nghề Phù Phép', cat: 'rpg', type: 'num', unit: '', def: 5, kw: 'nghe phu phep enchanting' },
    { id: 'soulbinding-chance', vi: 'Tỉ lệ Khóa Linh Hồn (Soulbind)', cat: 'rpg', type: 'num', unit: '%', def: 100, kw: 'khoa linh hon troi buoc soulbound' },
    { id: 'soulbound-break-chance', vi: 'Tỉ lệ Phá Khóa Linh Hồn', cat: 'rpg', type: 'num', unit: '%', def: 50, kw: 'mo khoa go khoa linh hon' },
    { id: 'soulbound-level', vi: 'Cấp độ Khóa Linh Hồn', cat: 'rpg', type: 'num', unit: '', def: 1, kw: 'cap khoa linh hon' },

    // --- ĐỘ BỀN, NGỌC & PHÂN RÃ (DURABILITY & GEM) ---
    { id: 'max-durability', vi: 'Độ bền tối đa (Custom Durability)', cat: 'durability', type: 'num', unit: '', def: 1500, kw: 'do ben hong sua chua durability' },
    { id: 'will-break', vi: 'Vỡ hẳn khi cạn độ bền (Will Break)', cat: 'durability', type: 'bool', unit: '', def: false, kw: 'vo mat do hong do' },
    { id: 'lost-when-broken', vi: 'Biến mất khi bị vỡ', cat: 'durability', type: 'bool', unit: '', def: false, kw: 'bien mat khi vo' },
    { id: 'repair-type', vi: 'Nhóm vật liệu sửa chữa (Repair Type)', cat: 'durability', type: 'str', unit: '', def: 'steel', kw: 'loai sua chua da sua' },
    { id: 'repair-power', vi: 'Điểm độ bền phục hồi (Đá sửa)', cat: 'durability', type: 'num', unit: '', def: 250, kw: 'sua do ben phuc hoi diem' },
    { id: 'repair-percent', vi: 'Phần trăm độ bền phục hồi (%)', cat: 'durability', type: 'num', unit: '%', def: 25, kw: 'sua phan tram do ben' },
    { id: 'gem-color', vi: 'Màu định danh của Ngọc (Gem Color)', cat: 'durability', type: 'str', unit: '', def: 'Red', kw: 'mau vien ngoc kham socket' },
    { id: 'success-rate', vi: 'Tỉ lệ Khảm Ngọc thành công', cat: 'durability', type: 'num', unit: '%', def: 80, kw: 'ti le ep ngoc thanh cong' },
    { id: 'item-type-restriction', vi: 'Giới hạn Loại đồ được khảm Ngọc', cat: 'durability', type: 'str', unit: '', def: 'WEAPON', kw: 'gioi han vu khi giap ngoc' },
    { id: 'gem-upgrade-scaling', vi: 'Tăng chỉ số Ngọc theo Cường hóa', cat: 'durability', type: 'str', unit: '', def: 'SUBSEQUENT', kw: 'ngoc tang theo cap cuong hoa NEVER HISTORIC SUBSEQUENT' },
    { id: 'can-identify', vi: 'Có thể Giám định (Unidentified)', cat: 'durability', type: 'bool', unit: '', def: true, kw: 'giam dinh do an' },
    { id: 'can-deconstruct', vi: 'Có thể Phân rã (Deconstruct)', cat: 'durability', type: 'bool', unit: '', def: true, kw: 'phan ra tach do' },
    { id: 'can-deskin', vi: 'Có thể Tháo Skin trang bị', cat: 'durability', type: 'bool', unit: '', def: true, kw: 'thao skin ngoai trang' },

    // --- TIÊU HAO / BÌNH THUỐC (CONSUMABLE) ---
    { id: 'restore-health', vi: 'Hồi Máu tức thì khi dùng', cat: 'consumable', type: 'num', unit: ' HP', def: 20, kw: 'binh mau an uong hoi hp thuoc' },
    { id: 'restore-mana', vi: 'Hồi Mana tức thì khi dùng', cat: 'consumable', type: 'num', unit: '', def: 30, kw: 'binh mana hoi mp thuoc' },
    { id: 'restore-stamina', vi: 'Hồi Thể lực khi dùng', cat: 'consumable', type: 'num', unit: '', def: 25, kw: 'hoi stamina the luc an' },
    { id: 'restore-food', vi: 'Hồi Thanh Thức Ăn (Food)', cat: 'consumable', type: 'num', unit: '', def: 6, kw: 'do an doi thuc an' },
    { id: 'restore-saturation', vi: 'Hồi Độ No ẩn (Saturation)', cat: 'consumable', type: 'num', unit: '', def: 8, kw: 'do no saturation' },
    { id: 'item-cooldown', vi: 'Thời gian hồi vật phẩm (Giây)', cat: 'consumable', type: 'num', unit: 's', def: 10, kw: 'cooldown hoi chieu binh thuoc vat pham' },
    { id: 'consume-seconds', vi: 'Thời gian nhai / uống (Giây)', cat: 'consumable', type: 'num', unit: 's', def: 1.2, kw: 'thoi gian an uong nhai' },
    { id: 'max-consume', vi: 'Số lần sử dụng tối đa', cat: 'consumable', type: 'num', unit: '', def: 3, kw: 'so lan dung luot dung' },
    { id: 'vanilla-eating', vi: 'Dùng hoạt ảnh ăn uống Vanilla', cat: 'consumable', type: 'bool', unit: '', def: true, kw: 'hoat anh nhai uong vanilla' },
    { id: 'inedible', vi: 'Không thể ăn / tiêu thụ', cat: 'consumable', type: 'bool', unit: '', def: true, kw: 'cam an chan an' },
    { id: 'self-consumable', vi: 'Tự tiêu thụ khi chuột phải', cat: 'consumable', type: 'bool', unit: '', def: true, kw: 'click phai dung ngay' },

    // --- CÔNG CỤ & TIỆN ÍCH (UTILITY) ---
    { id: 'pickaxe-power', vi: 'Sức mạnh Cúp đào mỏ (Pickaxe Power)', cat: 'utility', type: 'num', unit: '', def: 10, kw: 'cup dao mo custom mining' },
    { id: 'autosmelt', vi: 'Tự động Nung Quặng khi đào', cat: 'utility', type: 'bool', unit: '', def: true, kw: 'tu nung quang autosmelt' },
    { id: 'bouncing-crack', vi: 'Đào lan nhiều Block (Bouncing Crack)', cat: 'utility', type: 'bool', unit: '', def: true, kw: 'dao lan dap nhieu khoi 3x3' },
    { id: 'displayed-type', vi: 'Chữ Phân loại tùy chỉnh trên Lore', cat: 'utility', type: 'str', unit: '', def: 'Thần Binh Cổ Đại', kw: 'ten loai hien thi lore type' },
    { id: 'stack-size', vi: 'Giới hạn số lượng Xếp chồng (1-64)', cat: 'utility', type: 'num', unit: '', def: 64, kw: 'stack xep chong gop o' },
    { id: 'crafting-permission', vi: 'Permission yêu cầu để Chế tạo', cat: 'utility', type: 'str', unit: '', def: 'sushigangs.craft.vip', kw: 'quyen che tao perm' },
    { id: 'commands', vi: 'Lệnh thực thi khi dùng (Phân cách dấu phẩy)', cat: 'utility', type: 'list', unit: '', def: 'spawn', kw: 'chay lenh console player cmd' },
    { id: 'disable-arrow-shooting', vi: 'Chặn bắn tên thường (Cung phép)', cat: 'utility', type: 'bool', unit: '', def: true, kw: 'chan ban ten cung' },
    { id: 'disable-smithing', vi: 'Chặn nâng cấp ở Bàn Rèn Vanilla', cat: 'utility', type: 'bool', unit: '', def: true, kw: 'chan ban ren smithing' },
    { id: 'disable-right-click-consume', vi: 'Chặn chuột phải tiêu hao', cat: 'utility', type: 'bool', unit: '', def: true, kw: 'chan chuot phai an' }
  ];

  const STAT_MAP = {};
  MI_STATS.forEach(s => { STAT_MAP[s.id] = s; });

  const ELEMENT_META = {
    fire: { label: '🔥 Hỏa (Fire)', color: '#ff5555' },
    ice: { label: '❄️ Băng (Ice)', color: '#55ffff' },
    earth: { label: '🪨 Thổ (Earth)', color: '#aa7744' },
    wind: { label: '🌪️ Phong (Wind)', color: '#aaffcc' },
    thunder: { label: '⚡ Lôi (Thunder)', color: '#ffff55' },
    water: { label: '💧 Thủy (Water)', color: '#5599ff' },
    light: { label: '☀️ Quang (Light)', color: '#fff3a1' },
    darkness: { label: '🌑 Ám (Darkness)', color: '#aa55ff' }
  };

  const BOOLEAN_FLAGS = [
    'unbreakable', 'two-handed', 'handworn', 'hide-enchants', 'hide-armor-trim',
    'hide-potion-effects', 'hide-dye', 'unstackable', 'disable-interaction',
    'disable-crafting', 'disable-smelting', 'disable-enchanting', 'disable-repairing'
  ];

  // =========================================================================
  // MẪU DỰNG SẴN (PRESETS)
  // =========================================================================
  const PRESETS = {
    boss_sword: () => ({
      id: 'HOA_LONG_KIEM',
      type: 'SWORD',
      material: 'NETHERITE_SWORD',
      name: '&#FF4D4D&lH&#FF6A3D&lỏ&#FF882E&la &#FFA51E&lL&#FFC30F&lo&#FFE000&ln&#FFC30F&lg &#FFA51E&lK&#FF882E&li&#FF6A3D&lế&#FF4D4D&lm',
      lore: [
        '&8« &6Thần Binh Hỏa Giới &8»',
        '&7Lưỡi kiếm rèn từ trái tim Hỏa Long ngàn năm,',
        '&7mỗi nhát chém đều thiêu rụi sinh lực kẻ địch.'
      ],
      tier: 'MYTHICAL',
      itemSet: 'DRAGON_SET',
      revisionId: 1,
      customModelData: 1001,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unbreakable': true, 'hide-enchants': true },
      stats: {
        'attack-damage': { rng: true, base: 32, scale: 1.5, spread: 0.1, maxSpread: 0.2 },
        'attack-speed': { rng: false, val: 1.8 },
        'critical-strike-chance': { rng: false, val: 25 },
        'critical-strike-power': { rng: true, base: 65, scale: 2, spread: 0.1, maxSpread: 0.15 },
        'pve-damage': { rng: false, val: 20 },
        'lifesteal': { rng: false, val: 6 },
        'required-level': { rng: false, val: 50 },
        'required-class': { rng: false, val: 'Chiến Binh, Kiếm Khách' }
      },
      elements: {
        fire: { damage: 18, defense: 0, weakness: 0 }
      },
      abilities: [
        { type: 'FIRE_METEOR', mode: 'RIGHT_CLICK', cooldown: 12, mana: 30, stamina: '', damage: 85, extra: '' }
      ],
      gems: ['Red', 'Red', 'Uncolored'],
      enchants: [{ id: 'sharpness', level: 6 }, { id: 'fire_aspect', level: 2 }],
      permEffects: [],
      upgrade: { enabled: true, template: 'weapon-mythic', max: 15, min: 0, success: 65, ref: 'dragon-stone', workbench: true, destroy: false },
      crafting: createEmptyCrafting()
    }),

    tank_armor: () => ({
      id: 'GIAP_HO_VE_CO_DAI',
      type: 'ARMOR',
      material: 'NETHERITE_CHESTPLATE',
      name: '&#38BDF8&lGiáp Hộ Vệ Cổ Đại',
      lore: [
        '&7Chiến giáp khắc cổ ngữ kiên cố như tường thành,',
        '&7bảo hộ chủ nhân trước mọi đòn chí mạng.'
      ],
      tier: 'LEGENDARY',
      itemSet: 'GUARDIAN_SET',
      revisionId: 1,
      customModelData: 2005,
      dyeColor: '',
      trimMaterial: 'diamond',
      trimPattern: 'silence',
      skullTexture: '',
      flags: { 'unbreakable': true, 'hide-armor-trim': false },
      stats: {
        'armor': { rng: false, val: 12 },
        'armor-toughness': { rng: false, val: 5 },
        'defense': { rng: true, base: 45, scale: 2, spread: 0.08, maxSpread: 0.15 },
        'max-health': { rng: true, base: 40, scale: 3, spread: 0.1, maxSpread: 0.2 },
        'damage-reduction': { rng: false, val: 12 },
        'block-rating': { rng: false, val: 15 },
        'knockback-resistance': { rng: false, val: 0.4 },
        'required-level': { rng: false, val: 40 }
      },
      elements: { earth: { damage: 0, defense: 20, weakness: 0 } },
      abilities: [],
      gems: ['Blue', 'Green'],
      enchants: [{ id: 'protection', level: 5 }],
      permEffects: [{ id: 'DAMAGE_RESISTANCE', level: 1 }],
      upgrade: { enabled: true, template: 'armor-default', max: 10, min: 0, success: 75, ref: 'armor-stone', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    }),

    crit_bow: () => ({
      id: 'CUNG_BAO_TUYET',
      type: 'BOW',
      material: 'BOW',
      name: '&#7DD3FC&lCung Bão Tuyết',
      lore: ['&7Mỗi mũi tên bắn ra mang theo hàn khí đóng băng kẻ địch.'],
      tier: 'EPIC',
      itemSet: '',
      revisionId: 1,
      customModelData: 3010,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unbreakable': true },
      stats: {
        'attack-damage': { rng: false, val: 18 },
        'projectile-damage': { rng: true, base: 30, scale: 1.2, spread: 0.1, maxSpread: 0.2 },
        'critical-strike-chance': { rng: false, val: 35 },
        'critical-strike-power': { rng: false, val: 75 },
        'arrow-velocity': { rng: false, val: 2.2 },
        'movement-speed': { rng: false, val: 0.02 },
        'required-level': { rng: false, val: 35 },
        'required-class': { rng: false, val: 'Cung Thủ, Xạ Thủ' }
      },
      elements: { ice: { damage: 22, defense: 0, weakness: 0 } },
      abilities: [{ type: 'ICE_CRYSTAL', mode: 'SHIFT_LEFT_CLICK', cooldown: 8, mana: 20, stamina: '', damage: 45, extra: '' }],
      gems: ['Blue'],
      enchants: [{ id: 'power', level: 5 }, { id: 'infinity', level: 1 }],
      permEffects: [],
      upgrade: { enabled: false, template: '', max: 10, min: 0, success: 100, ref: '', workbench: false, destroy: false },
      crafting: createEmptyCrafting()
    }),

    blood_ring: () => ({
      id: 'NHAN_HUYET_NGUYET',
      type: 'ACCESSORY',
      material: 'GOLD_NUGGET',
      name: '&#F43F5E&lNhẫn Huyết Nguyệt',
      lore: ['&7Trang sức cổ xưa gia tăng khả năng hút sinh lực và hồi Mana.'],
      tier: 'RARE',
      itemSet: 'BLOODMOON_SET',
      revisionId: 1,
      customModelData: 4012,
      dyeColor: '',
      trimMaterial: '',
      trimPattern: '',
      skullTexture: '',
      flags: { 'unstackable': true },
      stats: {
        'critical-strike-chance': { rng: false, val: 10 },
        'lifesteal': { rng: false, val: 8 },
        'spell-vampirism': { rng: false, val: 10 },
        'max-mana': { rng: false, val: 40 },
        'cooldown-reduction': { rng: false, val: 8 },
        'required-level': { rng: false, val: 25 }
      },
      elements: { darkness: { damage: 10, defense: 10, weakness: 0 } },
      abilities: [],
      gems: ['Purple'],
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
      lore: ['&7Kéo thả viên ngọc này vào Vũ Khí có &cLỗ Ngọc Red&7 để khảm.'],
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
        'item-type-restriction': { rng: false, val: 'WEAPON' },
        'attack-damage': { rng: false, val: 8 },
        'critical-strike-power': { rng: false, val: 18 },
        'pve-damage': { rng: false, val: 10 }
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
      material: 'HONEY_BOTTLE',
      name: '&#2DD4BF&lThần Dược Phục Sinh',
      lore: ['&7Phục hồi lượng lớn Sinh lực và Năng lượng ngay tức khắc.'],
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
        'restore-health': { rng: false, val: 50 },
        'restore-mana': { rng: false, val: 60 },
        'restore-stamina': { rng: false, val: 40 },
        'item-cooldown': { rng: false, val: 15 },
        'consume-seconds': { rng: false, val: 1.0 },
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
  // TIỆN ÍCH CHUẨN HÓA & XỬ LÝ MÀU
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
      id: index === 1 ? 'CUSTOM_SWORD' : `CUSTOM_ITEM_${index}`,
      type: 'SWORD',
      material: 'DIAMOND_SWORD',
      name: '&#FDE047&lKiếm Tân Thủ',
      lore: ['&7Vũ khí rèn thủ công bởi &eSushiGangs Studio&7.'],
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
        'attack-damage': { rng: false, val: 12 },
        'attack-speed': { rng: false, val: 1.6 },
        'critical-strike-chance': { rng: false, val: 10 },
        'required-level': { rng: false, val: 1 }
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

  // Render chuỗi Minecraft (Legacy &a, &#RRGGBB, MiniMessage <#RRGGBB>, <gradient:...>) sang HTML an toàn
  function renderMcRichText(input, defaultColor = '#AAAAAA') {
    if (!input) return '';
    let str = String(input);

    // Chuyển <gradient:#HEX1:#HEX2[:#HEX3]>text</gradient> thành chuỗi <#HEX> từng ký tự để hiển thị chuẩn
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

    // Quy đổi MiniMessage cơ bản về token nội bộ để parse chung 1 luồng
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

  // =========================================================================
  // TRẠNG THÁI WORKSPACE (STATE)
  // =========================================================================
  let state = {
    items: [createDefaultItem(1)],
    currentIndex: 0,
    colorFormat: 'legacy',
    yamlScope: 'single',
    statCat: 'all',
    statQuery: '',
    craftSelectedSlots: [0]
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
      }
    } catch (e) {
      console.warn('Không thể đọc nháp MMOItems:', e);
    }
  }

  function saveWorkspaceToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        items: state.items,
        currentIndex: state.currentIndex,
        colorFormat: state.colorFormat
      }));
    } catch (e) {}
  }

  function curItem() {
    return state.items[state.currentIndex];
  }

  // =========================================================================
  // SINH MÃ YAML CHUẨN MMOITEMS 6.9 / 6.10+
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
        nonEmptyLore.forEach(l => {
          lines.push(`      - ${yamlQuote(l)}`);
        });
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

    // Ngoại hình 1.20+
    if (item.dyeColor && item.dyeColor.trim()) {
      lines.push(`    dye-color: ${yamlQuote(item.dyeColor.trim())}`);
    }
    if (item.trimMaterial) {
      lines.push(`    trim-material: ${item.trimMaterial}`);
    }
    if (item.trimPattern) {
      lines.push(`    trim-pattern: ${item.trimPattern}`);
    }
    if (item.skullTexture && item.skullTexture.trim()) {
      lines.push(`    skull-texture:`);
      lines.push(`      value: ${yamlQuote(item.skullTexture.trim())}`);
    }

    // Boolean Flags
    if (item.flags) {
      BOOLEAN_FLAGS.forEach(flag => {
        if (item.flags[flag]) {
          lines.push(`    ${flag}: true`);
        }
      });
    }

    // Active Stats
    const statKeys = Object.keys(item.stats || {});
    statKeys.forEach(key => {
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
        // Numeric: Flat vs RNG
        if (entry.rng) {
          const baseVal = Number(entry.base) || 0;
          lines.push(`    ${key}:`);
          lines.push(`      base: ${baseVal}`);
          if (entry.scale !== '' && entry.scale !== undefined && Number(entry.scale) !== 0) {
            lines.push(`      scale: ${Number(entry.scale)}`);
          }
          if (entry.spread !== '' && entry.spread !== undefined && Number(entry.spread) !== 0) {
            lines.push(`      spread: ${Number(entry.spread)}`);
          }
          if (entry.maxSpread !== '' && entry.maxSpread !== undefined && Number(entry.maxSpread) !== 0) {
            lines.push(`      max-spread: ${Number(entry.maxSpread)}`);
          }
        } else if (entry.val !== '' && entry.val !== undefined) {
          const numVal = isNaN(Number(entry.val)) ? yamlQuote(entry.val) : Number(entry.val);
          lines.push(`    ${key}: ${numVal}`);
        }
      }
    });

    // Elements
    const elemKeys = Object.keys(item.elements || {});
    const validElems = elemKeys.filter(ek => {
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

    // Gem Sockets
    if (item.gems && item.gems.length > 0) {
      lines.push(`    gem-sockets:`);
      item.gems.forEach(g => lines.push(`      - ${g}`));
    }

    // Enchants
    if (item.enchants && item.enchants.length > 0) {
      const validEnch = item.enchants.filter(e => e.id && e.id.trim());
      if (validEnch.length > 0) {
        lines.push(`    enchants:`);
        validEnch.forEach(e => {
          lines.push(`      ${e.id.trim().toLowerCase()}: ${Number(e.level) || 1}`);
        });
      }
    }

    // Perm Effects
    if (item.permEffects && item.permEffects.length > 0) {
      const validEff = item.permEffects.filter(e => e.id && e.id.trim());
      if (validEff.length > 0) {
        lines.push(`    perm-effects:`);
        validEff.forEach(e => {
          lines.push(`      ${e.id.trim().toUpperCase()}: ${Number(e.level) || 1}`);
        });
      }
    }

    // Abilities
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

    // Upgrade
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

    // Crafting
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
  // LIVE MINECRAFT TOOLTIP RENDERER
  // =========================================================================
  const TIER_COLORS = {
    COMMON: { hex: '#AAAAAA', label: 'Phổ Thông (Common)' },
    UNCOMMON: { hex: '#55FF55', label: 'Khá Hiếm (Uncommon)' },
    RARE: { hex: '#55FFFF', label: 'Hiếm (Rare)' },
    VERY_RARE: { hex: '#5599FF', label: 'Cực Hiếm (Very Rare)' },
    EPIC: { hex: '#AA55FF', label: 'Sử Thi (Epic)' },
    LEGENDARY: { hex: '#FFAA00', label: 'Huyền Thoại (Legendary)' },
    MYTHICAL: { hex: '#FF55AA', label: 'Thần Thoại (Mythical)' }
  };

  const MODE_LABELS = {
    RIGHT_CLICK: 'Chuột Phải',
    LEFT_CLICK: 'Chuột Trái',
    SHIFT_RIGHT_CLICK: 'Shift + Chuột Phải',
    SHIFT_LEFT_CLICK: 'Shift + Chuột Trái',
    ATTACK: 'Khi Đánh Trúng',
    DAMAGED: 'Khi Nhận Sát Thương',
    SNEAK: 'Khi Ngồi (Sneak)',
    TIMER: 'Định Kỳ (Timer)'
  };

  function formatStatPreviewValue(entry, unit) {
    if (entry.rng) {
      const base = Number(entry.base) || 0;
      const maxSp = Number(entry.maxSpread) || Number(entry.spread) || 0;
      if (maxSp > 0) {
        const minV = +(base * (1 - maxSp)).toFixed(1);
        const maxV = +(base * (1 + maxSp)).toFixed(1);
        return `${base >= 0 ? '+' : ''}${minV} ➔ ${maxV}${unit}`;
      }
      return `${base >= 0 ? '+' : ''}${base}${unit}${Number(entry.scale) ? ` (+${entry.scale}/lv)` : ''}`;
    }
    const num = Number(entry.val);
    if (!isNaN(num)) {
      return `${num >= 0 ? '+' : ''}${num}${unit}`;
    }
    return `${entry.val}${unit}`;
  }

  function renderLiveTooltip() {
    const box = document.getElementById('miLiveTooltip');
    const badge = document.getElementById('miPreviewTypeBadge');
    if (!box) return;

    const item = curItem();
    if (badge) badge.textContent = (item.type || 'ITEM').toUpperCase();

    const rows = [];
    const pushLine = (html) => rows.push(`<div class="mc-tooltip__line">${html}</div>`);
    const pushSep = () => {
      if (rows.length > 0 && !rows[rows.length - 1].includes('mc-tooltip__sep')) {
        rows.push('<div class="mc-tooltip__sep"></div>');
      }
    };

    // 1. Tên vật phẩm
    const titleHtml = item.name ? renderMcRichText(item.name, '#FFFFFF') : `<span style="color:#FFFFFF">${escHtml(item.id || 'Item')}</span>`;
    const upgTag = (item.upgrade && item.upgrade.enabled && item.upgrade.max)
      ? ` <span style="color:#FFAA00">(Tối đa +${escHtml(item.upgrade.max)})</span>`
      : '';
    pushLine(titleHtml + upgTag);

    // 2. Dòng Tier + Phân loại
    const tierKey = (item.tier || '').trim().toUpperCase();
    const tierMeta = TIER_COLORS[tierKey] || (tierKey ? { hex: '#FDE047', label: tierKey } : null);
    const dispType = item.stats?.['displayed-type']?.val || item.type || 'ITEM';
    if (tierMeta) {
      pushLine(`<span style="color:#888888">${escHtml(dispType)}</span> <span style="color:#555555">•</span> <span style="color:${tierMeta.hex}; font-weight:bold;">${escHtml(tierMeta.label)}</span>`);
    } else {
      pushLine(`<span style="color:#888888">${escHtml(dispType)}</span>`);
    }

    // 3. Yêu cầu Cấp độ / Class
    const reqLines = [];
    if (item.stats?.['required-level']) {
      reqLines.push(`<span style="color:#FF5555">■</span> <span style="color:#AAAAAA">Yêu cầu Cấp độ:</span> <span style="color:#FFFF55">${escHtml(item.stats['required-level'].val ?? item.stats['required-level'].base)}</span>`);
    }
    if (item.stats?.['required-class']?.val) {
      reqLines.push(`<span style="color:#FF5555">■</span> <span style="color:#AAAAAA">Yêu cầu Hệ:</span> <span style="color:#FFAA00">${escHtml(item.stats['required-class'].val)}</span>`);
    }
    if (reqLines.length > 0) {
      pushSep();
      reqLines.forEach(pushLine);
    }

    // 4. Phù phép (nếu không ẩn)
    if (item.enchants && item.enchants.length > 0 && !item.flags?.['hide-enchants']) {
      pushSep();
      item.enchants.forEach(e => {
        if (e.id) {
          const pretty = e.id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
          pushLine(`<span style="color:#A888FF">${escHtml(pretty)} ${escHtml(e.level)}</span>`);
        }
      });
    }

    // 5. Chỉ số Chiến đấu / Phòng thủ / RPG
    const skipInGeneric = new Set(['required-level', 'required-class', 'displayed-type', 'max-durability', 'gem-color', 'item-type-restriction']);
    const statLines = [];
    Object.keys(item.stats || {}).forEach(key => {
      if (skipInGeneric.has(key)) return;
      const entry = item.stats[key];
      const meta = STAT_MAP[key] || { vi: key, type: 'num', unit: '' };
      if (meta.type === 'bool') {
        if (entry.val) statLines.push(`<span style="color:#55FFFF">✦ ${escHtml(meta.vi)}</span>`);
      } else {
        const valStr = formatStatPreviewValue(entry, meta.unit || '');
        const col = String(valStr).startsWith('-') ? '#FF5555' : '#55FF55';
        statLines.push(`<span style="color:#AAAAAA">▸ ${escHtml(meta.vi)}:</span> <span style="color:${col}">${escHtml(valStr)}</span>`);
      }
    });

    // Nguyên tố
    Object.keys(item.elements || {}).forEach(ek => {
      const el = item.elements[ek];
      const em = ELEMENT_META[ek] || { label: ek, color: '#FDE047' };
      if (Number(el.damage)) statLines.push(`<span style="color:${em.color}">✦ Sát thương ${escHtml(em.label)}: +${Number(el.damage)}</span>`);
      if (Number(el.defense)) statLines.push(`<span style="color:${em.color}">❈ Kháng ${escHtml(em.label)}: +${Number(el.defense)}</span>`);
      if (Number(el.weakness)) statLines.push(`<span style="color:#FF6B6B">✧ Điểm yếu ${escHtml(em.label)}: +${Number(el.weakness)}%</span>`);
    });

    if (statLines.length > 0) {
      pushSep();
      statLines.forEach(pushLine);
    }

    // Thông tin riêng Ngọc Khảm
    if (item.stats?.['gem-color']?.val) {
      pushSep();
      pushLine(`<span style="color:#FFAA00">◆ Màu Ngọc Khảm:</span> <span style="color:#FFFFFF">${escHtml(item.stats['gem-color'].val)}</span>`);
      if (item.stats?.['item-type-restriction']?.val) {
        pushLine(`<span style="color:#AAAAAA">◆ Áp dụng cho:</span> <span style="color:#55FFFF">${escHtml(item.stats['item-type-restriction'].val)}</span>`);
      }
    }

    // 6. Lỗ khảm ngọc
    if (item.gems && item.gems.length > 0) {
      pushSep();
      const gemColors = { Red: '#FF5555', Blue: '#5599FF', Green: '#55FF55', Yellow: '#FFFF55', Purple: '#CC66FF', Uncolored: '#DDDDDD' };
      item.gems.forEach(g => {
        const c = gemColors[g] || '#FDE047';
        pushLine(`<span style="color:${c}">◇ Lỗ Ngọc ${escHtml(g)} Trống</span>`);
      });
    }

    // 7. Kỹ năng (Abilities)
    if (item.abilities && item.abilities.length > 0) {
      const validAb = item.abilities.filter(a => a.type && a.type.trim());
      if (validAb.length > 0) {
        pushSep();
        validAb.forEach(ab => {
          const modeLabel = MODE_LABELS[ab.mode] || ab.mode;
          const tags = [];
          if (ab.damage !== '' && ab.damage !== undefined) tags.push(`<span style="color:#FF5555">${ab.damage} ST</span>`);
          if (ab.mana !== '' && ab.mana !== undefined) tags.push(`<span style="color:#55FFFF">${ab.mana} Mana</span>`);
          if (ab.cooldown !== '' && ab.cooldown !== undefined) tags.push(`<span style="color:#AAAAAA">${ab.cooldown}s</span>`);
          pushLine(`<span style="color:#FFAA00; font-weight:bold;">⚡ [${escHtml(modeLabel)}]</span> <span style="color:#FFFF55">${escHtml(ab.type)}</span>${tags.length ? ' <span style="color:#555">(</span>' + tags.join('<span style="color:#555"> | </span>') + '<span style="color:#555">)</span>' : ''}`);
        });
      }
    }

    // 8. Hiệu ứng vĩnh viễn
    if (item.permEffects && item.permEffects.length > 0 && !item.flags?.['hide-potion-effects']) {
      const validEff = item.permEffects.filter(e => e.id);
      if (validEff.length > 0) {
        pushSep();
        validEff.forEach(e => {
          pushLine(`<span style="color:#55FFFF">❖ Hiệu ứng: ${escHtml(e.id)} ${escHtml(e.level)}</span>`);
        });
      }
    }

    // 9. Lore mô tả
    if (item.lore && item.lore.some(l => l.trim() !== '')) {
      pushSep();
      item.lore.forEach(line => {
        pushLine(line ? renderMcRichText(line, '#AAAAAA') : '&nbsp;');
      });
    }

    // 10. Footer (Armor Trim, Set, Độ bền / Bất hoại)
    const footer = [];
    if (item.trimMaterial && item.trimPattern && !item.flags?.['hide-armor-trim']) {
      footer.push(`<span style="color:#AAAAAA">Viền Giáp:</span> <span style="color:#55FFFF">${escHtml(item.trimPattern)} (${escHtml(item.trimMaterial)})</span>`);
    }
    if (item.itemSet) {
      footer.push(`<span style="color:#FFAA00">★ Bộ Trang Bị: ${escHtml(item.itemSet)}</span>`);
    }
    if (item.stats?.['max-durability']) {
      const d = item.stats['max-durability'].rng ? item.stats['max-durability'].base : item.stats['max-durability'].val;
      footer.push(`<span style="color:#888888">Độ bền: ${escHtml(d)} / ${escHtml(d)}</span>`);
    } else if (item.flags?.['unbreakable']) {
      footer.push(`<span style="color:#5599FF">Bất Hoại (Unbreakable)</span>`);
    }

    if (footer.length > 0) {
      pushSep();
      footer.forEach(pushLine);
    }

    box.innerHTML = rows.join('');
  }

  // =========================================================================
  // CẬP NHẬT YAML OUTPUT & TỔNG ĐỒNG BỘ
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
      if (state.yamlScope === 'all') {
        out.value = state.items.map(generateItemYaml).join('\n\n');
      } else {
        out.value = generateItemYaml(curItem());
      }
    }

    saveWorkspaceToStorage();
  }

  // =========================================================================
  // RENDER GIAO DIỆN FORM TỪ STATE
  // =========================================================================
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
      const hay = normVi(`${s.id} ${s.vi} ${s.kw}`);
      return hay.includes(q);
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
          <div class="mi-stat-chip__id">${escHtml(s.id)}${s.unit ? ' (' + escHtml(s.unit.trim()) + ')' : ''}</div>
        </div>
        <span class="mi-stat-chip__action">${isAdded ? '✓' : '+'}</span>
      `;
      btn.addEventListener('click', () => {
        if (item.stats[s.id]) {
          delete item.stats[s.id];
        } else {
          if (s.type === 'num') {
            item.stats[s.id] = { rng: false, val: s.def, base: s.def, scale: 0, spread: 0.1, maxSpread: 0.2 };
          } else {
            item.stats[s.id] = { rng: false, val: s.def };
          }
        }
        renderStatCatalog();
        renderActiveStats();
        refreshPreviewAndYaml();
      });
      catalog.appendChild(btn);
    });

    // Nút thêm Custom Stat Key nếu gõ từ khóa lạ
    const customBtn = document.createElement('button');
    customBtn.type = 'button';
    customBtn.className = 'mi-stat-chip';
    customBtn.style.borderStyle = 'dashed';
    const suggestedKey = state.statQuery.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');
    customBtn.innerHTML = `
      <div class="mi-stat-chip__info">
        <div class="mi-stat-chip__vi" style="color: var(--accent-1);">+ Thêm Chỉ Số Tùy Chỉnh</div>
        <div class="mi-stat-chip__id">${suggestedKey ? escHtml(suggestedKey) : 'Nhập key custom-stats.yml...'}</div>
      </div>
      <span class="mi-stat-chip__action">+</span>
    `;
    customBtn.addEventListener('click', () => {
      const key = prompt('Nhập mã YAML của chỉ số tùy chỉnh (VD: custom-armor-penetration, faction-damage-boss):', suggestedKey || '');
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
        rightControls = `
          <label class="mi-chk-inline">
            <input type="checkbox" class="mi-stat-bool" ${entry.val ? 'checked' : ''}> Bật (true)
          </label>
        `;
      } else if (meta.type === 'str' || meta.type === 'list') {
        rightControls = `
          <input type="text" class="mi-input mi-mono mi-stat-val" style="width: 220px; padding: 6px 10px;" value="${escHtml(entry.val ?? '')}">
        `;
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

      // Events
      const boolEl = row.querySelector('.mi-stat-bool');
      if (boolEl) {
        boolEl.addEventListener('change', (e) => {
          entry.val = e.target.checked;
          refreshPreviewAndYaml();
        });
      }

      const valEl = row.querySelector('.mi-stat-val');
      if (valEl) {
        valEl.addEventListener('input', (e) => {
          entry.val = e.target.value;
          entry.base = e.target.value;
          refreshPreviewAndYaml();
        });
      }

      const rngBtn = row.querySelector('.mi-rng-toggle');
      if (rngBtn) {
        rngBtn.addEventListener('click', () => {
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
      }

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
            <label>Tiêu Hao Mana</label>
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
      wrap.innerHTML = '<span style="color: var(--text-dark); font-size: 0.85rem;">Chưa có lỗ khảm ngọc nào.</span>';
      return;
    }
    item.gems.forEach((g, idx) => {
      const pill = document.createElement('span');
      pill.className = 'mi-gem-pill';
      pill.innerHTML = `<span>◇ ${escHtml(g)}</span><button type="button" title="Xóa">&times;</button>`;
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

  // =========================================================================
  // NẠP DỮ LIỆU ITEM HIỆN TẠI LÊN TOÀN BỘ FORM
  // =========================================================================
  function loadCurrentItemToUI() {
    const item = curItem();
    renderItemTabs();

    document.getElementById('miColorFormat').value = state.colorFormat;
    document.getElementById('miItemId').value = item.id || '';
    document.getElementById('miItemType').value = item.type || 'SWORD';
    document.getElementById('miMaterial').value = item.material || 'DIAMOND_SWORD';
    document.getElementById('miDisplayName').value = item.name || '';
    document.getElementById('miLore').value = (item.lore || []).join('\n');
    document.getElementById('miTier').value = item.tier || '';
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

    // Upgrade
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
  // TRÌNH IMPORT NGƯỢC YAML MMOITEMS (INDENTATION PARSER)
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

      // Kiểm tra có phải mảng `- ...` không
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
        if (colonIdx === -1) {
          idx++;
          continue;
        }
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

      item.material = String(base.material || 'DIAMOND_SWORD').toUpperCase();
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

      // Mọi trường còn lại trong base => đưa vào item.stats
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
  // KHỞI TẠO SỰ KIỆN (INIT)
  // =========================================================================
  function initMMOItemsStudio() {
    if (!document.getElementById('page-mmoitems')) return;

    // Populate datalists
    const typesDl = document.getElementById('miTypesList');
    if (typesDl) MI_TYPES.forEach(t => { const o = document.createElement('option'); o.value = t; typesDl.appendChild(o); });

    const matsDl = document.getElementById('miMaterialsList');
    if (matsDl) MI_MATERIALS.forEach(m => { const o = document.createElement('option'); o.value = m; matsDl.appendChild(o); });

    const abDl = document.getElementById('miBuiltinAbilitiesList');
    if (abDl) MI_BUILTIN_ABILITIES.forEach(a => { const o = document.createElement('option'); o.value = a; abDl.appendChild(o); });

    loadWorkspaceFromStorage();

    // Chuyển Tab Editor (1-4)
    document.querySelectorAll('.mi-nav-tab').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        const target = tabBtn.getAttribute('data-mi-tab');
        document.querySelectorAll('.mi-nav-tab').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.mi-tab-pane').forEach(p => p.classList.remove('active'));
        tabBtn.classList.add('active');
        document.getElementById(`mi-pane-${target}`)?.classList.add('active');
      });
    });

    // Multi-item actions
    document.getElementById('miAddItemBtn')?.addEventListener('click', () => {
      const next = createDefaultItem(state.items.length + 1);
      next.type = curItem().type || 'SWORD';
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

    // Presets
    document.getElementById('miPresetSelect')?.addEventListener('change', (e) => {
      const key = e.target.value;
      if (key && PRESETS[key]) {
        state.items[state.currentIndex] = PRESETS[key]();
        loadCurrentItemToUI();
      }
      e.target.value = '';
    });

    // Reset Workspace
    document.getElementById('miResetWorkspaceBtn')?.addEventListener('click', () => {
      if (!confirm('Đặt lại toàn bộ danh sách Item MMOItems về mặc định?')) return;
      state.items = [createDefaultItem(1)];
      state.currentIndex = 0;
      loadCurrentItemToUI();
    });

    // Basic & Appearance bindings
    document.getElementById('miColorFormat')?.addEventListener('change', e => {
      state.colorFormat = e.target.value;
      saveWorkspaceToStorage();
    });

    document.getElementById('miItemId')?.addEventListener('input', e => {
      curItem().id = e.target.value.toUpperCase().replace(/\s+/g, '_');
      renderItemTabs();
      refreshPreviewAndYaml();
    });

    document.getElementById('miItemType')?.addEventListener('input', e => {
      curItem().type = e.target.value.toUpperCase().trim();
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

    document.getElementById('miTier')?.addEventListener('input', e => { curItem().tier = e.target.value; refreshPreviewAndYaml(); });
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

    // Quick Gradient Popover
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

    // Stat Search & Categories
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

    // Elements
    document.getElementById('miAddElementBtn')?.addEventListener('click', () => {
      const ek = document.getElementById('miElementPicker').value;
      if (!curItem().elements) curItem().elements = {};
      if (!curItem().elements[ek]) {
        curItem().elements[ek] = { damage: 15, defense: 0, weakness: 0 };
        renderElements();
        refreshPreviewAndYaml();
      }
    });

    // Abilities, Gems, Enchants, Perm-Effects
    document.getElementById('miAddAbilityBtn')?.addEventListener('click', () => {
      if (!curItem().abilities) curItem().abilities = [];
      curItem().abilities.push({ type: 'FIREBOLT', mode: 'RIGHT_CLICK', cooldown: 8, mana: 20, stamina: '', damage: 30, extra: '' });
      renderAbilities();
      refreshPreviewAndYaml();
    });

    document.querySelectorAll('[data-add-gem]').forEach(btn => {
      btn.addEventListener('click', () => {
        const g = btn.getAttribute('data-add-gem');
        curItem().gems.push(g);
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

    // Upgrade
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

    // Crafting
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

    // YAML Output Scope, Copy & Download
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

    // Import YAML Modal
    const importModal = document.getElementById('miImportModal');
    const importErr = document.getElementById('miImportError');
    document.getElementById('miOpenImportBtn')?.addEventListener('click', () => {
      importErr.style.display = 'none';
      importModal.style.display = 'flex';
    });
    document.getElementById('miCloseImportBtn')?.addEventListener('click', () => {
      importModal.style.display = 'none';
    });
    importModal?.addEventListener('click', (e) => {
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

    // First render
    loadCurrentItemToUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMMOItemsStudio);
  } else {
    initMMOItemsStudio();
  }
})();
