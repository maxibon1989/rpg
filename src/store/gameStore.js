import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { 
  calculateXP, 
  calculateGold, 
  getXPForLevel, 
  calculateBossHP,
  rollLoot,
  BUFFS,
  DEBUFFS,
  DIFFICULTY_TIERS,
  LEGENDARY_GEAR,
  BOSSES,
  SKILL_TREES,
  CATEGORIES,
  TASK_AFFIXES,
} from '../lib/gameData'

// Initial character state
const initialCharacter = {
  name: 'Hero',
  class: 'strategist',
  level: 1,
  paragon: 0,
  xp: 0,
  xpToNext: 100,
  gold: 100,
  streak: 0,
  lastActiveDate: null,
  worldTier: 'normal',
  ascensions: 0,
  skillPoints: 3,
  attributes: {
    focus: 10,
    consistency: 10,
    speed: 10,
    planning: 10,
    impact: 10,
  },
  masteries: {
    work: 0,
    health: 0,
    home: 0,
    admin: 0,
    learning: 0,
    finance: 0,
    kids: 0,
  },
  unlockedSkills: [],
  equippedGear: {},
}

// Initial quests
const initialQuests = []

// Initial inventory
const initialInventory = [
  { id: 1, gearId: 'starter_sword', name: 'Apprentice Blade', slot: 'weapon', rarity: 'common', effect: '+5% XP', equipped: true },
]

// Initial regions
const initialRegions = {
  work: { level: 1, xp: 0, xpToNext: 100 },
  health: { level: 1, xp: 0, xpToNext: 100 },
  home: { level: 1, xp: 0, xpToNext: 100 },
  admin: { level: 1, xp: 0, xpToNext: 100 },
  learning: { level: 1, xp: 0, xpToNext: 100 },
  finance: { level: 1, xp: 0, xpToNext: 100 },
  kids: { level: 1, xp: 0, xpToNext: 100 },
}

