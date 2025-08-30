-- Fix questions table to ensure it has the correct_answer column
-- This script will add the missing column if it doesn't exist

-- Check if correct_answer column exists
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'questions' AND column_name = 'correct_answer'
    ) THEN
        -- Add the correct_answer column
        ALTER TABLE questions ADD COLUMN correct_answer integer;
        
        RAISE NOTICE 'correct_answer column added to questions table';
    ELSE
        RAISE NOTICE 'correct_answer column already exists in questions table';
    END IF;
END $$;

-- Add 'type' column to questions table if it does not exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name='questions' AND column_name='type'
    ) THEN
        ALTER TABLE questions ADD COLUMN type text NOT NULL DEFAULT 'mcq';
        RAISE NOTICE 'type column added to questions table';
    ELSE
        RAISE NOTICE 'type column already exists in questions table';
    END IF;
END$$;

-- Verify the questions table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'questions'
ORDER BY ordinal_position;

-- Check if questions table exists, if not create it
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'questions') THEN
        CREATE TABLE questions (
            id uuid primary key default gen_random_uuid(),
            test_id uuid references tests(id) on delete cascade,
            question text not null,
            options jsonb not null, -- array of strings
            correct_answer integer not null
        );
        
        RAISE NOTICE 'questions table created successfully';
    ELSE
        RAISE NOTICE 'questions table already exists';
    END IF;
END $$; 