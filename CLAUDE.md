# CLAUDE.md — Hobbymaxxer MVP

> This file is the source of truth for all development decisions.
> Read it fully before writing any code. Follow it strictly.

---

## 1. Project Overview

**Hobbymaxxer** is a mobile-first hobby discovery app targeting Brisbane residents.
The core job: take a user from "I don't know what hobby to try" to "I know exactly where to start locally" in under 5 minutes.

**MVP Goal:** A testable mobile app (iOS + Android via Expo) with working auth, hobby discovery quiz, hobby guide pages, local venue integration, and a personal dashboard. No community features in this version.

---

## 2. Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | React Native + Expo SDK 51 | Use Expo Router v3 for file-based navigation |
| Language | TypeScript | Strict mode enabled. No `any` types. |
| Auth | Supabase Auth | Google OAuth via `expo-auth-session` |
| Database | Supabase (PostgreSQL) | Use the Supabase JS client v2 |
| Backend Logic | Supabase Edge Functions | For Claude API calls only |
| Venue Data | Google Places API (New) | Text Search + Place Details endpoints |
| AI Content | Anthropic Claude API | `claude-sonnet-4-6` model via edge function |
| State | Zustand | Lightweight, no boilerplate |
| Styling | NativeWind v4 | Tailwind-style classes for React Native |
| Icons | `lucide-react-native` | Consistent icon set |
| Storage | `expo-secure-store` | For tokens. Never use AsyncStorage for auth. |
| Analytics | PostHog React Native | Track quiz completion, screen views, guide opens |

---

## 3. Install Commands

```bash
npx create-expo-app hobbymaxxer --template blank-typescript
cd hobbymaxxer

# Core
npx expo install expo-router expo-linking expo-constants expo-status-bar
npx expo install react-native-safe-area-context react-native-screens

# Auth
npx expo install expo-auth-session expo-web-browser expo-secure-store expo-crypto

# Supabase
npm install @supabase/supabase-js

# State & UI
npm install zustand
npm install nativewind
npm install --save-dev tailwindcss

# Icons
npm install lucide-react-native
npx expo install react-native-svg

# Analytics
npm install posthog-react-native
npx expo install expo-file-system

# Utilities
npm install date-fns
```

---

## 4. Environment Variables

