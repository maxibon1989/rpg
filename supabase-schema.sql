-- Quest Forge: RPG Task Manager
-- Supabase Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS & CHARACTERS
-- ============================================

-- Characters table (main player data)
CREATE TABLE characters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL DEFAULT 'Hero',
  class VARCHAR(50) NOT NULL DEFAULT 'strategist',
  level INTEGER NOT NULL DEFAULT 1,
  paragon INTEGER NOT NULL DEFAULT 0,
  xp INTEGER NOT NULL DEFAULT 0,
  xp_to_next INTEGER NOT NULL DEFAULT 100,
  gold INTEGER NOT NULL DEFAULT 100,
  streak INTEGER NOT NULL DEFAULT 0,
  last_active_date DATE,
  world_tier VARCHAR(50) NOT NULL DEFAULT 'normal',
  ascensions INTEGER NOT NULL DEFAULT 0,
  skill_points INTEGER NOT NULL DEFAULT 3,
  attributes JSONB NOT NULL DEFAULT '{"focus": 10, "consistency": 10, "speed": 10, "planning": 10, "impact": 10}',
  masteries JSONB NOT NULL DEFAULT '{"work": 0, "health": 0, "home": 0, "admin": 0, "learning": 0, "finance": 0, "kids": 0}',
  unlocked_skills TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id)
);

-- ============================================
-- QUESTS
-- ============================================

-- Quests table
CREATE TABLE quests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL DEFAULT 'work',
  duration INTEGER NOT NULL DEFAULT 30,
  difficulty INTEGER NOT NULL DEFAULT 2 CHECK (difficulty >= 1 AND difficulty <= 5),
  return_score INTEGER NOT NULL DEFAULT 3 CHECK (return_score >= 1 AND return_score <= 5),
  xp INTEGER NOT NULL DEFAULT 150,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  affixes JSONB DEFAULT '[]',
  scheduled_date DATE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Quest completion logs
CREATE TABLE quest_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  quest_id UUID REFERENCES quests(id) ON DELETE SET NULL,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  gold_earned INTEGER NOT NULL DEFAULT 0,
  attributes_gained JSONB DEFAULT '{}',
  buffs_triggered TEXT[] DEFAULT '{}',
  chain_count INTEGER DEFAULT 1,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- GEAR & INVENTORY
-- ============================================

-- Gear definitions (item templates)
CREATE TABLE gear (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  slot VARCHAR(50) NOT NULL,
  rarity VARCHAR(50) NOT NULL DEFAULT 'common',
  effect TEXT NOT NULL,
  stats JSONB DEFAULT '{}',
  tier INTEGER DEFAULT 1,
  is_template BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User inventory (instances of gear)
CREATE TABLE inventory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  gear_id UUID REFERENCES gear(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  slot VARCHAR(50) NOT NULL,
  rarity VARCHAR(50) NOT NULL DEFAULT 'common',
  effect TEXT NOT NULL,
  stats JSONB DEFAULT '{}',
  equipped BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- REGIONS & WORLD
-- ============================================

-- Region definitions
CREATE TABLE regions (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(10) NOT NULL,
  base_modifier TEXT,
  milestones INTEGER[] DEFAULT '{5, 15, 30, 50, 75, 100}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User region progress
CREATE TABLE user_regions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  region_id VARCHAR(50) REFERENCES regions(id) ON DELETE CASCADE,
  level INTEGER NOT NULL DEFAULT 1,
  xp INTEGER NOT NULL DEFAULT 0,
  xp_to_next INTEGER NOT NULL DEFAULT 100,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, region_id)
);

-- ============================================
-- SKILLS
-- ============================================

-- Skill definitions
CREATE TABLE skills (
  id VARCHAR(100) PRIMARY KEY,
  tree_id VARCHAR(100) NOT NULL,
  class VARCHAR(50) NOT NULL,
  name VARCHAR(100) NOT NULL,
  tier INTEGER NOT NULL DEFAULT 1,
  cost INTEGER NOT NULL DEFAULT 1,
  effect TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User unlocked skills
CREATE TABLE user_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_id VARCHAR(100) REFERENCES skills(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, skill_id)
);

-- ============================================
-- STATUS EFFECTS
-- ============================================

-- Active buffs and debuffs
CREATE TABLE status_effects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  effect_type VARCHAR(50) NOT NULL,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(10),
  effect TEXT,
  is_buff BOOLEAN DEFAULT true,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- RIFTS & BOSSES
-- ============================================

-- Rift scores
CREATE TABLE rift_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  score INTEGER NOT NULL DEFAULT 0,
  quests_completed INTEGER NOT NULL DEFAULT 0,
  time_remaining INTEGER NOT NULL DEFAULT 0,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  gold_earned INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Boss battles
CREATE TABLE boss_battles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  boss_id VARCHAR(100) NOT NULL,
  boss_name VARCHAR(100) NOT NULL,
  boss_hp INTEGER NOT NULL,
  damage_dealt INTEGER NOT NULL DEFAULT 0,
  victory BOOLEAN DEFAULT false,
  xp_earned INTEGER DEFAULT 0,
  gold_earned INTEGER DEFAULT 0,
  loot_dropped JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- SEASONS
-- ============================================

-- Season definitions
CREATE TABLE seasons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  number INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  modifier TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- STATISTICS
-- ============================================

-- User statistics
CREATE TABLE user_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  total_quests_completed INTEGER DEFAULT 0,
  total_xp_earned INTEGER DEFAULT 0,
  total_gold_earned INTEGER DEFAULT 0,
  highest_streak INTEGER DEFAULT 0,
  bosses_defeated INTEGER DEFAULT 0,
  rifts_completed INTEGER DEFAULT 0,
  highest_rift_score INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quest_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE status_effects ENABLE ROW LEVEL SECURITY;
ALTER TABLE rift_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE boss_battles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Users can only access their own data
CREATE POLICY "Users can view own character" ON characters FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own character" ON characters FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own character" ON characters FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own quests" ON quests FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own quests" ON quests FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own quests" ON quests FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own quests" ON quests FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own quest logs" ON quest_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own quest logs" ON quest_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own inventory" ON inventory FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own inventory" ON inventory FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own inventory" ON inventory FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own inventory" ON inventory FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own regions" ON user_regions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own regions" ON user_regions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own regions" ON user_regions FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own skills" ON user_skills FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own skills" ON user_skills FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own status effects" ON status_effects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own status effects" ON status_effects FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own status effects" ON status_effects FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own rift scores" ON rift_scores FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own rift scores" ON rift_scores FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own boss battles" ON boss_battles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own boss battles" ON boss_battles FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own stats" ON user_stats FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own stats" ON user_stats FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own stats" ON user_stats FOR UPDATE USING (auth.uid() = user_id);

-- Public read access for reference tables
CREATE POLICY "Anyone can view gear templates" ON gear FOR SELECT USING (is_template = true);
CREATE POLICY "Anyone can view regions" ON regions FOR SELECT USING (true);
CREATE POLICY "Anyone can view skills" ON skills FOR SELECT USING (true);
CREATE POLICY "Anyone can view active seasons" ON seasons FOR SELECT USING (is_active = true);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_quests_user_status ON quests(user_id, status);
CREATE INDEX idx_quests_user_date ON quests(user_id, scheduled_date);
CREATE INDEX idx_quest_logs_user ON quest_logs(user_id);
CREATE INDEX idx_inventory_user ON inventory(user_id);
CREATE INDEX idx_inventory_user_equipped ON inventory(user_id, equipped);
CREATE INDEX idx_user_regions_user ON user_regions(user_id);
CREATE INDEX idx_status_effects_user_expires ON status_effects(user_id, expires_at);
CREATE INDEX idx_rift_scores_user ON rift_scores(user_id);
CREATE INDEX idx_boss_battles_user ON boss_battles(user_id);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_characters_updated_at BEFORE UPDATE ON characters
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quests_updated_at BEFORE UPDATE ON quests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_regions_updated_at BEFORE UPDATE ON user_regions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_stats_updated_at BEFORE UPDATE ON user_stats
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create initial character and stats for new users
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Create character
  INSERT INTO characters (user_id, name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'name', 'Hero'));
  
  -- Create stats
  INSERT INTO user_stats (user_id)
  VALUES (NEW.id);
  
  -- Create initial region progress
  INSERT INTO user_regions (user_id, region_id)
  SELECT NEW.id, id FROM regions;
  
  RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================
