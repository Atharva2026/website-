-- Manual sample data creation with explicit UUID generation
-- This script creates sample data step by step with explicit IDs

-- Step 1: Create a session with explicit ID
INSERT INTO sessions (id, name, description, date, time, venue, status, type, duration, session_code)
VALUES (
  'DYS1',
  'DYS 1 - Self Discovery',
  'Introduction to self-discovery and personal development',
  '2024-03-20',
  '10:00 AM - 11:30 AM',
  'Seminar Hall A',
  'active',
  'Assessment',
  '90 minutes',
  'SELF2024'
) ON CONFLICT (id) DO NOTHING;

-- Step 2: Create a test with explicit ID
INSERT INTO tests (id, session_id, title)
VALUES (
  gen_random_uuid(),
  'DYS1',
  'Self Discovery Assessment'
) ON CONFLICT DO NOTHING;

-- Step 3: Get the test ID and add questions with explicit IDs
-- Question 1
INSERT INTO questions (id, test_id, question, options, correct_answer)
SELECT 
    gen_random_uuid(),
    t.id,
    'What is the primary goal of self-discovery?',
    '["To understand others better", "To understand yourself better", "To impress others", "To avoid problems"]'::jsonb,
    1
FROM tests t 
WHERE t.session_id = 'DYS1'
ON CONFLICT DO NOTHING;

-- Question 2
INSERT INTO questions (id, test_id, question, options, correct_answer)
SELECT 
    gen_random_uuid(),
    t.id,
    'Which of the following is NOT a component of emotional intelligence?',
    '["Self-awareness", "Self-regulation", "Motivation", "Physical strength"]'::jsonb,
    3
FROM tests t 
WHERE t.session_id = 'DYS1'
ON CONFLICT DO NOTHING;

-- Question 3
INSERT INTO questions (id, test_id, question, options, correct_answer)
SELECT 
    gen_random_uuid(),
    t.id,
    'What does SWOT analysis stand for?',
    '["Strengths, Weaknesses, Opportunities, Threats", "Skills, Work, Objectives, Tasks", "Study, Work, Organization, Time", "Success, Wealth, Opportunities, Training"]'::jsonb,
    0
FROM tests t 
WHERE t.session_id = 'DYS1'
ON CONFLICT DO NOTHING;

-- Question 4
INSERT INTO questions (id, test_id, question, options, correct_answer)
SELECT 
    gen_random_uuid(),
    t.id,
    'Which personality trait is most associated with leadership?',
    '["Introversion", "Extroversion", "Openness to experience", "All of the above"]'::jsonb,
    3
FROM tests t 
WHERE t.session_id = 'DYS1'
ON CONFLICT DO NOTHING;

-- Question 5
INSERT INTO questions (id, test_id, question, options, correct_answer)
SELECT 
    gen_random_uuid(),
    t.id,
    'What is the first step in personal development?',
    '["Setting goals", "Self-assessment", "Taking action", "Seeking feedback"]'::jsonb,
    1
FROM tests t 
WHERE t.session_id = 'DYS1'
ON CONFLICT DO NOTHING;

-- Verify the data was created
SELECT 
    'Session' as type,
    s.id,
    s.name,
    s.status
FROM sessions s
WHERE s.id = 'DYS1'

UNION ALL

SELECT 
    'Test' as type,
    t.id::text,
    t.title,
    t.session_id
FROM tests t
WHERE t.session_id = 'DYS1'

UNION ALL

SELECT 
    'Question' as type,
    q.id::text,
    LEFT(q.question, 50) || '...' as question_preview,
    q.test_id::text
FROM questions q
JOIN tests t ON q.test_id = t.id
WHERE t.session_id = 'DYS1'; 