export const useGameStore = create(
  persist(
    (set, get) => ({
      // State
      character: initialCharacter,
      quests: initialQuests,
      inventory: initialInventory,
      regions: initialRegions,
      buffs: [],
      debuffs: [],
      activeQuest: null,
      questTimer: 0,
      chainCount: 0,
      lastQuestTime: null,
      riftActive: false,
      riftScore: 0,
      riftTimeRemaining: 0,
      riftQuests: [],
      bossActive: false,
      currentBoss: null,
      bossHP: 0,
      battleLog: [],
      weeklyBossDefeated: false,
      season: {
        number: 3,
        name: 'Rise of Discipline',
        modifier: 'All streaks grant +20% bonus XP',
        daysRemaining: 47,
      },
      stats: {
        totalQuestsCompleted: 0,
        totalXPEarned: 0,
        totalGoldEarned: 0,
        highestStreak: 0,
        bossesDefeated: 0,
        riftsCompleted: 0,
        highestRiftScore: 0,
      },

      // Character Actions
      setCharacter: (updates) => set((state) => ({
        character: { ...state.character, ...updates }
      })),

      setClass: (classId) => set((state) => ({
        character: { ...state.character, class: classId }
      })),

      addXP: (amount) => set((state) => {
        let newXP = state.character.xp + amount
        let newLevel = state.character.level
        let newXPToNext = state.character.xpToNext
        let newParagon = state.character.paragon
        let newSkillPoints = state.character.skillPoints

        while (newXP >= newXPToNext) {
          newXP -= newXPToNext
          if (newLevel < 100) {
            newLevel++
            newSkillPoints++
            newXPToNext = getXPForLevel(newLevel)
          } else {
            newParagon++
            newXPToNext = Math.round(newXPToNext * 1.05)
          }
        }

        return {
          character: {
            ...state.character,
            xp: newXP,
            level: newLevel,
            paragon: newParagon,
            xpToNext: newXPToNext,
            skillPoints: newSkillPoints,
          },
          stats: {
            ...state.stats,
            totalXPEarned: state.stats.totalXPEarned + amount,
          }
        }
      }),

      addGold: (amount) => set((state) => ({
        character: { ...state.character, gold: state.character.gold + amount },
        stats: { ...state.stats, totalGoldEarned: state.stats.totalGoldEarned + amount },
      })),

      spendGold: (amount) => set((state) => ({
        character: { ...state.character, gold: Math.max(0, state.character.gold - amount) }
      })),

      updateStreak: () => set((state) => {
        const today = new Date().toDateString()
        const lastActive = state.character.lastActiveDate
        
        if (lastActive === today) {
          return state
        }
        
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        
        let newStreak = state.character.streak
        if (lastActive === yesterday.toDateString()) {
          newStreak++
        } else if (lastActive !== today) {
          newStreak = 1
        }

        return {
          character: {
            ...state.character,
            streak: newStreak,
            lastActiveDate: today,
          },
          stats: {
            ...state.stats,
            highestStreak: Math.max(state.stats.highestStreak, newStreak),
          }
        }
      }),

      breakStreak: () => set((state) => ({
        character: { ...state.character, streak: 0 }
      })),

      addAttribute: (attr, amount) => set((state) => ({
        character: {
          ...state.character,
          attributes: {
            ...state.character.attributes,
            [attr]: state.character.attributes[attr] + amount,
          }
        }
      })),

      addMastery: (domain, amount) => set((state) => ({
        character: {
          ...state.character,
          masteries: {
            ...state.character.masteries,
            [domain]: (state.character.masteries[domain] || 0) + amount,
          }
        }
      })),

      unlockSkill: (skillId) => set((state) => {
        if (state.character.skillPoints <= 0) return state
        if (state.character.unlockedSkills.includes(skillId)) return state
        
        return {
          character: {
            ...state.character,
            skillPoints: state.character.skillPoints - 1,
            unlockedSkills: [...state.character.unlockedSkills, skillId],
          }
        }
      }),

      setWorldTier: (tier) => set((state) => ({
        character: { ...state.character, worldTier: tier }
      })),

      // Quest Actions
      addQuest: (quest) => set((state) => ({
        quests: [...state.quests, {
          id: Date.now(),
          createdAt: new Date().toISOString(),
          status: 'pending',
          affixes: get().generateAffixes(),
          ...quest,
        }]
      })),

      updateQuest: (questId, updates) => set((state) => ({
        quests: state.quests.map(q => q.id === questId ? { ...q, ...updates } : q)
      })),

      deleteQuest: (questId) => set((state) => ({
        quests: state.quests.filter(q => q.id !== questId)
      })),

      startQuest: (quest) => set((state) => ({
        activeQuest: quest,
        questTimer: quest.duration * 60,
      })),

      tickTimer: () => set((state) => ({
        questTimer: Math.max(0, state.questTimer - 1)
      })),

      completeQuest: () => {
        const state = get()
        if (!state.activeQuest) return

        const quest = state.activeQuest
        const tier = DIFFICULTY_TIERS[state.character.worldTier.toUpperCase()] || DIFFICULTY_TIERS.NORMAL
        
        // Calculate rewards
        const baseXP = quest.xp || (quest.duration * 5)
        const xp = calculateXP(baseXP, {
          difficulty: quest.difficulty || 1,
          tierMultiplier: tier.xpMult,
          streakBonus: state.character.streak,
          chainBonus: state.chainCount,
          returnScore: quest.returnScore || 3,
        })
        const gold = calculateGold(xp)

        // Check chain timing (within 10 minutes)
        const now = Date.now()
        const chainWindow = 10 * 60 * 1000 // 10 minutes
        const newChainCount = state.lastQuestTime && (now - state.lastQuestTime) < chainWindow
          ? state.chainCount + 1
          : 1

        // Update region XP
        const category = quest.category || 'work'
        const regionXP = state.regions[category]?.xp || 0
        const regionXPToNext = state.regions[category]?.xpToNext || 100
        const regionLevel = state.regions[category]?.level || 1
        
        let newRegionXP = regionXP + Math.round(xp * 0.1)
        let newRegionLevel = regionLevel
        let newRegionXPToNext = regionXPToNext
        
        if (newRegionXP >= regionXPToNext) {
          newRegionXP -= regionXPToNext
          newRegionLevel++
          newRegionXPToNext = Math.round(regionXPToNext * 1.2)
        }

        // Roll for loot
        const lootRarity = rollLoot(tier.xpMult, state.character.streak)
        let newItem = null
        if (lootRarity !== 'common' && Math.random() < 0.3) {
          newItem = generateRandomGear(lootRarity)
        }

        // Check for rift trigger (3 quests in chain)
        const riftTrigger = newChainCount >= 3 && !state.riftActive

        // Apply attribute gains
        const attrGains = {
          impact: quest.returnScore >= 4 ? 1 : 0,
          focus: quest.duration >= 45 ? 1 : 0,
          speed: quest.duration <= 15 ? 1 : 0,
          planning: 0,
          consistency: state.character.streak > 0 ? 1 : 0,
        }

        set((state) => ({
          activeQuest: null,
          questTimer: 0,
          chainCount: newChainCount,
          lastQuestTime: now,
          quests: state.quests.map(q => 
            q.id === quest.id ? { ...q, status: 'completed', completedAt: new Date().toISOString() } : q
          ),
          regions: {
            ...state.regions,
            [category]: {
              level: newRegionLevel,
              xp: newRegionXP,
              xpToNext: newRegionXPToNext,
            }
          },
          inventory: newItem ? [...state.inventory, newItem] : state.inventory,
          stats: {
            ...state.stats,
            totalQuestsCompleted: state.stats.totalQuestsCompleted + 1,
          },
          character: {
            ...state.character,
            attributes: {
              focus: state.character.attributes.focus + attrGains.focus,
              consistency: state.character.attributes.consistency + attrGains.consistency,
              speed: state.character.attributes.speed + attrGains.speed,
              planning: state.character.attributes.planning + attrGains.planning,
              impact: state.character.attributes.impact + attrGains.impact,
            }
          }
        }))

        // Add XP and gold
        get().addXP(xp)
        get().addGold(gold)
        get().updateStreak()

        // Add momentum buff if chain
        if (newChainCount >= 2) {
          get().addBuff('momentum')
        }

        return { xp, gold, chainCount: newChainCount, riftTrigger, newItem, lootRarity }
      },

      cancelQuest: () => set(() => ({
        activeQuest: null,
        questTimer: 0,
      })),

      generateAffixes: () => {
        const state = get()
        const tier = state.character.worldTier
        if (tier === 'normal' || tier === 'nightmare') return []
        
        const affixCount = tier === 'hell' ? 1 : tier === 'inferno' ? 2 : 3
        const shuffled = [...TASK_AFFIXES].sort(() => Math.random() - 0.5)
        return shuffled.slice(0, affixCount)
      },

      // Buff/Debuff Actions
      addBuff: (buffId) => set((state) => {
        const buff = BUFFS[buffId.toUpperCase()]
        if (!buff) return state
        
        const existingIndex = state.buffs.findIndex(b => b.id === buff.id)
        const newBuff = {
          ...buff,
          expiresAt: Date.now() + (buff.duration * 1000),
        }
        
        if (existingIndex >= 0) {
          const newBuffs = [...state.buffs]
          newBuffs[existingIndex] = newBuff
          return { buffs: newBuffs }
        }
        
        return { buffs: [...state.buffs, newBuff] }
      }),

      removeBuff: (buffId) => set((state) => ({
        buffs: state.buffs.filter(b => b.id !== buffId)
      })),

      addDebuff: (debuffId) => set((state) => {
        const debuff = DEBUFFS[debuffId.toUpperCase()]
        if (!debuff) return state
        
        return {
          debuffs: [...state.debuffs, {
            ...debuff,
            expiresAt: Date.now() + (debuff.duration * 1000),
          }]
        }
      }),

      removeDebuff: (debuffId) => set((state) => ({
        debuffs: state.debuffs.filter(d => d.id !== debuffId)
      })),

      cleanupExpiredEffects: () => set((state) => {
        const now = Date.now()
        return {
          buffs: state.buffs.filter(b => b.expiresAt > now),
          debuffs: state.debuffs.filter(d => d.expiresAt > now),
        }
      }),

      // Inventory Actions
      addItem: (item) => set((state) => ({
        inventory: [...state.inventory, { ...item, id: Date.now() }]
      })),

      removeItem: (itemId) => set((state) => ({
        inventory: state.inventory.filter(i => i.id !== itemId)
      })),

      equipItem: (itemId) => set((state) => {
        const item = state.inventory.find(i => i.id === itemId)
        if (!item) return state

        return {
          inventory: state.inventory.map(i => {
            if (i.id === itemId) return { ...i, equipped: true }
            if (i.slot === item.slot && i.equipped) return { ...i, equipped: false }
            return i
          }),
          character: {
            ...state.character,
            equippedGear: {
              ...state.character.equippedGear,
              [item.slot]: item,
            }
          }
        }
      }),

      unequipItem: (itemId) => set((state) => {
        const item = state.inventory.find(i => i.id === itemId)
        if (!item) return state

        const newEquipped = { ...state.character.equippedGear }
        delete newEquipped[item.slot]

        return {
          inventory: state.inventory.map(i => 
            i.id === itemId ? { ...i, equipped: false } : i
          ),
          character: {
            ...state.character,
            equippedGear: newEquipped,
          }
        }
      }),

      salvageItem: (itemId) => {
        const state = get()
        const item = state.inventory.find(i => i.id === itemId)
        if (!item || item.equipped) return

        const goldValue = {
          common: 5,
          magic: 15,
          rare: 50,
          epic: 150,
          legendary: 500,
          mythic: 2000,
        }[item.rarity] || 5

        set((s) => ({
          inventory: s.inventory.filter(i => i.id !== itemId)
        }))
        get().addGold(goldValue)
      },

      // Rift Actions
      startRift: () => set(() => ({
        riftActive: true,
        riftScore: 0,
        riftTimeRemaining: 600, // 10 minutes
        riftQuests: generateRiftQuests(),
      })),

      tickRiftTimer: () => set((state) => ({
        riftTimeRemaining: Math.max(0, state.riftTimeRemaining - 1)
      })),

      completeRiftQuest: (questId) => set((state) => {
        const quest = state.riftQuests.find(q => q.id === questId)
        if (!quest || quest.completed) return state

        const speedBonus = state.riftTimeRemaining / 600
        const points = Math.round(quest.points * (1 + speedBonus))

        return {
          riftScore: state.riftScore + points,
          riftQuests: state.riftQuests.map(q =>
            q.id === questId ? { ...q, completed: true } : q
          )
        }
      }),

      endRift: () => {
        const state = get()
        const xpReward = state.riftScore * 2
        const goldReward = Math.round(state.riftScore * 0.5)

        set((s) => ({
          riftActive: false,
          riftQuests: [],
          stats: {
            ...s.stats,
            riftsCompleted: s.stats.riftsCompleted + 1,
            highestRiftScore: Math.max(s.stats.highestRiftScore, state.riftScore),
          }
        }))

        get().addXP(xpReward)
        get().addGold(goldReward)

        return { score: state.riftScore, xp: xpReward, gold: goldReward }
      },

      // Boss Actions
      startBossBattle: (bossType = 'weekly') => {
        const state = get()
        const bossList = bossType === 'weekly' ? BOSSES.WEEKLY : Object.values(BOSSES.REGION)
        const boss = bossList[Math.floor(Math.random() * bossList.length)]
        
        const overdueTasks = state.quests.filter(q => 
          q.status === 'pending' && new Date(q.scheduledDate) < new Date()
        ).length
        
        const hp = calculateBossHP(boss, {
          overdueTasks,
          missedMainQuests: 0,
          difficultyTier: Object.keys(DIFFICULTY_TIERS).indexOf(state.character.worldTier.toUpperCase()) + 1,
        })

        set(() => ({
          bossActive: true,
          currentBoss: boss,
          bossHP: hp,
          battleLog: [`${boss.name} appears with ${hp} HP!`],
        }))
      },

      attackBoss: () => {
        const state = get()
        if (!state.bossActive || !state.currentBoss) return

        // Player attack based on stats
        const playerDamage = Math.round(
          10 + 
          (state.character.attributes.impact * 0.5) +
          (state.character.streak * 0.2) +
          (state.stats.totalQuestsCompleted * 0.01)
        )

        // Boss attack
        const bossAttack = state.currentBoss.attack + Math.floor(Math.random() * 5)

        const newHP = state.bossHP - playerDamage

        set((s) => ({
          bossHP: Math.max(0, newHP),
          battleLog: [
            ...s.battleLog,
            `You deal ${playerDamage} damage!`,
            newHP > 0 ? `${s.currentBoss.name} strikes back for ${bossAttack}!` : '',
          ].filter(Boolean)
        }))

        if (newHP <= 0) {
          get().defeatBoss()
        }
      },

      defeatBoss: () => {
        const state = get()
        const boss = state.currentBoss
        
        const xpReward = 500 + (boss.hp * 2)
        const goldReward = 100 + (boss.hp)
        const lootRarity = rollLoot(2.0, state.character.streak)
        const loot = generateRandomGear(lootRarity)

        set((s) => ({
          bossActive: false,
          currentBoss: null,
          bossHP: 0,
          weeklyBossDefeated: true,
          battleLog: [
            ...s.battleLog,
            `Victory! ${boss.name} has been defeated!`,
            `Rewards: ${xpReward} XP, ${goldReward} Gold`,
          ],
          inventory: [...s.inventory, loot],
          stats: {
            ...s.stats,
            bossesDefeated: s.stats.bossesDefeated + 1,
          }
        }))

        get().addXP(xpReward)
        get().addGold(goldReward)

        return { xp: xpReward, gold: goldReward, loot }
      },

      fleeBoss: () => set(() => ({
        bossActive: false,
        currentBoss: null,
        bossHP: 0,
        battleLog: [],
      })),

      // Reset for new week
      resetWeeklyBoss: () => set(() => ({
        weeklyBossDefeated: false,
      })),

      // Full reset (for testing or ascension)
      resetGame: () => set(() => ({
        character: initialCharacter,
        quests: initialQuests,
        inventory: initialInventory,
        regions: initialRegions,
        buffs: [],
        debuffs: [],
        activeQuest: null,
        questTimer: 0,
        chainCount: 0,
        lastQuestTime: null,
        riftActive: false,
        riftScore: 0,
        riftTimeRemaining: 0,
        riftQuests: [],
        bossActive: false,
        currentBoss: null,
        bossHP: 0,
        battleLog: [],
        weeklyBossDefeated: false,
      })),

      // Ascension
      ascend: () => set((state) => {
        if (state.character.level < 100) return state

        const bonusAttributes = {
          focus: 2,
          consistency: 2,
          speed: 2,
          planning: 2,
          impact: 2,
        }

        return {
          character: {
            ...initialCharacter,
            name: state.character.name,
            class: state.character.class,
            ascensions: state.character.ascensions + 1,
            masteries: state.character.masteries,
            attributes: {
              focus: initialCharacter.attributes.focus + bonusAttributes.focus * (state.character.ascensions + 1),
              consistency: initialCharacter.attributes.consistency + bonusAttributes.consistency * (state.character.ascensions + 1),
              speed: initialCharacter.attributes.speed + bonusAttributes.speed * (state.character.ascensions + 1),
              planning: initialCharacter.attributes.planning + bonusAttributes.planning * (state.character.ascensions + 1),
              impact: initialCharacter.attributes.impact + bonusAttributes.impact * (state.character.ascensions + 1),
            }
          },
          quests: [],
          inventory: initialInventory,
          regions: initialRegions,
          buffs: [],
          debuffs: [],
        }
      }),
    }),
    {
      name: 'rpg-task-manager-storage',
      partialize: (state) => ({
        character: state.character,
        quests: state.quests,
        inventory: state.inventory,
        regions: state.regions,
        stats: state.stats,
        season: state.season,
        weeklyBossDefeated: state.weeklyBossDefeated,
      }),
    }
  )
)

