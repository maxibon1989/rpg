// Game Constants and Configuration

export const CLASSES = {
  STRATEGIST: {
    id: 'strategist',
    name: 'Strategist',
    icon: '⚔️',
    description: 'Focuses on high-impact tasks. XP multiplier for Return Score above 4.',
    penalty: 'Missing high return tasks cuts streak bonuses by half.',
    xpModifier: (task) => task.returnScore >= 4 ? 1.25 : 1.0,
    skillTrees: ['criticalFocus', 'impactSurge', 'priorityMastery']
  },
  BUILDER: {
    id: 'builder',
    name: 'Builder',
    icon: '🔨',
    description: 'Focuses on volume. Completing tasks in chains grants increasing multipliers.',
    penalty: 'Leaving many micro tasks incomplete triggers Chaos debuff.',
    xpModifier: (task, chain) => 1 + (chain * 0.1),
    skillTrees: ['chainMaster', 'swarmHandler', 'tempoDriver']
  },
  EXECUTOR: {
    id: 'executor',
    name: 'Executor',
    icon: '🎯',
    description: 'Focuses on accurate planning. Completing tasks within predicted time grants Precision buffs.',
    penalty: 'Time drift reduces XP on next quest.',
    xpModifier: (task, accuracy) => accuracy > 0.8 ? 1.3 : 1.0,
    skillTrees: ['precision', 'discipline', 'efficiency']
  },
  GUARDIAN: {
    id: 'guardian',
    name: 'Guardian',
    icon: '🛡️',
    description: 'Focuses on consistency. Streak multipliers increase sharply.',
    penalty: 'Skipped days apply heavy recovery debuffs.',
    xpModifier: (task, streak) => 1 + (streak * 0.05),
    skillTrees: ['resolve', 'rhythm', 'stability']
  }
}

export const DIFFICULTY_TIERS = {
  NORMAL: { id: 'normal', name: 'Normal', xpMult: 1.0, color: '#50C878', penalties: [] },
  NIGHTMARE: { id: 'nightmare', name: 'Nightmare', xpMult: 1.2, color: '#4BB2F9', penalties: ['overdue_debuff'] },
  HELL: { id: 'hell', name: 'Hell', xpMult: 1.5, color: '#9A7DDC', penalties: ['task_affixes', 'overdue_debuff'] },
  INFERNO: { id: 'inferno', name: 'Inferno', xpMult: 1.8, color: '#D99D2B', penalties: ['boss_scaling', 'task_affixes', 'overdue_debuff'] },
  TORMENT_1: { id: 'torment_1', name: 'Torment I', xpMult: 2.0, color: '#E05E5E', penalties: ['afflictions', 'boss_scaling', 'task_affixes'] },
  TORMENT_2: { id: 'torment_2', name: 'Torment II', xpMult: 2.3, color: '#E05E5E', penalties: ['afflictions', 'boss_scaling', 'task_affixes'] },
  TORMENT_3: { id: 'torment_3', name: 'Torment III', xpMult: 2.6, color: '#E05E5E', penalties: ['afflictions', 'boss_scaling', 'task_affixes'] },
}

export const CATEGORIES = {
  work: { id: 'work', name: 'Work', icon: '⚔️', color: '#4BB2F9' },
  health: { id: 'health', name: 'Health', icon: '❤️', color: '#50C878' },
  home: { id: 'home', name: 'Home', icon: '🏠', color: '#D99D2B' },
  admin: { id: 'admin', name: 'Admin', icon: '📜', color: '#9A7DDC' },
  learning: { id: 'learning', name: 'Learning', icon: '📚', color: '#4BB2F9' },
  finance: { id: 'finance', name: 'Finance', icon: '💰', color: '#D99D2B' },
  kids: { id: 'kids', name: 'Kids', icon: '👶', color: '#FF716B' },
}

export const QUEST_TYPES = {
  MAIN: { id: 'main', name: 'Main Quest', xpMult: 1.5, icon: '⚔️' },
  SIDE: { id: 'side', name: 'Side Quest', xpMult: 1.0, icon: '📋' },
  MICRO: { id: 'micro', name: 'Micro Quest', xpMult: 0.5, icon: '⚡' },
  DAILY: { id: 'daily', name: 'Daily Ritual', xpMult: 0.75, icon: '🔄' },
}

