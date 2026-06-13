-- Seed data for Hobbymaxxer MVP
-- Run after migration 001

-- ─── Categories ───────────────────────────────────────────────────────────────

INSERT INTO categories (name, icon, color) VALUES
  ('Outdoor & Active',      'TreePine', '#10B981'),
  ('Creative & Artistic',   'Palette',  '#8B5CF6'),
  ('Music',                 'Music',    '#F59E0B'),
  ('Food & Drink',          'ChefHat',  '#EF4444'),
  ('Tech & Making',         'Cpu',      '#3B82F6'),
  ('Mindfulness & Wellness','Heart',    '#EC4899');

-- ─── Hobbies ──────────────────────────────────────────────────────────────────
-- Columns: name, slug, category_id, description,
--   barrier_level, cost_min, cost_max, time_min, time_max,
--   is_solo, is_social, is_indoor, is_outdoor,
--   is_physical, is_creative, is_analytical, is_published

-- Outdoor & Active (4)
INSERT INTO hobbies
  (name, slug, category_id, description,
   barrier_level, cost_min, cost_max, time_min, time_max,
   is_solo, is_social, is_indoor, is_outdoor,
   is_physical, is_creative, is_analytical, is_published)
VALUES
  ('Rock Climbing',
   'rock-climbing',
   (SELECT id FROM categories WHERE name = 'Outdoor & Active'),
   'Scale walls at Kangaroo Point or indoor gyms like Rocksports. Great for building strength and problem-solving skills.',
   3, 40, 120, 2, 5,
   false, true, true, true,
   true, false, false, true),

  ('Surfing',
   'surfing',
   (SELECT id FROM categories WHERE name = 'Outdoor & Active'),
   'Catch waves at Snapper Rocks or learn the basics at beginner-friendly beaches along the Gold Coast.',
   3, 30, 80, 3, 6,
   true, true, false, true,
   true, false, false, true),

  ('Trail Running',
   'trail-running',
   (SELECT id FROM categories WHERE name = 'Outdoor & Active'),
   'Explore Brisbane''s D''Aguilar National Park and Mt Coot-tha trails. Free, meditative, and stunning scenery.',
   2, 10, 40, 2, 5,
   true, false, false, true,
   true, false, false, true),

  ('Stand-Up Paddleboarding',
   'stand-up-paddleboarding',
   (SELECT id FROM categories WHERE name = 'Outdoor & Active'),
   'Glide along the Brisbane River or Moreton Bay. Great core workout and relaxing way to see the city from the water.',
   2, 30, 80, 1, 3,
   true, true, false, true,
   true, false, false, true);

-- Creative & Artistic (4)
INSERT INTO hobbies
  (name, slug, category_id, description,
   barrier_level, cost_min, cost_max, time_min, time_max,
   is_solo, is_social, is_indoor, is_outdoor,
   is_physical, is_creative, is_analytical, is_published)
VALUES
  ('Watercolour Painting',
   'watercolour-painting',
   (SELECT id FROM categories WHERE name = 'Creative & Artistic'),
   'A meditative and expressive medium with a low cost of entry. Paint Brisbane''s landscapes, street scenes, or still life.',
   1, 20, 60, 1, 3,
   true, false, true, false,
   false, true, false, true),

  ('Pottery & Ceramics',
   'pottery-ceramics',
   (SELECT id FROM categories WHERE name = 'Creative & Artistic'),
   'Get your hands dirty at Brisbane studios like Fired Up Pottery. A therapeutic and tactile creative outlet.',
   2, 60, 150, 2, 4,
   false, true, true, false,
   false, true, false, true),

  ('Photography',
   'photography',
   (SELECT id FROM categories WHERE name = 'Creative & Artistic'),
   'Brisbane''s streets, nature, and light are a photographer''s dream. Shoot on your phone or invest in a mirrorless camera.',
   2, 0, 200, 2, 5,
   true, true, true, true,
   false, true, false, true),

  ('Sketching & Drawing',
   'sketching-drawing',
   (SELECT id FROM categories WHERE name = 'Creative & Artistic'),
   'The most accessible creative hobby. All you need is a sketchbook and pencil. Join life drawing classes in West End.',
   1, 10, 30, 1, 3,
   true, true, true, false,
   false, true, false, true);

-- Music (4)
INSERT INTO hobbies
  (name, slug, category_id, description,
   barrier_level, cost_min, cost_max, time_min, time_max,
   is_solo, is_social, is_indoor, is_outdoor,
   is_physical, is_creative, is_analytical, is_published)
VALUES
  ('Acoustic Guitar',
   'acoustic-guitar',
   (SELECT id FROM categories WHERE name = 'Music'),
   'One of the most rewarding skills you can learn. Start with chords on YouTube or find a tutor in Brisbane''s music scene.',
   2, 20, 80, 2, 5,
   true, true, true, false,
   false, true, true, true),

  ('Ukulele',
   'ukulele',
   (SELECT id FROM categories WHERE name = 'Music'),
   'Four strings, a cheerful sound, and beginner-friendly chords. Perfect for adults who want to make music fast.',
   1, 15, 50, 1, 3,
   true, true, true, false,
   false, true, false, true),

  ('Singing & Voice',
   'singing-voice',
   (SELECT id FROM categories WHERE name = 'Music'),
   'Develop your voice with lessons at Brisbane singing schools or community choirs. Suitable for complete beginners.',
   2, 60, 150, 2, 4,
   false, true, true, false,
   false, true, false, true),

  ('Music Production',
   'music-production',
   (SELECT id FROM categories WHERE name = 'Music'),
   'Create beats and tracks using free DAWs like GarageBand or Audacity. A deeply technical and creative pursuit.',
   3, 0, 100, 3, 8,
   true, false, true, false,
   false, true, true, true);

