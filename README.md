# Quest Forge: RPG Task Manager

Transform your daily tasks into an epic RPG adventure with infinite Diablo 2-style progression.

![Quest Forge](https://img.shields.io/badge/version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)

## Features

### Core Gameplay
- **Quest System**: Turn tasks into quests with difficulty tiers, XP rewards, and affixes
- **Character Classes**: Strategist, Builder, Executor, Guardian - each with unique playstyles
- **Infinite Progression**: Level 1-100, then Paragon levels with no cap
- **World Tiers**: Normal → Nightmare → Hell → Inferno → Torment (infinite scaling)

### Combat & Challenges
- **Rift Mode**: 10-minute timed challenges - clear as many micro-quests as possible
- **Weekly Bosses**: Face themed bosses based on your task completion patterns
- **Region Bosses**: Domain-specific challenges for each life area

### Progression Systems
- **Skill Trees**: 3 branches per class with 5 tiers of skills each
- **Attributes**: Focus, Consistency, Speed, Planning, Impact
- **Masteries**: Permanent domain expertise that persists through resets
- **Ascension**: Prestige system - reset for permanent bonuses

### Loot & Gear
- **6 Rarity Tiers**: Common → Magic → Rare → Epic → Legendary → Mythic
- **6 Gear Slots**: Helm, Chest, Weapon, Ring, Amulet, Trinket
- **Unique Effects**: Gear that fundamentally changes gameplay

### Seasons
- Quarterly resets with new modifiers and exclusive rewards
- Season-specific challenges and leaderboards
- Cosmetic unlocks that persist forever

## Tech Stack

- **Frontend**: Next.js 14, React 18, Framer Motion
- **State Management**: Zustand with persistence
- **Backend**: Supabase (PostgreSQL, Auth, RLS)
- **Styling**: CSS-in-JS with CSS Variables
- **Icons**: Lucide React
- **Deployment**: Vercel

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/rpg-task-manager.git
cd rpg-task-manager
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `supabase-schema.sql`
3. Go to Settings > API and copy your project URL and anon key

### 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/rpg-task-manager)

### Manual Deploy

1. Push your code to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/new)
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

## Project Structure

```
rpg-task-manager/
├── src/
│   ├── app/
│   │   ├── layout.js      # Root layout
│   │   └── page.js        # Main app component
│   ├── components/        # Reusable components
│   ├── lib/
│   │   ├── supabase.js    # Supabase client & helpers
│   │   └── gameData.js    # Game constants & calculations
│   ├── store/
│   │   └── gameStore.js   # Zustand state management
│   └── styles/
│       └── globals.css    # Global styles & CSS variables
├── public/                # Static assets
├── supabase-schema.sql    # Database schema
├── .env.example           # Environment template
├── vercel.json            # Vercel configuration
└── package.json
```

## Game Mechanics

### XP Calculation

```javascript
xp = baseXP 
  × (1 + difficulty × 0.15)
  × tierMultiplier
  × (1 + streak × 0.02)
  × (1 + chainBonus × 0.1)
  × classModifier
  × 1.1^(returnScore - 3)
```

### Difficulty Tiers

| Tier | XP Multiplier | Features |
|------|---------------|----------|
| Normal | 1.0× | Baseline |
| Nightmare | 1.2× | Overdue debuffs |
| Hell | 1.5× | Task affixes |
| Inferno | 1.8× | Boss scaling |
| Torment I+ | 2.0×+ | Afflictions, infinite scaling |

### Classes

| Class | Focus | Bonus | Penalty |
|-------|-------|-------|---------|
| Strategist | High-impact tasks | +25% XP on Return 4+ | Streak penalty on high-value misses |
| Builder | Volume | Chain multipliers | Chaos debuff on micro-task backlog |
| Executor | Planning accuracy | Precision buffs | Time drift penalties |
| Guardian | Consistency | Streak bonuses | Heavy recovery debuffs |

## Demo Mode

The app works without Supabase configuration using local storage. Perfect for trying it out before setting up a database.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

MIT License - see LICENSE file for details.

## Acknowledgments

- Inspired by Diablo 2's progression systems
- Built with the Zealous Preacher dark UI aesthetic
- Icons from [Lucide](https://lucide.dev)

---

**Ready to forge your destiny?** ⚔️