export const RARITY = {
  COMMON: { id: 'common', name: 'Common', color: '#A0A0A0', dropRate: 0.50 },
  MAGIC: { id: 'magic', name: 'Magic', color: '#4BB2F9', dropRate: 0.25 },
  RARE: { id: 'rare', name: 'Rare', color: '#9A7DDC', dropRate: 0.15 },
  EPIC: { id: 'epic', name: 'Epic', color: '#D99D2B', dropRate: 0.07 },
  LEGENDARY: { id: 'legendary', name: 'Legendary', color: '#FF716B', dropRate: 0.025 },
  MYTHIC: { id: 'mythic', name: 'Mythic', color: '#FF4444', dropRate: 0.005 },
}

export const GEAR_SLOTS = ['helm', 'chest', 'weapon', 'ring', 'amulet', 'trinket']

export const BUFFS = {
  MOMENTUM: { id: 'momentum', name: 'Momentum', icon: '⚡', duration: 3600, effect: 'Chain bonus active: +15% XP' },
  FLOW: { id: 'flow', name: 'Flow', icon: '🌊', duration: 1800, effect: '25 productive minutes: +20% XP for 2 tasks' },
  CLEAR_MIND: { id: 'clear_mind', name: 'Clear Mind', icon: '💎', duration: 86400, effect: 'No overdue tasks: +10% XP today' },
  DISCIPLINE: { id: 'discipline', name: 'Discipline', icon: '🔥', duration: 259200, effect: 'No misses for 3 days: World tier key granted' },
  PRECISION: { id: 'precision', name: 'Precision', icon: '🎯', duration: 7200, effect: 'Accurate time estimates: +25% Planning XP' },
  CHAIN_MASTER: { id: 'chain_master', name: 'Chain Master', icon: '⛓️', duration: 1800, effect: 'Chain x5: Next task +50% XP' },
}

export const DEBUFFS = {
  FOG: { id: 'fog', name: 'Fog', icon: '🌫️', duration: 28800, effect: 'Planning not done by 09:00: Difficulty colors blurred' },
  OVERLOAD: { id: 'overload', name: 'Overload', icon: '💥', duration: 14400, effect: 'Too many overdue tasks: Random micro quests spawn' },
  DRIFT: { id: 'drift', name: 'Drift', icon: '⏰', duration: 7200, effect: 'Inaccurate time estimates: -15% Precision gains' },
  CHAOS: { id: 'chaos', name: 'Chaos', icon: '🌀', duration: 86400, effect: 'Too many small tasks unfinished: Difficulty randomized' },
  FATIGUE: { id: 'fatigue', name: 'Fatigue', icon: '😴', duration: 14400, effect: 'Streak broken: -25% XP until recovered' },
}

export const TASK_AFFIXES = [
  { id: 'time_drift', name: 'Time Drift', description: 'Time estimates shift during the day', xpBonus: 0.1 },
  { id: 'overload', name: 'Overload', description: 'Finishing spawns a micro task', xpBonus: 0.15 },
  { id: 'fog', name: 'Fog', description: 'Category labels partially hidden', xpBonus: 0.1 },
  { id: 'precision_check', name: 'Precision Check', description: 'Must complete within estimate', xpBonus: 0.2 },
  { id: 'high_stakes', name: 'High Stakes', description: 'Failure doubles next task difficulty', xpBonus: 0.25 },
  { id: 'chain_breaker', name: 'Chain Breaker', description: 'Pausing breaks your chain', xpBonus: 0.15 },
  { id: 'gold_rush', name: 'Gold Rush', description: 'Double gold but half XP', xpBonus: 0 },
  { id: 'ascetic', name: 'Ascetic', description: 'No buffs apply but +30% XP', xpBonus: 0.3 },
]

