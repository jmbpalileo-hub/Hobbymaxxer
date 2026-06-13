import type { Category, Hobby, Badge } from '../types';

export const MOCK_CATEGORIES: Category[] = [
  { id: 'cat-outdoor',  name: 'Outdoor & Active',        icon: 'TreePine', color: '#10B981' },
  { id: 'cat-creative', name: 'Creative & Artistic',      icon: 'Palette',  color: '#8B5CF6' },
  { id: 'cat-music',    name: 'Music',                    icon: 'Music',    color: '#F59E0B' },
  { id: 'cat-food',     name: 'Food & Drink',             icon: 'ChefHat',  color: '#EF4444' },
  { id: 'cat-tech',     name: 'Tech & Making',            icon: 'Cpu',      color: '#3B82F6' },
  { id: 'cat-wellness', name: 'Mindfulness & Wellness',   icon: 'Heart',    color: '#EC4899' },
];

const h = (
  id: string,
  name: string,
  slug: string,
  category_id: string,
  description: string,
  barrier_level: number,
  cost_min: number,
  cost_max: number,
  time_min: number,
  time_max: number,
  flags: {
    is_solo?: boolean; is_social?: boolean;
    is_indoor?: boolean; is_outdoor?: boolean;
    is_physical?: boolean; is_creative?: boolean; is_analytical?: boolean;
  }
): Hobby => {
  const cat = MOCK_CATEGORIES.find((c) => c.id === category_id);
  return {
    id,
    name,
    slug,
    category_id,
    description,
    barrier_level,
    cost_min,
    cost_max,
    time_min,
    time_max,
    is_solo:       flags.is_solo       ?? false,
    is_social:     flags.is_social     ?? false,
    is_indoor:     flags.is_indoor     ?? false,
    is_outdoor:    flags.is_outdoor    ?? false,
    is_physical:   flags.is_physical   ?? false,
    is_creative:   flags.is_creative   ?? false,
    is_analytical: flags.is_analytical ?? false,
    guide_content: null,
    affiliate_links: null,
    is_published: true,
    category: cat,
  };
};