// Helper functions
function generateRiftQuests() {
  const quests = []
  const names = [
    'Quick Focus', 'Rapid Task', 'Speed Check', 'Flash Complete',
    'Instant Action', 'Swift Move', 'Blink Task', 'Rush Order',
    'Fast Track', 'Blitz Mode', 'Turbo Task', 'Lightning Strike',
  ]
  
  for (let i = 0; i < 12; i++) {
    quests.push({
      id: Date.now() + i,
      name: names[i % names.length],
      points: 10 + Math.floor(Math.random() * 20),
      completed: false,
    })
  }
  
  return quests
}

function generateRandomGear(rarity) {
  const slots = ['helm', 'chest', 'weapon', 'ring', 'amulet', 'trinket']
  const slot = slots[Math.floor(Math.random() * slots.length)]
  
  const prefixes = {
    common: ['Basic', 'Simple', 'Plain'],
    magic: ['Enchanted', 'Gleaming', 'Mystic'],
    rare: ['Powerful', 'Ancient', 'Runic'],
    epic: ['Legendary', 'Heroic', 'Mythical'],
    legendary: ['Divine', 'Celestial', 'Immortal'],
    mythic: ['Godlike', 'Eternal', 'Infinite'],
  }
  
  const suffixes = {
    helm: ['Crown', 'Helm', 'Visor', 'Hood'],
    chest: ['Plate', 'Vest', 'Robe', 'Armor'],
    weapon: ['Blade', 'Sword', 'Edge', 'Saber'],
    ring: ['Band', 'Circle', 'Loop', 'Ring'],
    amulet: ['Pendant', 'Charm', 'Talisman', 'Necklace'],
    trinket: ['Token', 'Relic', 'Artifact', 'Charm'],
  }
  
  const prefix = prefixes[rarity][Math.floor(Math.random() * prefixes[rarity].length)]
  const suffix = suffixes[slot][Math.floor(Math.random() * suffixes[slot].length)]
  
  const effects = {
    common: ['+5% XP', '+3 Gold per task'],
    magic: ['+10% XP', '+5% chain bonus', '+8 Gold per task'],
    rare: ['+15% XP', '+10% chain bonus', 'Buff duration +20%'],
    epic: ['+20% XP', '+15% chain bonus', 'Debuff duration -25%'],
    legendary: ['+30% XP', 'Chain cannot break', 'Double loot chance'],
    mythic: ['+50% XP', 'All bonuses doubled', 'Immune to debuffs'],
  }
  
  return {
    id: Date.now(),
    name: `${prefix} ${suffix}`,
    slot,
    rarity,
    effect: effects[rarity][Math.floor(Math.random() * effects[rarity].length)],
    equipped: false,
  }
}