export const SKILL_TREES = {
  // Strategist Trees
  criticalFocus: {
    id: 'criticalFocus',
    name: 'Critical Focus',
    class: 'strategist',
    skills: [
      { id: 'keen_eye', name: 'Keen Eye', tier: 1, cost: 1, effect: '+5% XP for Return 4+ tasks', unlocked: false },
      { id: 'priority_surge', name: 'Priority Surge', tier: 2, cost: 2, effect: 'Main quests grant streak bonus', unlocked: false },
      { id: 'impact_mastery', name: 'Impact Mastery', tier: 3, cost: 3, effect: 'Return 5 tasks grant double XP', unlocked: false },
      { id: 'strategic_vision', name: 'Strategic Vision', tier: 4, cost: 4, effect: 'See hidden task affixes', unlocked: false },
      { id: 'apex_predator', name: 'Apex Predator', tier: 5, cost: 5, effect: 'Boss fights deal +50% damage', unlocked: false },
    ]
  },
  impactSurge: {
    id: 'impactSurge',
    name: 'Impact Surge',
    class: 'strategist',
    skills: [
      { id: 'quick_strike', name: 'Quick Strike', tier: 1, cost: 1, effect: 'First task of day +20% XP', unlocked: false },
      { id: 'momentum_build', name: 'Momentum Build', tier: 2, cost: 2, effect: 'Chains build 10% faster', unlocked: false },
      { id: 'critical_mass', name: 'Critical Mass', tier: 3, cost: 3, effect: 'Chain x5 triggers rift chance', unlocked: false },
      { id: 'unstoppable', name: 'Unstoppable', tier: 4, cost: 4, effect: 'Chains cannot break on pause', unlocked: false },
      { id: 'cascade', name: 'Cascade', tier: 5, cost: 5, effect: 'Main quest auto-completes 1 micro', unlocked: false },
    ]
  },
  priorityMastery: {
    id: 'priorityMastery',
    name: 'Priority Mastery',
    class: 'strategist',
    skills: [
      { id: 'triage', name: 'Triage', tier: 1, cost: 1, effect: 'See return scores before start', unlocked: false },
      { id: 'focus_lock', name: 'Focus Lock', tier: 2, cost: 2, effect: 'Active quest cannot be cancelled', unlocked: false },
      { id: 'high_value_target', name: 'High Value Target', tier: 3, cost: 3, effect: '+10 gold per Return 4+ task', unlocked: false },
      { id: 'execution', name: 'Execution', tier: 4, cost: 4, effect: 'Overdue high-value = no penalty', unlocked: false },
      { id: 'dominion', name: 'Dominion', tier: 5, cost: 5, effect: 'Control which affixes spawn', unlocked: false },
    ]
  },
  // Builder Trees
  chainMaster: {
    id: 'chainMaster',
    name: 'Chain Master',
    class: 'builder',
    skills: [
      { id: 'link_up', name: 'Link Up', tier: 1, cost: 1, effect: 'Chain window extended to 15 min', unlocked: false },
      { id: 'combo_king', name: 'Combo King', tier: 2, cost: 2, effect: 'Chain multiplier +5% per link', unlocked: false },
      { id: 'unbreakable', name: 'Unbreakable', tier: 3, cost: 3, effect: 'One free chain break per day', unlocked: false },
      { id: 'rapid_fire', name: 'Rapid Fire', tier: 4, cost: 4, effect: 'Micro tasks chain instantly', unlocked: false },
      { id: 'infinite_loop', name: 'Infinite Loop', tier: 5, cost: 5, effect: 'Chain never decays while active', unlocked: false },
    ]
  },
  swarmHandler: {
    id: 'swarmHandler',
    name: 'Swarm Handler',
    class: 'builder',
    skills: [
      { id: 'micro_master', name: 'Micro Master', tier: 1, cost: 1, effect: '+25% XP from micro tasks', unlocked: false },
      { id: 'batch_process', name: 'Batch Process', tier: 2, cost: 2, effect: 'Complete 3 micros = 1 side quest XP', unlocked: false },
      { id: 'swarm_intel', name: 'Swarm Intel', tier: 3, cost: 3, effect: 'See all available micro tasks', unlocked: false },
      { id: 'efficiency', name: 'Efficiency', tier: 4, cost: 4, effect: 'Micro tasks take 50% less time', unlocked: false },
      { id: 'hive_mind', name: 'Hive Mind', tier: 5, cost: 5, effect: 'Completing micros buffs main quests', unlocked: false },
    ]
  },
  tempoDriver: {
    id: 'tempoDriver',
    name: 'Tempo Driver',
    class: 'builder',
    skills: [
      { id: 'quick_start', name: 'Quick Start', tier: 1, cost: 1, effect: 'Tasks start with 10% progress', unlocked: false },
      { id: 'rhythm', name: 'Rhythm', tier: 2, cost: 2, effect: 'Consistent completion = tempo buff', unlocked: false },
      { id: 'overdrive', name: 'Overdrive', tier: 3, cost: 3, effect: 'Fast completions grant speed bonus', unlocked: false },
      { id: 'perpetual_motion', name: 'Perpetual Motion', tier: 4, cost: 4, effect: 'No rest needed between tasks', unlocked: false },
      { id: 'time_lord', name: 'Time Lord', tier: 5, cost: 5, effect: 'All durations reduced by 20%', unlocked: false },
    ]
  },
  // Executor Trees
  precision: {
    id: 'precision',
    name: 'Precision',
    class: 'executor',
    skills: [
      { id: 'accurate', name: 'Accurate', tier: 1, cost: 1, effect: '+10% XP for on-time completion', unlocked: false },
      { id: 'time_sense', name: 'Time Sense', tier: 2, cost: 2, effect: 'Better time estimate suggestions', unlocked: false },
      { id: 'perfect_timing', name: 'Perfect Timing', tier: 3, cost: 3, effect: 'Exact finish = double XP', unlocked: false },
      { id: 'predictive', name: 'Predictive', tier: 4, cost: 4, effect: 'See optimal task order', unlocked: false },
      { id: 'clockwork', name: 'Clockwork', tier: 5, cost: 5, effect: 'All estimates are accurate', unlocked: false },
    ]
  },
  discipline: {
    id: 'discipline',
    name: 'Discipline',
    class: 'executor',
    skills: [
      { id: 'steadfast', name: 'Steadfast', tier: 1, cost: 1, effect: 'Streak bonus +5% per day', unlocked: false },
      { id: 'iron_will', name: 'Iron Will', tier: 2, cost: 2, effect: 'Debuffs duration -25%', unlocked: false },
      { id: 'unshakeable', name: 'Unshakeable', tier: 3, cost: 3, effect: 'One missed task forgiven per week', unlocked: false },
      { id: 'fortress', name: 'Fortress', tier: 4, cost: 4, effect: 'Streak cannot drop below 3', unlocked: false },
      { id: 'eternal', name: 'Eternal', tier: 5, cost: 5, effect: 'Streak bonuses are permanent', unlocked: false },
    ]
  },
  efficiency: {
    id: 'efficiency',
    name: 'Efficiency',
    class: 'executor',
    skills: [
      { id: 'streamline', name: 'Streamline', tier: 1, cost: 1, effect: 'Admin tasks +15% XP', unlocked: false },
      { id: 'optimize', name: 'Optimize', tier: 2, cost: 2, effect: 'Task switching has no penalty', unlocked: false },
      { id: 'systematic', name: 'Systematic', tier: 3, cost: 3, effect: 'Daily planning grants buff', unlocked: false },
      { id: 'lean', name: 'Lean', tier: 4, cost: 4, effect: 'Eliminate waste from estimates', unlocked: false },
      { id: 'perfect_system', name: 'Perfect System', tier: 5, cost: 5, effect: 'All systems optimized +25% XP', unlocked: false },
    ]
  },
  // Guardian Trees
  resolve: {
    id: 'resolve',
    name: 'Resolve',
    class: 'guardian',
    skills: [
      { id: 'determination', name: 'Determination', tier: 1, cost: 1, effect: 'Recovery from debuffs +25%', unlocked: false },
      { id: 'resilience', name: 'Resilience', tier: 2, cost: 2, effect: 'Penalties reduced by 20%', unlocked: false },
      { id: 'comeback', name: 'Comeback', tier: 3, cost: 3, effect: 'After failure, next task +50% XP', unlocked: false },
      { id: 'indomitable', name: 'Indomitable', tier: 4, cost: 4, effect: 'Cannot be debuffed twice in a row', unlocked: false },
      { id: 'phoenix', name: 'Phoenix', tier: 5, cost: 5, effect: 'Once per week, restore broken streak', unlocked: false },
    ]
  },
  rhythm: {
    id: 'rhythm',
    name: 'Rhythm',
    class: 'guardian',
    skills: [
      { id: 'routine', name: 'Routine', tier: 1, cost: 1, effect: 'Daily rituals +20% XP', unlocked: false },
      { id: 'cadence', name: 'Cadence', tier: 2, cost: 2, effect: 'Same-time completion bonus', unlocked: false },
      { id: 'metronome', name: 'Metronome', tier: 3, cost: 3, effect: 'Consistent pace grants buff', unlocked: false },
      { id: 'heartbeat', name: 'Heartbeat', tier: 4, cost: 4, effect: 'Health tasks boost all domains', unlocked: false },
      { id: 'life_force', name: 'Life Force', tier: 5, cost: 5, effect: 'All rituals count as main quests', unlocked: false },
    ]
  },
  stability: {
    id: 'stability',
    name: 'Stability',
    class: 'guardian',
    skills: [
      { id: 'grounded', name: 'Grounded', tier: 1, cost: 1, effect: 'Home tasks grant stability buff', unlocked: false },
      { id: 'anchor', name: 'Anchor', tier: 2, cost: 2, effect: 'Chaos debuff immunity', unlocked: false },
      { id: 'foundation', name: 'Foundation', tier: 3, cost: 3, effect: 'Base XP increased by 10%', unlocked: false },
      { id: 'bedrock', name: 'Bedrock', tier: 4, cost: 4, effect: 'Cannot lose more than 1 level', unlocked: false },
      { id: 'immovable', name: 'Immovable', tier: 5, cost: 5, effect: 'All progress is permanent', unlocked: false },
    ]
  },
}

