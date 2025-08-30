-- Add sample test data for testing purposes
-- This script creates a sample test with questions

-- First, ensure we have a session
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

-- Create a test for the session
INSERT INTO tests (session_id, title)
VALUES (
  'DYS1',
  'Self Discovery Assessment'
) ON CONFLICT DO NOTHING;

-- Get the test ID and add questions
DO $$
DECLARE
    test_id uuid;
BEGIN
    -- Get the test ID
    SELECT id INTO test_id FROM tests WHERE session_id = 'DYS1' LIMIT 1;
    
    -- Check if test exists
    IF test_id IS NULL THEN
        RAISE EXCEPTION 'Test not found for session DYS1';
    END IF;
    
    RAISE NOTICE 'Found test with ID: %', test_id;
    
    -- Add sample questions with explicit ID generation
    INSERT INTO questions (id, test_id, question, options, correct_answer)
    VALUES 
        (gen_random_uuid(), test_id, 'What is the primary goal of self-discovery?', 
         '["To understand others better", "To understand yourself better", "To impress others", "To avoid problems"]'::jsonb, 1),
        
        (gen_random_uuid(), test_id, 'Which of the following is NOT a component of emotional intelligence?', 
         '["Self-awareness", "Self-regulation", "Motivation", "Physical strength"]'::jsonb, 3),
        
        (gen_random_uuid(), test_id, 'What does SWOT analysis stand for?', 
         '["Strengths, Weaknesses, Opportunities, Threats", "Skills, Work, Objectives, Tasks", "Study, Work, Organization, Time", "Success, Wealth, Opportunities, Training"]'::jsonb, 0),
        
        (gen_random_uuid(), test_id, 'Which personality trait is most associated with leadership?', 
         '["Introversion", "Extroversion", "Openness to experience", "All of the above"]'::jsonb, 3),
        
        (gen_random_uuid(), test_id, 'What is the first step in personal development?', 
         '["Setting goals", "Self-assessment", "Taking action", "Seeking feedback"]'::jsonb, 1);
    
    RAISE NOTICE 'Sample test data added successfully for test ID: %', test_id;
EXCEPTION
    WHEN OTHERS THEN
        RAISE NOTICE 'Error adding sample data: %', SQLERRM;
END $$;

-- Verify the data
SELECT 
    s.name as session_name,
    t.title as test_title,
    q.question,
    q.options,
    q.correct_answer
FROM sessions s
JOIN tests t ON s.id = t.session_id
JOIN questions q ON t.id = q.test_id
WHERE s.id = 'DYS1'; 