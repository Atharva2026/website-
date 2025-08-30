-- Fix table defaults for UUID generation
-- This script ensures that UUID defaults work properly

-- First, ensure UUID extension is enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Fix tests table default
ALTER TABLE tests 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Fix questions table default  
ALTER TABLE questions 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Fix attendance table default
ALTER TABLE attendance 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Fix test_scores table default
ALTER TABLE test_scores 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Fix students table default
ALTER TABLE students 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Fix admins table default
ALTER TABLE admins 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Verify the changes
SELECT 
    table_name,
    column_name,
    column_default
FROM information_schema.columns 
WHERE table_name IN ('tests', 'questions', 'attendance', 'test_scores', 'students', 'admins')
    AND column_name = 'id'
ORDER BY table_name;

-- Test the fix by creating a simple test record
-- (This will be commented out to avoid errors)
/*
INSERT INTO tests (session_id, title)
VALUES ('DYS1', 'Test After Fix');
*/ 