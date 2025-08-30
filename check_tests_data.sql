-- Check tests data in the database
-- This will help diagnose why DYS4 test is not found

-- Check all sessions
SELECT 
    'Sessions' as table_name,
    id,
    name,
    status,
    type
FROM sessions
ORDER BY id;

-- Check all tests
SELECT 
    'Tests' as table_name,
    id,
    session_id,
    title,
    created_at
FROM tests
ORDER BY session_id;

-- Check tests with their session names
SELECT 
    t.id as test_id,
    t.session_id,
    t.title as test_title,
    s.name as session_name,
    s.status as session_status
FROM tests t
JOIN sessions s ON t.session_id = s.id
ORDER BY t.session_id;

-- Check which sessions don't have tests
SELECT 
    s.id as session_id,
    s.name as session_name,
    s.status as session_status,
    CASE 
        WHEN t.id IS NULL THEN 'No Test'
        ELSE 'Has Test'
    END as test_status
FROM sessions s
LEFT JOIN tests t ON s.id = t.session_id
ORDER BY s.id;

-- Check questions for each test
SELECT 
    t.session_id,
    t.title as test_title,
    COUNT(q.id) as question_count
FROM tests t
LEFT JOIN questions q ON t.id = q.test_id
GROUP BY t.id, t.session_id, t.title
ORDER BY t.session_id; 