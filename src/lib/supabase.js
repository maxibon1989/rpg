import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Running in demo mode.')
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Database types
export const TABLES = {
  USERS: 'users',
  CHARACTERS: 'characters',
  QUESTS: 'quests',
  QUEST_LOGS: 'quest_logs',
  INVENTORY: 'inventory',
  GEAR: 'gear',
  REGIONS: 'regions',
  USER_REGIONS: 'user_regions',
  SKILLS: 'skills',
  USER_SKILLS: 'user_skills',
  STATUS_EFFECTS: 'status_effects',
  SEASONS: 'seasons',
  RIFT_SCORES: 'rift_scores',
  BOSS_BATTLES: 'boss_battles',
}

// Helper functions
export async function getUser(userId) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.CHARACTERS)
    .select('*')
    .eq('user_id', userId)
    .single()
  if (error) throw error
  return data
}

export async function updateUser(userId, updates) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.CHARACTERS)
    .update(updates)
    .eq('user_id', userId)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getQuests(userId) {
  if (!supabase) return []
  const { data, error } = await supabase
    .from(TABLES.QUESTS)
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function createQuest(quest) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.QUESTS)
    .insert(quest)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateQuest(questId, updates) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.QUESTS)
    .update(updates)
    .eq('id', questId)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getInventory(userId) {
  if (!supabase) return []
  const { data, error } = await supabase
    .from(TABLES.INVENTORY)
    .select(`
      *,
      gear:gear_id (*)
    `)
    .eq('user_id', userId)
  if (error) throw error
  return data || []
}

export async function getUserRegions(userId) {
  if (!supabase) return []
  const { data, error } = await supabase
    .from(TABLES.USER_REGIONS)
    .select(`
      *,
      region:region_id (*)
    `)
    .eq('user_id', userId)
  if (error) throw error
  return data || []
}

export async function getStatusEffects(userId) {
  if (!supabase) return []
  const { data, error } = await supabase
    .from(TABLES.STATUS_EFFECTS)
    .select('*')
    .eq('user_id', userId)
    .gt('expires_at', new Date().toISOString())
  if (error) throw error
  return data || []
}

export async function addStatusEffect(userId, effect) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.STATUS_EFFECTS)
    .insert({
      user_id: userId,
      ...effect
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function logQuestCompletion(log) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.QUEST_LOGS)
    .insert(log)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getRiftScores(userId, limit = 10) {
  if (!supabase) return []
  const { data, error } = await supabase
    .from(TABLES.RIFT_SCORES)
    .select('*')
    .eq('user_id', userId)
    .order('score', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data || []
}

export async function saveRiftScore(userId, score) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.RIFT_SCORES)
    .insert({
      user_id: userId,
      ...score
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getBossBattles(userId) {
  if (!supabase) return []
  const { data, error } = await supabase
    .from(TABLES.BOSS_BATTLES)
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function saveBossBattle(userId, battle) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from(TABLES.BOSS_BATTLES)
    .insert({
      user_id: userId,
      ...battle
    })
    .select()
    .single()
  if (error) throw error
  return data
}
