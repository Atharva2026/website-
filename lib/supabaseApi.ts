// lib/supabaseApi.ts
import { supabase } from "@/lib/supabaseClient"

export const getSessions = async () => {
  const { data, error } = await supabase
    .from("sessions")
    .select("*")
    .order("date", { ascending: true })

  if (error) throw error
  return data
}

export const getSessionById = async (sessionId: string) => {
  const { data, error } = await supabase
    .from("sessions")
    .select("*")
    .eq("id", sessionId)
    .limit(1)

  if (error) throw error
  return data && data.length > 0 ? data[0] : null
}

export const addSession = async (session: any) => {
  const { data, error } = await supabase
    .from("sessions")
    .insert([session])

  if (error) throw error
  return data
}

export const updateSession = async (session: any) => {
  const { id, ...rest } = session
  const { data, error } = await supabase
    .from("sessions")
    .update(rest)
    .eq("id", id)

  if (error) throw error
  return data
}

export const deleteSession = async (sessionId: string) => {
  const { error } = await supabase
    .from("sessions")
    .delete()
    .eq("id", sessionId)

  if (error) throw error
  return true
}

export const getStudentTestScores = async (studentId: string) => {
  const { data, error } = await supabase
    .from("test_scores")
    .select("*")
    .eq("student_id", studentId)

  if (error) throw error
  return data
}

export const getTestScoresByStudentId = async (studentId: string) => {
  const { data: scoresData, error: scoresError } = await supabase
    .from("test_scores")
    .select("*")
    .eq("student_id", studentId);

  if (scoresError) throw scoresError;

  if (!scoresData || scoresData.length === 0) {
    return [];
  }

  // Extract unique test_ids from the fetched scores
  const testIds = [...new Set(scoresData.map(score => score.test_id))];

  // Fetch the related tests to get their session_ids
  const { data: testsData, error: testsError } = await supabase
    .from("tests")
    .select("id, session_id")
    .in("id", testIds);

  if (testsError) throw testsError;

  const testIdToSessionIdMap = new Map();
  testsData.forEach(test => {
    testIdToSessionIdMap.set(test.id, test.session_id);
  });

  // Map the scores to include session_id
  return scoresData.map(score => ({
    ...score,
    session_id: testIdToSessionIdMap.get(score.test_id), // Get session_id from the map
  }));
};

export const getScoreData = async (studentId: string) => {
  const { data, error } = await supabase
    .from("test_scores")
    .select("*")
    .eq("student_id", studentId)

  if (error) throw error
  return data
}

export const createOrUpdateSession = async (session: any) => {
  const { id, ...rest } = session
  const { data, error } = await supabase
    .from("sessions")
    .upsert([{ id, ...rest }], { onConflict: "id" })

  if (error) throw error
  return data
}

export const getAttendanceByStudentId = async (studentId: string) => {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .eq("student_id", studentId)

  if (error) throw error
  return data
}

export const getAttendanceData = async () => {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")

  if (error) throw error
  return data
}

export const getStudents = async () => {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("first_name", { ascending: true })

  if (error) throw error
  return data
}

export const getStudentById = async (studentId: string) => {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", studentId)
    .single()

  if (error) throw error
  return data
}

export const createOrUpdateStudent = async (student: any) => {
  if (student.id) {
    const { id, ...rest } = student
    const { data, error } = await supabase
      .from("students")
      .upsert([{ id, ...rest }], { onConflict: "id" })

    if (error) throw error
    return data
  } else {
    const { data, error } = await supabase
      .from("students")
      .insert([student])

    if (error) throw error
    return data
  }
}

export const setAttendance = async (sessionId: string, studentId: string, status: string) => {
  const { data, error } = await supabase
    .from("attendance")
    .upsert([{ session_id: sessionId, student_id: studentId, status }], {
      onConflict: "session_id,student_id"
    })

  if (error) throw error
  return data
}

export const getTestBySessionId = async (sessionId: string) => {
  const { data, error } = await supabase
    .from("tests")
    .select("*")
    .eq("session_id", sessionId)
    .limit(1)

  if (error) throw error
  return data && data.length > 0 ? data[0] : null
}

export const getTestById = async (testId: string) => {
  const { data, error } = await supabase
    .from("tests")
    .select("*")
    .eq("id", testId)
    .limit(1)

  if (error) throw error
  return data && data.length > 0 ? data[0] : null
}