export const LEGENDARY_GEAR = [
  { id: 'momentum_blade', name: 'Momentum Blade', slot: 'weapon', rarity: 'legendary', effect: 'Chain x3 grants +25% XP on next quest', stats: { impact: 5, speed: 3 } },
  { id: 'ring_of_iron_focus', name: 'Ring of Iron Focus', slot: 'ring', rarity: 'legendary', effect: 'Focus timer grants extended buff duration', stats: { focus: 8 } },
  { id: 'guardian_mantle', name: 'Guardian Mantle', slot: 'chest', rarity: 'legendary', effect: 'Streaks above 10 cannot reset below 3', stats: { consistency: 6, planning: 2 } },
  { id: 'chrono_compass', name: 'Chrono Compass', slot: 'trinket', rarity: 'legendary', effect: 'Tasks completed early give stacking Precision', stats: { planning: 7, speed: 1 } },
  { id: 'mastermind_helm', name: 'Mastermind Helm', slot: 'helm', rarity: 'legendary', effect: 'Return 4+ triggers double XP 10% of the time', stats: { impact: 6, focus: 2 } },
  { id: 'eternity_loop', name: 'Eternity Loop', slot: 'ring', rarity: 'mythic', effect: 'Chains never break. Ever.', stats: { consistency: 10, speed: 5 } },
  { id: 'void_crown', name: 'Void Crown', slot: 'helm', rarity: 'mythic', effect: 'All debuffs become buffs', stats: { focus: 12, impact: 4 } },
  { id: 'infinity_edge', name: 'Infinity Edge', slot: 'weapon', rarity: 'mythic', effect: 'Every 10th task grants a level', stats: { impact: 15 } },
]

