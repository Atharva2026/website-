-- Diagnostic script to check questions table structure
-- This will help identify why the null id error is occurring

-- Check if questions table exists
SELECT 
    table_name,
    table_type
FROM information_schema.tables 
WHERE table_name = 'questions';

-- Check the table structure
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default,
    ordinal_position
FROM information_schema.columns 
WHERE table_name = 'questions'
ORDER BY ordinal_position;

-- Check if there are any existing questions
SELECT COUNT(*) as question_count FROM questions;

-- Check if the UUID extension is enabled
SELECT 
    extname,
    extversion
FROM pg_extension 
WHERE extname = 'uuid-ossp';

-- Test inserting a simple question to see the exact error
-- (This will be commented out to avoid errors)
/*
INSERT INTO questions (test_id, question, options, correct_answer)
VALUES (
    (SELECT id FROM tests WHERE session_id = 'DYS1' LIMIT 1),
    'Test question',
    '["Option 1", "Option 2", "Option 3", "Option 4"]'::jsonb,
    0
);
*/

-- Check if tests table has data
SELECT 
    id,
    session_id,
    title
FROM tests 
WHERE session_id = 'DYS1';

-- Check the exact error by trying to insert with explicit ID
-- (This will be commented out to avoid errors)
/*
INSERT INTO questions (id, test_id, question, options, correct_answer)
VALUES (
    gen_random_uuid(),
    (SELECT id FROM tests WHERE session_id = 'DYS1' LIMIT 1),
    'Test question with explicit ID',
    '["Option 1", "Option 2", "Option 3", "Option 4"]'::jsonb,
    0
);
*/ 