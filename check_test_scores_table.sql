-- Check if test_scores table exists and create it if it doesn't
-- This script ensures the test_scores table is properly set up

-- Check if the table exists
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'test_scores') THEN
        -- Create the test_scores table
        CREATE TABLE test_scores (
            id uuid primary key default gen_random_uuid(),
            student_id uuid references students(id) on delete cascade,
            session_id text references sessions(id) on delete cascade,
            score integer not null,
            answers jsonb not null, -- array of integers (selected options)
            unique (student_id, session_id)
        );
        
        RAISE NOTICE 'test_scores table created successfully';
    ELSE
        RAISE NOTICE 'test_scores table already exists';
    END IF;
END $$;

-- Verify the table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'test_scores'
ORDER BY ordinal_position; 