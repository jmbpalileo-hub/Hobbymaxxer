import { supabase } from './supabase';
import type { Badge } from '../types';

type BadgeEvent = 'quiz_complete' | 'first_save' | 'first_start' | 'hobby_count';

export async function checkAndAwardBadges(
  userId: string,
  event: BadgeEvent,
  savedCount?: number
): Promise<Badge[]> {
  const [{ data: badges }, { data: earned }] = await Promise.all([
    supabase.from('badges').select('*'),
    supabase.from('user_badges').select('badge_id').eq('user_id', userId),
  ]);

  if (!badges) return [];

  const earnedIds = new Set(earned?.map((e) => e.badge_id) ?? []);

  const toAward = badges.filter((badge) => {
    if (earnedIds.has(badge.id)) return false;
    if (badge.trigger_type !== event) return false;
    if (event === 'hobby_count') return (savedCount ?? 0) >= badge.trigger_value;
    return true;
  });

  if (toAward.length === 0) return [];

  await supabase.from('user_badges').insert(
    toAward.map((b) => ({ user_id: userId, badge_id: b.id }))
  );

  return toAward as Badge[];
}