-- Food & Drink (4)
INSERT INTO hobbies
  (name, slug, category_id, description,
   barrier_level, cost_min, cost_max, time_min, time_max,
   is_solo, is_social, is_indoor, is_outdoor,
   is_physical, is_creative, is_analytical, is_published)
VALUES
  ('Home Brewing',
   'home-brewing',
   (SELECT id FROM categories WHERE name = 'Food & Drink'),
   'Brew your own beer, cider, or kombucha at home. Brisbane''s craft beer scene is a great source of inspiration.',
   2, 40, 100, 2, 4,
   true, false, true, false,
   false, true, true, true),

  ('Sourdough Baking',
   'sourdough-baking',
   (SELECT id FROM categories WHERE name = 'Food & Drink'),
   'Grow a starter, perfect your crust, and fill your home with incredible smells. Endlessly satisfying and delicious.',
   1, 10, 30, 2, 4,
   true, false, true, false,
   false, true, true, true),

  ('Japanese Cooking',
   'japanese-cooking',
   (SELECT id FROM categories WHERE name = 'Food & Drink'),
   'Learn ramen, sushi, and izakaya staples. Brisbane has great Japanese grocery stores and cooking class studios.',
   2, 50, 120, 2, 4,
   false, true, true, false,
   false, true, true, true),

  ('Coffee Roasting',
   'coffee-roasting',
   (SELECT id FROM categories WHERE name = 'Food & Drink'),
   'Take your coffee obsession to the next level. Brisbane''s specialty coffee culture makes this a natural fit.',
   3, 80, 200, 2, 4,
   true, false, true, false,
   false, false, true, true);

-- Tech & Making (4)
INSERT INTO hobbies
  (name, slug, category_id, description,
   barrier_level, cost_min, cost_max, time_min, time_max,
   is_solo, is_social, is_indoor, is_outdoor,
   is_physical, is_creative, is_analytical, is_published)
VALUES
  ('3D Printing',
   '3d-printing',
   (SELECT id FROM categories WHERE name = 'Tech & Making'),
   'Design and print almost anything at home. Entry-level printers start under $300 and the community is incredibly helpful.',
   3, 30, 150, 2, 5,
   true, false, true, false,
   false, true, true, true),

  ('Arduino & Electronics',
   'arduino-electronics',
   (SELECT id FROM categories WHERE name = 'Tech & Making'),
   'Build gadgets, sensors, and automations with cheap microcontrollers. Perfect for analytical minds who like to tinker.',
   4, 20, 80, 3, 6,
   true, false, true, false,
   false, false, true, true),

  ('Web Development',
   'web-development',
   (SELECT id FROM categories WHERE name = 'Tech & Making'),
   'Learn HTML, CSS, and JavaScript with free resources. Build real projects and join Brisbane''s thriving tech community.',
   3, 0, 30, 4, 10,
   true, false, true, false,
   false, true, true, true),

  ('Woodworking',
   'woodworking',
   (SELECT id FROM categories WHERE name = 'Tech & Making'),
   'Craft furniture, art, and objects from timber. Brisbane''s maker spaces like Fab Lab offer tools and community.',
   3, 50, 150, 3, 6,
   true, false, true, false,
   true, true, false, true);

-- Mindfulness & Wellness (4)
INSERT INTO hobbies
  (name, slug, category_id, description,
   barrier_level, cost_min, cost_max, time_min, time_max,
   is_solo, is_social, is_indoor, is_outdoor,
   is_physical, is_creative, is_analytical, is_published)
VALUES
  ('Yoga',
   'yoga',
   (SELECT id FROM categories WHERE name = 'Mindfulness & Wellness'),
   'Improve flexibility, strength, and focus. Brisbane has dozens of studios, from Bikram to Yin, plus free outdoor classes.',
   1, 20, 120, 2, 4,
   true, true, true, true,
   true, false, false, true),

  ('Meditation',
   'meditation',
   (SELECT id FROM categories WHERE name = 'Mindfulness & Wellness'),
   'Practise mindfulness with guided sessions or silent sits. Brisbane has active Buddhist centres offering free classes.',
   1, 0, 20, 1, 3,
   true, false, true, false,
   false, false, true, true),

  ('Journaling',
   'journaling',
   (SELECT id FROM categories WHERE name = 'Mindfulness & Wellness'),
   'Process thoughts, set goals, and develop self-awareness. Requires nothing more than a notebook and 20 minutes a day.',
   1, 5, 20, 1, 2,
   true, false, true, false,
   false, true, true, true),

  ('Breathwork',
   'breathwork',
   (SELECT id FROM categories WHERE name = 'Mindfulness & Wellness'),
   'Learn pranayama, Wim Hof, or holotropic techniques. Brisbane has active breathwork facilitators and free group sessions.',
   1, 0, 40, 1, 2,
   true, true, true, true,
   false, false, true, true);

-- ─── Badges ───────────────────────────────────────────────────────────────────

INSERT INTO badges (name, description, icon, color, trigger_type, trigger_value) VALUES
  ('Quiz Explorer',
   'Completed the hobby matcher quiz for the first time.',
   'Trophy',  '#F59E0B', 'quiz_complete', 1),

  ('Hobby Saver',
   'Saved your very first hobby.',
   'Bookmark', '#4F46E5', 'first_save', 1),

  ('Getting Started',
   'Marked your first hobby as Started. Let''s go!',
   'Zap',     '#10B981', 'first_start', 1),

  ('Curious Mind',
   'Saved 3 hobbies — you''re exploring your options.',
   'Brain',   '#8B5CF6', 'hobby_count', 3),

  ('Hobbymaxxer',
   'Saved 5 hobbies. You''re officially a Hobbymaxxer.',
   'Award',   '#EC4899', 'hobby_count', 5);
