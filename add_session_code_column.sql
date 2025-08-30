-- Add session_code column to sessions table
ALTER TABLE sessions ADD COLUMN session_code TEXT;

-- Add a comment to explain the purpose
COMMENT ON COLUMN sessions.session_code IS 'Code that students need to enter to mark attendance for this session'; 

-- Add test_id column to test_scores table
ALTER TABLE test_scores ADD COLUMN IF NOT EXISTS test_id uuid references tests(id) ON DELETE CASCADE;

-- Drop old unique constraint if it exists
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM pg_indexes WHERE tablename = 'test_scores' AND indexname = 'test_scores_student_id_session_id_key'
    ) THEN
        EXECUTE 'DROP INDEX test_scores_student_id_session_id_key';
    END IF;
END $$;

-- Add new unique constraint on (student_id, test_id)
CREATE UNIQUE INDEX IF NOT EXISTS test_scores_student_id_test_id_key ON test_scores(student_id, test_id); 