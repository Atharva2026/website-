-- Check UUID extension and table defaults
-- This will help identify why gen_random_uuid() isn't working

-- Check if UUID extension is installed
SELECT 
    extname,
    extversion,
    extrelocatable
FROM pg_extension 
WHERE extname = 'uuid-ossp';

-- Check if gen_random_uuid() function exists
SELECT 
    proname,
    prosrc
FROM pg_proc 
WHERE proname = 'gen_random_uuid';

-- Test gen_random_uuid() function directly
SELECT gen_random_uuid() as test_uuid;

-- Check table structure for tests table
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default,
    ordinal_position
FROM information_schema.columns 
WHERE table_name = 'tests'
ORDER BY ordinal_position;

-- Check table structure for questions table
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default,
    ordinal_position
FROM information_schema.columns 
WHERE table_name = 'questions'
ORDER BY ordinal_position;

-- Check if there are any existing records
SELECT 'tests' as table_name, COUNT(*) as record_count FROM tests
UNION ALL
SELECT 'questions' as table_name, COUNT(*) as record_count FROM questions;

-- Try to create a test record manually to see the exact error
-- (This will be commented out to avoid errors)
/*
INSERT INTO tests (session_id, title)
VALUES ('DYS1', 'Test Title');
*/ 