Create `.env.local` in project root. Never commit this file.

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
EXPO_PUBLIC_GOOGLE_PLACES_API_KEY=your_google_places_key
EXPO_PUBLIC_POSTHOG_KEY=your_posthog_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key  # edge functions only
ANTHROPIC_API_KEY=your_anthropic_key              # edge functions only
```

All `EXPO_PUBLIC_` variables are safe for client. The others are server-side only and must only live in Supabase Edge Function secrets.

---

## 5. Project File Structure

```
hobbymaxxer/
├── app/                          # Expo Router pages
│   ├── (auth)/
│   │   └── login.tsx             # Google SSO screen
│   ├── (tabs)/
│   │   ├── _layout.tsx           # Bottom tab navigator
│   │   ├── index.tsx             # Discover tab (home)
│   │   ├── quiz.tsx              # Hobby matcher quiz
│   │   ├── dashboard.tsx         # Personal dashboard
│   │   └── explore.tsx           # Browse all hobbies
│   ├── hobby/
│   │   └── [id].tsx              # Hobby detail + guide page
│   ├── venue/
│   │   └── [id].tsx              # Venue detail page
│   ├── _layout.tsx               # Root layout + auth guard
│   └── +not-found.tsx
├── components/
│   ├── ui/                       # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Tag.tsx
│   │   └── ScreenHeader.tsx
│   ├── hobby/
│   │   ├── HobbyCard.tsx         # Hobby list item
│   │   ├── HobbyGuide.tsx        # Guide content renderer
│   │   └── HobbyFilter.tsx       # Sort/filter bar
│   ├── quiz/
│   │   ├── QuizCard.tsx          # Single question card
│   │   ├── QuizProgress.tsx      # Step indicator
│   │   └── QuizResult.tsx        # Result card
│   ├── venue/
│   │   └── VenueCard.tsx         # Venue list item with rating
│   └── dashboard/
│       ├── SavedHobbyCard.tsx
│       └── BadgeDisplay.tsx
├── lib/
│   ├── supabase.ts               # Supabase client init
│   ├── auth.ts                   # Auth helpers
│   ├── places.ts                 # Google Places API wrapper
│   └── posthog.ts                # Analytics init
├── stores/
│   ├── authStore.ts              # User session state
│   ├── quizStore.ts              # Quiz answers + results
│   └── hobbyStore.ts             # Saved hobbies, filters
├── types/
│   └── index.ts                  # All shared TypeScript types
├── constants/
│   ├── colors.ts                 # Design tokens
│   └── quiz.ts                   # Quiz questions + mapping logic
├── supabase/
│   ├── migrations/               # SQL migration files
│   └── functions/
│       └── generate-guide/       # Edge function for Claude API
├── assets/
│   └── images/
├── tailwind.config.js
├── app.json
└── CLAUDE.md                     # This file
```

---

## 6. Design System

### Color Tokens (`constants/colors.ts`)

```typescript
export const Colors = {
  brand: {
    primary:   '#4F46E5',  // Indigo — primary actions, active states
    dark:      '#312E81',  // Deep indigo — headings
    light:     '#EEF2FF',  // Indigo tint — backgrounds, chips
    accent:    '#10B981',  // Emerald — success, badges, positive tags
    accentLight: '#D1FAE5',
  },
  neutral: {
    50:  '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    400: '#94A3B8',
    600: '#475569',
    800: '#1E293B',
    900: '#0F172A',
  },
  status: {
    warn:    '#F59E0B',
    warnBg:  '#FEF3C7',
    danger:  '#EF4444',
    dangerBg:'#FEE2E2',
  },
  white: '#FFFFFF',
  black: '#000000',
};
```

### Typography

- **Display/Headings:** System font bold, sizes 28/22/18/16
- **Body:** System font regular, size 15
- **Caption:** System font, size 13, neutral 400
- **All text:** Left-aligned by default. Center only for empty states and onboarding.

### Spacing

Use multiples of 4. Standard screen padding: `px-5` (20px). Card padding: `p-4` (16px). Section gaps: `gap-3` or `gap-4`.

### Corner Radius

Cards: `rounded-2xl`. Buttons: `rounded-xl`. Tags/chips: `rounded-full`. Inputs: `rounded-xl`.

---

## 7. Database Schema

Run these migrations in order via Supabase dashboard or CLI.

```sql
-- Migration 001: Core tables

-- Hobby categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  icon TEXT NOT NULL,           -- lucide icon name string
  color TEXT NOT NULL,          -- hex color for category
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Hobbies
CREATE TABLE hobbies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category_id UUID REFERENCES categories(id),
  description TEXT NOT NULL,
  barrier_level INT CHECK (barrier_level BETWEEN 1 AND 5),  -- 1=easiest
  cost_min INT NOT NULL,         -- AUD per month estimate
  cost_max INT NOT NULL,
  time_min INT NOT NULL,         -- hours per week minimum
  time_max INT NOT NULL,
  is_solo BOOLEAN DEFAULT false,
  is_social BOOLEAN DEFAULT false,
  is_indoor BOOLEAN DEFAULT false,
  is_outdoor BOOLEAN DEFAULT false,
  is_physical BOOLEAN DEFAULT false,
  is_creative BOOLEAN DEFAULT false,
  is_analytical BOOLEAN DEFAULT false,
  guide_content JSONB,           -- structured guide (see guide schema below)
  affiliate_links JSONB,         -- array of {label, url, description}
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Venues (sourced from Google Places + manual)
CREATE TABLE venues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  google_place_id TEXT UNIQUE,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  suburb TEXT,
  lat FLOAT,
  lng FLOAT,
  phone TEXT,
  website TEXT,
  google_rating FLOAT,
  google_review_count INT,
  price_level INT,               -- Google's 0-4 scale
  hours JSONB,                   -- Google opening hours
  photo_reference TEXT,          -- Google photo reference
  is_verified BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Hobby <> Venue junction
CREATE TABLE hobby_venues (
  hobby_id UUID REFERENCES hobbies(id) ON DELETE CASCADE,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE,
  note TEXT,                     -- e.g. "Beginner classes available"
  PRIMARY KEY (hobby_id, venue_id)
);