// // ✅ Unified function for score and answers
// export const submitTestScoreAndAnswers = async (
//   sessionId: string,
//   studentId: string,
//   score: number,
//   answers: any
// ) => {
//   const { data, error } = await supabase
//     .from("test_scores")
//     .upsert(
//       [{
//         session_id: sessionId,
//         student_id: studentId,
//         score: score,
//         answers: answers
//       }],
//       { onConflict: "session_id,student_id" }
//     )

//   if (error) throw error
//   return data
// }
// ✅ NEW FUNCTION - ADD THIS
export const submitTestResult = async (
  studentId: string,
  testId: string,
  score: number,
  answers: any[]
) => {
  console.log("📤 Submitting test result with data:", {
    student_id: studentId,
    test_id: testId,
    score,
    answers,
    submitted_at: new Date().toISOString()
  });

  const { data, error } = await supabase
    .from("test_scores")
    .upsert(
      [{
        student_id: studentId,
        test_id: testId,
        score: score,
        answers: answers,
        submitted_at: new Date().toISOString()
      }],
      { 
        onConflict: "student_id,test_id" // ✅ Match your unique constraint
      }
    );

  if (error) {
    console.error("❌ Database error details:", error);
    throw error;
  }

  console.log("✅ Test result submitted successfully:", data);
  return data;
};


export const deleteTest = async (testId: string) => {
  const { error } = await supabase
    .from("tests")
    .delete()
    .eq("id", testId)

  if (error) throw error
  return true
}

export const getActivePublishedTests = async () => {
  const { data: tests, error: testsError } = await supabase
    .from('tests')
    .select('*');
  if (testsError) throw testsError;

  const { data: sessions, error: sessionsError } = await supabase
    .from('sessions')
    .select('*');
  if (sessionsError) throw sessionsError;

  const testsWithActiveSessions = tests
    .map(test => {
      const session = sessions.find(s => s.id === test.session_id);
      return session && session.status === 'active'
        ? { ...test, sessions: session }
        : null;
    })
    .filter(Boolean);

  return testsWithActiveSessions;
}

export const getTests = async () => {
  const { data, error } = await supabase.from("tests").select("*")

  if (error) throw error
  return data
}

export const getStudentTestScoresWithTest = async (studentId: string) => {
  const { data: scores, error: scoresError } = await supabase
    .from('test_scores')
    .select('*')
    .eq('student_id', studentId);
  if (scoresError) throw scoresError;

  const { data: tests, error: testsError } = await supabase
    .from('tests')
    .select('id, title');
  if (testsError) throw testsError;

  const scoresWithTest = scores.map(score => {
    const test = tests.find(t => t.id === score.test_id);
    return {
      ...score,
      test_title: test ? test.title : undefined,
    };
  });

  return scoresWithTest;
}

export const createTest = async (
  sessionId: string,
  title: string,
  is_published = false,
  created_by_role = 'admin',
  allow_resubmit = false
) => {
  const { data, error } = await supabase
    .from("tests")
    .insert([{ session_id: sessionId, title, is_published, created_by_role, allow_resubmit }])
    .select();
    //.single();
     // <-- Add this line to return the inserted row(s)
  if (error) throw error;
  return data && data.length > 0 ? data[0] : null;
}

// Updated Question type to include 'type' field
// type: 'mcq' | 'text'
// For 'mcq', options is array and correct_answer is integer
// For 'text', options is empty array or null, correct_answer is null

export const getQuestionsByTestId = async (testId: string) => {
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .eq("test_id", testId)

  if (error) throw error
  return data
}

export const createQuestion = async (question: any) => {
  // question should include 'type' field
  const { data, error } = await supabase
    .from("questions")
    .insert([question])

  if (error) throw error
  return data
}

export const deleteQuestion = async (questionId: string) => {
  const { error } = await supabase
    .from("questions")
    .delete()
    .eq("id", questionId)

  if (error) throw error
  return true
}

export const uploadProfilePicture = async (file: File, filePath: string) => {
  const { data, error } = await supabase.storage
    .from("profile-pictures") // Create a new bucket named 'profile-pictures' in Supabase Storage
    .upload(filePath, file, { cacheControl: '3600', upsert: true })

  if (error) {
    console.error("Supabase upload error:", JSON.stringify(error)); // Modified line
    throw error
  }

  // Get the public URL
  const { data: publicUrlData } = supabase.storage
    .from("profile-pictures")
    .getPublicUrl(filePath)

  return publicUrlData.publicUrl
}