export const BOSSES = {
  WEEKLY: [
    { id: 'procrastinator', name: 'The Procrastinator', hp: 100, attack: 10, icon: '👹', abilities: ['delay', 'distract'] },
    { id: 'perfectionist', name: 'The Perfectionist', hp: 150, attack: 8, icon: '👺', abilities: ['nitpick', 'restart'] },
    { id: 'overwhelm', name: 'Lord Overwhelm', hp: 120, attack: 12, icon: '💀', abilities: ['spawn_tasks', 'panic'] },
    { id: 'burnout', name: 'Burnout Beast', hp: 200, attack: 6, icon: '🔥', abilities: ['fatigue', 'drain'] },
  ],
  REGION: {
    work: { id: 'deadline_dragon', name: 'Deadline Dragon', hp: 300, attack: 15, icon: '🐉' },
    health: { id: 'sloth_titan', name: 'Sloth Titan', hp: 250, attack: 10, icon: '🦥' },
    home: { id: 'chaos_golem', name: 'Chaos Golem', hp: 200, attack: 12, icon: '🗿' },
    admin: { id: 'bureaucracy_hydra', name: 'Bureaucracy Hydra', hp: 350, attack: 8, icon: '🐍' },
    learning: { id: 'ignorance_wraith', name: 'Ignorance Wraith', hp: 180, attack: 14, icon: '👻' },
  }
}