export const MOCK_HOBBIES: Hobby[] = [
  // ── Outdoor & Active ──────────────────────────────────────────────────────
  h('hobby-rock-climbing', 'Rock Climbing', 'rock-climbing', 'cat-outdoor',
    'Scale walls at Kangaroo Point or indoor gyms like Rocksports. Great for building strength and problem-solving skills.',
    3, 40, 120, 2, 5, { is_social: true, is_indoor: true, is_outdoor: true, is_physical: true }),

  h('hobby-surfing', 'Surfing', 'surfing', 'cat-outdoor',
    'Catch waves at Snapper Rocks or learn the basics at beginner-friendly beaches along the Gold Coast.',
    3, 30, 80, 3, 6, { is_solo: true, is_social: true, is_outdoor: true, is_physical: true }),

  h('hobby-trail-running', 'Trail Running', 'trail-running', 'cat-outdoor',
    "Explore Brisbane's D'Aguilar National Park and Mt Coot-tha trails. Free, meditative, and stunning scenery.",
    2, 10, 40, 2, 5, { is_solo: true, is_outdoor: true, is_physical: true }),

  h('hobby-sup', 'Stand-Up Paddleboarding', 'stand-up-paddleboarding', 'cat-outdoor',
    'Glide along the Brisbane River or Moreton Bay. Great core workout and relaxing way to see the city from the water.',
    2, 30, 80, 1, 3, { is_solo: true, is_social: true, is_outdoor: true, is_physical: true }),

  // ── Creative & Artistic ───────────────────────────────────────────────────
  h('hobby-watercolour', 'Watercolour Painting', 'watercolour-painting', 'cat-creative',
    "A meditative and expressive medium with a low cost of entry. Paint Brisbane's landscapes, street scenes, or still life.",
    1, 20, 60, 1, 3, { is_solo: true, is_indoor: true, is_creative: true }),

  h('hobby-pottery', 'Pottery & Ceramics', 'pottery-ceramics', 'cat-creative',
    'Get your hands dirty at Brisbane studios like Fired Up Pottery. A therapeutic and tactile creative outlet.',
    2, 60, 150, 2, 4, { is_social: true, is_indoor: true, is_creative: true }),

  h('hobby-photography', 'Photography', 'photography', 'cat-creative',
    "Brisbane's streets, nature, and light are a photographer's dream. Shoot on your phone or invest in a mirrorless camera.",
    2, 0, 200, 2, 5, { is_solo: true, is_social: true, is_indoor: true, is_outdoor: true, is_creative: true }),

  h('hobby-sketching', 'Sketching & Drawing', 'sketching-drawing', 'cat-creative',
    'The most accessible creative hobby. All you need is a sketchbook and pencil. Join life drawing classes in West End.',
    1, 10, 30, 1, 3, { is_solo: true, is_social: true, is_indoor: true, is_creative: true }),

  // ── Music ─────────────────────────────────────────────────────────────────
  h('hobby-guitar', 'Acoustic Guitar', 'acoustic-guitar', 'cat-music',
    "One of the most rewarding skills you can learn. Start with chords on YouTube or find a tutor in Brisbane's music scene.",
    2, 20, 80, 2, 5, { is_solo: true, is_social: true, is_indoor: true, is_creative: true, is_analytical: true }),

  h('hobby-ukulele', 'Ukulele', 'ukulele', 'cat-music',
    'Four strings, a cheerful sound, and beginner-friendly chords. Perfect for adults who want to make music fast.',
    1, 15, 50, 1, 3, { is_solo: true, is_social: true, is_indoor: true, is_creative: true }),

  h('hobby-singing', 'Singing & Voice', 'singing-voice', 'cat-music',
    'Develop your voice with lessons at Brisbane singing schools or community choirs. Suitable for complete beginners.',
    2, 60, 150, 2, 4, { is_social: true, is_indoor: true, is_creative: true }),

  h('hobby-production', 'Music Production', 'music-production', 'cat-music',
    'Create beats and tracks using free DAWs like GarageBand or Audacity. A deeply technical and creative pursuit.',
    3, 0, 100, 3, 8, { is_solo: true, is_indoor: true, is_creative: true, is_analytical: true }),

  // ── Food & Drink ──────────────────────────────────────────────────────────
  h('hobby-brewing', 'Home Brewing', 'home-brewing', 'cat-food',
    "Brew your own beer, cider, or kombucha at home. Brisbane's craft beer scene is a great source of inspiration.",
    2, 40, 100, 2, 4, { is_solo: true, is_indoor: true, is_creative: true, is_analytical: true }),

  h('hobby-sourdough', 'Sourdough Baking', 'sourdough-baking', 'cat-food',
    'Grow a starter, perfect your crust, and fill your home with incredible smells. Endlessly satisfying and delicious.',
    1, 10, 30, 2, 4, { is_solo: true, is_indoor: true, is_creative: true, is_analytical: true }),

  h('hobby-japanese-cooking', 'Japanese Cooking', 'japanese-cooking', 'cat-food',
    'Learn ramen, sushi, and izakaya staples. Brisbane has great Japanese grocery stores and cooking class studios.',
    2, 50, 120, 2, 4, { is_social: true, is_indoor: true, is_creative: true, is_analytical: true }),

  h('hobby-coffee', 'Coffee Roasting', 'coffee-roasting', 'cat-food',
    "Take your coffee obsession to the next level. Brisbane's specialty coffee culture makes this a natural fit.",
    3, 80, 200, 2, 4, { is_solo: true, is_indoor: true, is_analytical: true }),

  // ── Tech & Making ─────────────────────────────────────────────────────────
  h('hobby-3d-printing', '3D Printing', '3d-printing', 'cat-tech',
    'Design and print almost anything at home. Entry-level printers start under $300 and the community is incredibly helpful.',
    3, 30, 150, 2, 5, { is_solo: true, is_indoor: true, is_creative: true, is_analytical: true }),

  h('hobby-arduino', 'Arduino & Electronics', 'arduino-electronics', 'cat-tech',
    'Build gadgets, sensors, and automations with cheap microcontrollers. Perfect for analytical minds who like to tinker.',
    4, 20, 80, 3, 6, { is_solo: true, is_indoor: true, is_analytical: true }),

  h('hobby-webdev', 'Web Development', 'web-development', 'cat-tech',
    "Learn HTML, CSS, and JavaScript with free resources. Build real projects and join Brisbane's thriving tech community.",
    3, 0, 30, 4, 10, { is_solo: true, is_indoor: true, is_creative: true, is_analytical: true }),

  h('hobby-woodworking', 'Woodworking', 'woodworking', 'cat-tech',
    "Craft furniture, art, and objects from timber. Brisbane's maker spaces like Fab Lab offer tools and community.",
    3, 50, 150, 3, 6, { is_solo: true, is_indoor: true, is_physical: true, is_creative: true }),

  // ── Mindfulness & Wellness ────────────────────────────────────────────────
  h('hobby-yoga', 'Yoga', 'yoga', 'cat-wellness',
    'Improve flexibility, strength, and focus. Brisbane has dozens of studios, from Bikram to Yin, plus free outdoor classes.',
    1, 20, 120, 2, 4, { is_solo: true, is_social: true, is_indoor: true, is_outdoor: true, is_physical: true }),

  h('hobby-meditation', 'Meditation', 'meditation', 'cat-wellness',
    'Practise mindfulness with guided sessions or silent sits. Brisbane has active Buddhist centres offering free classes.',
    1, 0, 20, 1, 3, { is_solo: true, is_indoor: true, is_analytical: true }),

  h('hobby-journaling', 'Journaling', 'journaling', 'cat-wellness',
    'Process thoughts, set goals, and develop self-awareness. Requires nothing more than a notebook and 20 minutes a day.',
    1, 5, 20, 1, 2, { is_solo: true, is_indoor: true, is_creative: true, is_analytical: true }),

  h('hobby-breathwork', 'Breathwork', 'breathwork', 'cat-wellness',
    'Learn pranayama, Wim Hof, or holotropic techniques. Brisbane has active breathwork facilitators and free group sessions.',
    1, 0, 40, 1, 2, { is_solo: true, is_social: true, is_indoor: true, is_outdoor: true, is_analytical: true }),
];

export const MOCK_BADGES: Badge[] = [
  { id: 'badge-quiz',     name: 'Quiz Explorer',  description: 'Completed the hobby matcher quiz for the first time.', icon: 'Trophy',   color: '#F59E0B', trigger_type: 'quiz_complete', trigger_value: 1 },
  { id: 'badge-save',     name: 'Hobby Saver',    description: 'Saved your very first hobby.',                          icon: 'Bookmark', color: '#4F46E5', trigger_type: 'first_save',    trigger_value: 1 },
  { id: 'badge-start',    name: 'Getting Started', description: "Marked your first hobby as Started. Let's go!",       icon: 'Zap',      color: '#10B981', trigger_type: 'first_start',   trigger_value: 1 },
  { id: 'badge-curious',  name: 'Curious Mind',   description: "Saved 3 hobbies — you're exploring your options.",     icon: 'Brain',    color: '#8B5CF6', trigger_type: 'hobby_count',   trigger_value: 3 },
  { id: 'badge-maxxer',   name: 'Hobbymaxxer',    description: "Saved 5 hobbies. You're officially a Hobbymaxxer.",    icon: 'Award',    color: '#EC4899', trigger_type: 'hobby_count',   trigger_value: 5 },
];