-- Users (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  quiz_results JSONB,            -- last quiz answers + matched hobby IDs
  onboarding_complete BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- User saved hobbies
CREATE TABLE saved_hobbies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  hobby_id UUID REFERENCES hobbies(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'saved' CHECK (status IN ('saved', 'started', 'active')),
  started_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, hobby_id)
);

-- Achievement badges
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,            -- lucide icon name
  color TEXT NOT NULL,
  trigger_type TEXT NOT NULL,    -- 'quiz_complete', 'first_save', 'first_start', 'hobby_count'
  trigger_value INT DEFAULT 1    -- e.g. hobby_count = 5
);

-- User earned badges
CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id UUID REFERENCES badges(id),
  earned_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, badge_id)
);

-- RLS Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_hobbies ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can read own saved hobbies" ON saved_hobbies FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can read own badges" ON user_badges FOR SELECT USING (auth.uid() = user_id);

-- Public read for hobby content
CREATE POLICY "Anyone can read published hobbies" ON hobbies FOR SELECT USING (is_published = true);
CREATE POLICY "Anyone can read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Anyone can read venues" ON venues FOR SELECT USING (true);
CREATE POLICY "Anyone can read hobby_venues" ON hobby_venues FOR SELECT USING (true);
CREATE POLICY "Anyone can read badges" ON badges FOR SELECT USING (true);
```

### Guide Content JSON Schema

```json
{
  "intro": "One paragraph overview of the hobby",
  "sections": [
    {
      "title": "Getting Started",
      "body": "Markdown content for this section"
    },
    {
      "title": "What You'll Need",
      "body": "Gear list and estimated costs"
    },
    {
      "title": "Brisbane-Specific Tips",
      "body": "Local knowledge, best seasons, community notes"
    },
    {
      "title": "Your First Week",
      "body": "Practical day-by-day or step-by-step starter plan"
    }
  ],
  "cost_breakdown": [
    { "item": "Beginner guitar", "cost_aud": 150, "note": "Second-hand Gumtree option" }
  ],
  "resources": [
    { "label": "Brisbane Guitar Society", "url": "https://..." }
  ]
}
```

---

## 8. Quiz Logic (`constants/quiz.ts`)

### Questions (6 total — keep it short)

```typescript
export const QUIZ_QUESTIONS = [
  {
    id: 'budget',
    question: 'What\'s your monthly hobby budget?',
    options: [
      { label: 'Under $20', value: 'free', icon: 'Coins' },
      { label: '$20 – $100', value: 'low', icon: 'Wallet' },
      { label: '$100+', value: 'open', icon: 'CreditCard' },
    ]
  },
  {
    id: 'time',
    question: 'How much time can you commit weekly?',
    options: [
      { label: 'Under 2 hours', value: 'casual', icon: 'Clock' },
      { label: '2 – 5 hours', value: 'moderate', icon: 'Timer' },
      { label: '5+ hours', value: 'committed', icon: 'Flame' },
    ]
  },
  {
    id: 'type',
    question: 'What kind of activity appeals to you?',
    options: [
      { label: 'Physical / Active', value: 'physical', icon: 'Dumbbell' },
      { label: 'Creative / Artistic', value: 'creative', icon: 'Palette' },
      { label: 'Analytical / Technical', value: 'analytical', icon: 'Brain' },
      { label: 'Mix of anything', value: 'mixed', icon: 'Shuffle' },
    ]
  },
  {
    id: 'social',
    question: 'How do you prefer to spend your hobby time?',
    options: [
      { label: 'Solo — just me', value: 'solo', icon: 'User' },
      { label: 'Small group (2–5)', value: 'small', icon: 'Users' },
      { label: 'Open community', value: 'community', icon: 'Globe' },
    ]
  },
  {
    id: 'setting',
    question: 'Where do you prefer to be?',
    options: [
      { label: 'Indoors', value: 'indoor', icon: 'Home' },
      { label: 'Outdoors', value: 'outdoor', icon: 'TreePine' },
      { label: 'Either is fine', value: 'both', icon: 'ArrowLeftRight' },
    ]
  },
  {
    id: 'learning',
    question: 'How do you prefer to learn?',
    options: [
      { label: 'Self-taught / YouTube', value: 'self', icon: 'BookOpen' },
      { label: 'With an instructor', value: 'instructor', icon: 'GraduationCap' },
      { label: 'With peers / group', value: 'peer', icon: 'HandshakeIcon' },
    ]
  }
];
```

### Matching Logic

```typescript
export function matchHobbies(answers: QuizAnswers, hobbies: Hobby[]): Hobby[] {
  return hobbies
    .filter(h => h.is_published)
    .map(h => ({ hobby: h, score: scoreHobby(h, answers) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ hobby }) => hobby);
}