export const REGIONS_CONFIG = [
  { id: 'work', name: 'Work Realm', icon: '⚔️', baseModifier: '+15% Impact XP', milestones: [5, 15, 30, 50, 75, 100] },
  { id: 'health', name: 'Health Realm', icon: '❤️', baseModifier: 'Streak bonuses doubled', milestones: [5, 15, 30, 50, 75, 100] },
  { id: 'home', name: 'Home Realm', icon: '🏠', baseModifier: 'Micro quests +5 XP', milestones: [5, 15, 30, 50, 75, 100] },
  { id: 'admin', name: 'Admin Realm', icon: '📜', baseModifier: 'Planning buffs extended', milestones: [5, 15, 30, 50, 75, 100] },
  { id: 'learning', name: 'Learning Realm', icon: '📚', baseModifier: '+20% Mastery gains', milestones: [5, 15, 30, 50, 75, 100] },
  { id: 'finance', name: 'Finance Realm', icon: '💰', baseModifier: 'Gold drops +25%', milestones: [5, 15, 30, 50, 75, 100] },
  { id: 'kids', name: 'Kids Realm', icon: '👶', baseModifier: 'Family buffs stack', milestones: [5, 15, 30, 50, 75, 100] },
]

// XP Calculation
export function calculateXP(baseXP, options = {}) {
  const {
    difficulty = 1,
    tierMultiplier = 1.0,
    streakBonus = 0,
    chainBonus = 0,
    classModifier = 1.0,
    buffModifiers = [],
    returnScore = 3,
  } = options

  let xp = baseXP
  xp *= (1 + (difficulty * 0.15))
  xp *= tierMultiplier
  xp *= (1 + (streakBonus * 0.02))
  xp *= (1 + (chainBonus * 0.1))
  xp *= classModifier
  xp *= Math.pow(1.1, returnScore - 3)
  
  buffModifiers.forEach(mod => {
    xp *= (1 + mod)
  })
  
  return Math.round(xp)
}

// Gold Calculation
export function calculateGold(xp, options = {}) {
  const { goldModifier = 1.0 } = options
  return Math.round(xp * 0.25 * goldModifier)
}

// Level XP Requirements
export function getXPForLevel(level) {
  if (level <= 0) return 0
  return Math.round(100 * Math.pow(1.15, level - 1))
}

export function getTotalXPForLevel(level) {
  let total = 0
  for (let i = 1; i <= level; i++) {
    total += getXPForLevel(i)
  }
  return total
}

// Boss HP Calculation
export function calculateBossHP(baseBoss, options = {}) {
  const { overdueTasks = 0, missedMainQuests = 0, difficultyTier = 1 } = options
  return baseBoss.hp + (overdueTasks * 5) + (missedMainQuests * 20) + (difficultyTier * 15)
}

// Loot Drop Logic
export function rollLoot(tierMultiplier = 1.0, streak = 0) {
  const roll = Math.random()
  const streakBonus = streak * 0.005
  
  let rarity = 'common'
  let cumulative = 0
  
  for (const [key, value] of Object.entries(RARITY)) {
    cumulative += value.dropRate * tierMultiplier + (key !== 'COMMON' ? streakBonus : 0)
    if (roll < cumulative) {
      rarity = value.id
      break
    }
  }
  
  return rarity
}
