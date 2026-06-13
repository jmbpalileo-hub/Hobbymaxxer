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