function scoreHobby(hobby: Hobby, answers: QuizAnswers): number {
  let score = 0;

  // Budget match
  if (answers.budget === 'free' && hobby.cost_max <= 20) score += 3;
  else if (answers.budget === 'low' && hobby.cost_max <= 100) score += 2;
  else if (answers.budget === 'open') score += 1;

  // Time match
  if (answers.time === 'casual' && hobby.time_min <= 2) score += 3;
  else if (answers.time === 'moderate' && hobby.time_min <= 5) score += 2;
  else if (answers.time === 'committed') score += 1;

  // Activity type
  if (answers.type === 'physical' && hobby.is_physical) score += 3;
  else if (answers.type === 'creative' && hobby.is_creative) score += 3;
  else if (answers.type === 'analytical' && hobby.is_analytical) score += 3;
  else if (answers.type === 'mixed') score += 1;

  // Social preference
  if (answers.social === 'solo' && hobby.is_solo) score += 2;
  else if (answers.social === 'community' && hobby.is_social) score += 2;
  else if (answers.social === 'small') score += 1;

  // Setting
  if (answers.setting === 'indoor' && hobby.is_indoor) score += 2;
  else if (answers.setting === 'outdoor' && hobby.is_outdoor) score += 2;
  else if (answers.setting === 'both') score += 1;

  return score;
}
```

---

## 9. Screen Requirements

### `(auth)/login.tsx` — Login Screen
- Full-screen layout with app logo, tagline, and Google Sign In button
- Call `signInWithGoogle()` from `lib/auth.ts`
- On success: if profile has `onboarding_complete = false`, redirect to `/quiz`. Otherwise redirect to `/(tabs)/`
- No email/password. Google SSO only.

### `(tabs)/index.tsx` — Discover (Home)
- Greeting with user's display name
- Horizontal scroll of hobby categories (icons + label)
- "Continue where you left off" section if user has saved hobbies
- "Top picks for Brisbane" — 6 featured hobby cards
- Filter bar: sort by Cost (low→high) or Barrier (easiest first)
- Each hobby card: name, category tag, cost range, barrier indicator (1–5 dots)

### `(tabs)/quiz.tsx` — Hobby Matcher Quiz
- Step-by-step card UI, one question per screen
- Progress bar at top (e.g. 3/6)
- Option tiles with icon + label (not a dropdown)
- Back button to go to previous question
- Final screen: animated loading state → results list (up to 8 matched hobbies)
- Each result: HobbyCard with a "Save" button
- "Retake quiz" option at bottom of results
- Track: `quiz_started`, `quiz_completed`, `quiz_result_saved` events in PostHog

### `(tabs)/explore.tsx` — Browse All Hobbies
- Search bar (client-side filter on hobby name)
- Category filter chips (horizontal scroll)
- Sort options: Cost, Barrier to Entry, Name A–Z
- Full list of published hobbies as cards
- Empty state if no results match filters

### `(tabs)/dashboard.tsx` — Personal Dashboard
- User avatar + display name header
- Badges row (earned badges highlighted, unearned greyed out)
- "My Hobbies" section — saved hobbies with status (Saved / Started / Active)
- Tap hobby → navigate to `/hobby/[id]`
- Status update: allow user to change status from Saved → Started → Active
- Empty state with CTA to take quiz or explore

### `hobby/[id].tsx` — Hobby Detail Page
- Hero area: hobby name, category, cost range, barrier dots
- Guide content rendered in sections (intro, getting started, what you need, Brisbane tips, first week)
- "Local Venues" section — VenueCard list (Google Places data)
- "Gear & Resources" section — affiliate links rendered as tappable rows
- Sticky bottom bar: "Save Hobby" button (or "Saved ✓" state if already saved)
- On save: trigger badge check

### `venue/[id].tsx` — Venue Detail Page
- Venue name, address, suburb
- Google rating + review count
- Price level indicator
- Opening hours (today highlighted)
- "Get Directions" → opens Apple Maps / Google Maps via deep link
- "Visit Website" if available
- Associated hobbies at this venue (chips)

---

## 10. Key Implementation Details

### Supabase Client (`lib/supabase.ts`)

```typescript
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!,
  {
    auth: {
      storage: ExpoSecureStoreAdapter,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    }
  }
);
```

### Auth Guard (`app/_layout.tsx`)

- On mount, check Supabase session
- If no session → redirect to `/login`
- If session → check `profiles.onboarding_complete`
- Subscribe to `onAuthStateChange` for token refresh

### Google Places Integration (`lib/places.ts`)

Use the **New Places API** (not legacy). Endpoints:
- **Text Search:** `POST https://places.googleapis.com/v1/places:searchText`
- **Place Details:** `GET https://places.googleapis.com/v1/places/{place_id}`