-- SEED DATA
-- ============================================

-- Insert regions
INSERT INTO regions (id, name, icon, base_modifier) VALUES
  ('work', 'Work Realm', '⚔️', '+15% Impact XP'),
  ('health', 'Health Realm', '❤️', 'Streak bonuses doubled'),
  ('home', 'Home Realm', '🏠', 'Micro quests +5 XP'),
  ('admin', 'Admin Realm', '📜', 'Planning buffs extended'),
  ('learning', 'Learning Realm', '📚', '+20% Mastery gains'),
  ('finance', 'Finance Realm', '💰', 'Gold drops +25%'),
  ('kids', 'Kids Realm', '👶', 'Family buffs stack');

-- Insert starter gear templates
INSERT INTO gear (name, slot, rarity, effect, stats, is_template) VALUES
  ('Apprentice Blade', 'weapon', 'common', '+5% XP', '{"impact": 2}', true),
  ('Novice Hood', 'helm', 'common', '+3% Focus time', '{"focus": 2}', true),
  ('Basic Vest', 'chest', 'common', '+5 Gold per task', '{"consistency": 2}', true),
  ('Simple Band', 'ring', 'common', '+2% chain bonus', '{"speed": 1}', true),
  ('Copper Pendant', 'amulet', 'common', 'Buff duration +5%', '{"planning": 2}', true),
  ('Lucky Charm', 'trinket', 'common', '+1% loot chance', '{}', true);

-- Insert legendary gear templates
INSERT INTO gear (name, slot, rarity, effect, stats, is_template) VALUES
  ('Momentum Blade', 'weapon', 'legendary', 'Chain x3 grants +25% XP on next quest', '{"impact": 5, "speed": 3}', true),
  ('Ring of Iron Focus', 'ring', 'legendary', 'Focus timer grants extended buff duration', '{"focus": 8}', true),
  ('Guardian Mantle', 'chest', 'legendary', 'Streaks above 10 cannot reset below 3', '{"consistency": 6, "planning": 2}', true),
  ('Chrono Compass', 'trinket', 'legendary', 'Tasks completed early give stacking Precision', '{"planning": 7, "speed": 1}', true),
  ('Mastermind Helm', 'helm', 'legendary', 'Return 4+ triggers double XP 10% of the time', '{"impact": 6, "focus": 2}', true);

-- Insert current season
INSERT INTO seasons (number, name, modifier, start_date, end_date, is_active) VALUES
  (3, 'Rise of Discipline', 'All streaks grant +20% bonus XP', CURRENT_DATE - INTERVAL '43 days', CURRENT_DATE + INTERVAL '47 days', true);

-- ============================================
-- DONE!
-- ============================================
-- Your database is now set up for Quest Forge RPG Task Manager
-- Next steps:
-- 1. Copy your Supabase URL and anon key to .env.local
-- 2. Enable Email Auth in Supabase Dashboard > Authentication
-- 3. Run `npm run dev` to start the app