Pass `X-Goog-FieldMask` header to limit fields and reduce cost. Required fields:
```
places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.priceLevel,places.regularOpeningHours,places.photos,places.websiteUri,places.nationalPhoneNumber
```

Cache Place Details results in Supabase `venues` table after first fetch to avoid repeat API calls.

### Edge Function — Guide Generation (`supabase/functions/generate-guide/index.ts`)

Called once during hobby content setup, not on every user request. Accepts `{ hobby_name, category, brisbane_context }` and returns structured guide JSON matching the guide content schema. Saves directly to `hobbies.guide_content`. This is an admin-only operation — protect with service role check.

### Badge Trigger Logic

Run badge checks client-side after any of these events:
- Quiz completed → check `quiz_complete` badge
- First hobby saved → check `first_save` badge
- Hobby status changed to 'started' → check `first_start` badge
- Saved hobby count reaches 3, 5, 10 → check `hobby_count` badges

Insert to `user_badges` via Supabase. Show a toast/modal on new badge earned.

### Filter Logic (Hobby List)

Sort options must map to Supabase query order:
```typescript
// Cost low to high
.order('cost_min', { ascending: true })

// Barrier easiest first  
.order('barrier_level', { ascending: true })

// Name A-Z
.order('name', { ascending: true })
```

---

## 11. TypeScript Types (`types/index.ts`)

```typescript
export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type Hobby = {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  description: string;
  barrier_level: number;
  cost_min: number;
  cost_max: number;
  time_min: number;
  time_max: number;
  is_solo: boolean;
  is_social: boolean;
  is_indoor: boolean;
  is_outdoor: boolean;
  is_physical: boolean;
  is_creative: boolean;
  is_analytical: boolean;
  guide_content: GuideContent | null;
  affiliate_links: AffiliateLink[] | null;
  is_published: boolean;
  category?: Category;
};

export type GuideSection = {
  title: string;
  body: string;
};

export type GuideContent = {
  intro: string;
  sections: GuideSection[];
  cost_breakdown: { item: string; cost_aud: number; note?: string }[];
  resources: { label: string; url: string }[];
};

export type AffiliateLink = {
  label: string;
  url: string;
  description: string;
};

export type Venue = {
  id: string;
  google_place_id: string | null;
  name: string;
  address: string;
  suburb: string | null;
  lat: number | null;
  lng: number | null;
  phone: string | null;
  website: string | null;
  google_rating: number | null;
  google_review_count: number | null;
  price_level: number | null;
  hours: Record<string, string> | null;
  photo_reference: string | null;
  is_verified: boolean;
  is_featured: boolean;
};

export type Profile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  quiz_results: QuizResults | null;
  onboarding_complete: boolean;
};

export type QuizAnswers = {
  budget: 'free' | 'low' | 'open';
  time: 'casual' | 'moderate' | 'committed';
  type: 'physical' | 'creative' | 'analytical' | 'mixed';
  social: 'solo' | 'small' | 'community';
  setting: 'indoor' | 'outdoor' | 'both';
  learning: 'self' | 'instructor' | 'peer';
};

export type QuizResults = {
  answers: QuizAnswers;
  matched_hobby_ids: string[];
  completed_at: string;
};

export type SavedHobby = {
  id: string;
  user_id: string;
  hobby_id: string;
  status: 'saved' | 'started' | 'active';
  started_at: string | null;
  notes: string | null;
  created_at: string;
  hobby?: Hobby;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  trigger_type: string;
  trigger_value: number;
};

export type UserBadge = {
  id: string;
  user_id: string;
  badge_id: string;
  earned_at: string;
  badge?: Badge;
};
```

---

## 12. Seed Data

Create a seed script at `supabase/seed.sql`. Include:

**Categories (6):**
- Outdoor & Active (icon: `TreePine`, color: `#10B981`)
- Creative & Artistic (icon: `Palette`, color: `#8B5CF6`)
- Music (icon: `Music`, color: `#F59E0B`)
- Food & Drink (icon: `ChefHat`, color: `#EF4444`)
- Tech & Making (icon: `Cpu`, color: `#3B82F6`)
- Mindfulness & Wellness (icon: `Heart`, color: `#EC4899`)

**Hobbies (20 minimum):** Include at least 3 per category, all with `is_published = true`, realistic Brisbane cost estimates in AUD, and all boolean flags set correctly.

**Badges (5):**
- Quiz Explorer — completed first quiz (`quiz_complete`, value: 1)
- Hobby Saver — saved first hobby (`first_save`, value: 1)
- Getting Started — marked first hobby as started (`first_start`, value: 1)
- Curious Mind — saved 3 hobbies (`hobby_count`, value: 3)
- Hobbymaxxer — saved 5 hobbies (`hobby_count`, value: 5)

---

## 13. MVP Scope Boundaries

### IN SCOPE — Build This
- Google SSO authentication
- Constraint-based quiz (6 questions, scored matching)
- Hobby list with sort/filter (cost, barrier)
- Hobby detail pages with guide content
- Local venue listing per hobby (Google Places)
- Personal dashboard (saved hobbies, badge display)
- Achievement badges (5 total)
- Affiliate link display in guides
- PostHog event tracking (quiz, saves, guide views)

### OUT OF SCOPE — Do Not Build
- Community forums or discussion boards
- Direct messaging between users
- Local group meetup coordination
- User-generated venue reviews or ratings
- Push notifications
- In-app purchases or payment flows
- Admin dashboard (manage content via Supabase Studio)
- Social sharing features
- Onboarding tutorial beyond quiz
- Offline mode

If a feature is not in the IN SCOPE list above, do not build it, even if it seems like a natural extension.

---

## 14. Testing Checklist (Pre-Submission)

Before the app is considered MVP-ready for TestFlight / Play Store internal testing, verify:

**Auth**
- [ ] Google Sign In completes successfully on physical iOS and Android device
- [ ] Session persists after app is closed and reopened
- [ ] Sign out clears session and returns to login screen

**Quiz**
- [ ] All 6 questions render correctly
- [ ] Back navigation works between questions
- [ ] Results render up to 8 matched hobbies
- [ ] Quiz results are saved to `profiles.quiz_results` in Supabase
- [ ] Retake quiz resets all answers

**Hobby Discovery**
- [ ] Home screen loads categories and hobby cards
- [ ] Sort by cost and barrier to entry both work
- [ ] Category filter on Explore screen works
- [ ] Search filters hobby list in real time

**Hobby Detail**
- [ ] Guide content renders all sections
- [ ] Venues load and display rating + address
- [ ] Affiliate links open in browser
- [ ] Save button updates to saved state

**Dashboard**
- [ ] Saved hobbies appear after saving
- [ ] Status can be changed (Saved → Started → Active)
- [ ] Earned badges display correctly
- [ ] Unearned badges are visually distinct (greyed)

**Performance**
- [ ] No blank screens on slow network (add loading states everywhere)
- [ ] No crashes on empty states (no venues, no saved hobbies, no quiz results)
- [ ] Images load with fallback placeholder

---

## 15. Key Conventions

- **No inline styles.** Use NativeWind classes only.
- **No `any` types.** Use the types defined in `types/index.ts`.
- **No hardcoded strings for UI copy.** Keep copy in component props, not buried in logic.
- **Error handling on every Supabase call.** Log to console in dev, show user-friendly message in UI.
- **Loading states on every async operation.** Use a `loading` boolean in Zustand stores.
- **Separate data fetching from UI.** Fetch in stores or custom hooks, not directly in screen components.
- **One component per file.** No multi-component files except barrel exports (`index.ts`).
- **Commit after each screen is complete and working.** Small, verifiable commits.
