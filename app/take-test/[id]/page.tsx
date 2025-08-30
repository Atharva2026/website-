'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import * as supabaseApi from "@/lib/supabaseApi"

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number | null
  type: 'mcq' | 'text'
}

interface Test {
  id: string
  title: string
  questions: Question[]
}

export default function TakeTestPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [test, setTest] = useState<Test | null>(null)
  const [answers, setAnswers] = useState<(number | string)[]>([]);
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [alreadySubmitted, setAlreadySubmitted] = useState(false)
  const [allowResubmit, setAllowResubmit] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const params = useParams<{ id: string }>()
  const id = params.id

  useEffect(() => {
    const fetchTestAndSession = async () => {
      try {
        const testId = id;
        console.log('Fetching test with ID:', testId)

        // Get the test data first
        const testData = await supabaseApi.getTestById(testId);
        
        if (!testData) {
          console.error("Test not found");
          setTest(null);
          setAnswers([]);
          return;
        }

        console.log('Test data fetched:', testData)
        setAllowResubmit(!!testData.allow_resubmit)

        // Get the session data using the test's session_id
        const sessionData = await supabaseApi.getSessionById(testData.session_id);

        if (!sessionData) {
          console.error("Session not found for test");
          setTest(null);
          setAnswers([]);
          return;
        }

        console.log('Session data fetched:', sessionData)

        // Check if session is active
        if (sessionData.status !== "active") {
          console.error("Session is not active");
          setTest(null);
          setAnswers([]);
          return;
        }

        // Get questions for this test
        const questions = await supabaseApi.getQuestionsByTestId(testId);
        
        if (!questions || questions.length === 0) {
          console.error("No questions found for this test");
          setTest(null);
          setAnswers([]);
          return;
        }

        console.log('Questions fetched:', questions)

        // Transform questions to match the expected format
        const transformedQuestions = questions.map((q: any) => ({
          id: q.id,
          question: q.question,
          options: q.options,
          correctAnswer: q.correct_answer,
          type: q.type || 'mcq',
        }));

        const testWithQuestions = {
          id: testData.id,
          title: testData.title,
          questions: transformedQuestions
        };

        setTest(testWithQuestions);
        setAnswers(transformedQuestions.map((q: Question) => q.type === 'mcq' ? -1 : ''));
        
        // Check if already submitted
        if (user?.id) {
          console.log('Checking existing submissions for user:', user.id)
          const scores = await supabaseApi.getStudentTestScoresWithTest(user.id)
          console.log('Existing scores:', scores)
          const found = scores.find((s: any) => String(s.test_id) === String(testId))
          console.log('Found existing submission:', found)
          setAlreadySubmitted(!!found)
        }
      } catch (error) {
        console.error("Error fetching test or session:", error);
        setTest(null);
        setAnswers([]);
      }
      setLoading(false);
    };

    if (id && user !== undefined) {
      fetchTestAndSession();
    }
  }, [id, user?.id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-blue-600 font-semibold">Loading test...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-red-600 font-semibold mb-4">Please log in to take the test.</div>
        <button 
          onClick={() => router.push('/login')}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (!test || !test.questions || test.questions.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-red-600 font-semibold mb-4">
          Error: Test or questions not found. Please contact your administrator.
        </div>
        <button 
          onClick={() => router.push('/dashboard')}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (alreadySubmitted && !allowResubmit) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-green-600 font-semibold mb-4">
          You have already submitted this test. Retake is not allowed.
        </div>
        <div className="space-x-4">
          <button 
            onClick={() => router.push(`/test-result/${id}`)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            View Results
          </button>
          <button 
            onClick={() => router.push('/dashboard')}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleOptionChange = (qIdx: number, optIdx: number) => {
    if (!submitted && !submitting) {
      setAnswers((prev) => prev.map((a, i) => (i === qIdx ? optIdx : a)))
    }
  }

  const handleTextChange = (qIdx: number, value: string) => {
    if (!submitted && !submitting) {
      setAnswers((prev) => prev.map((a, i) => (i === qIdx ? value : a)))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (submitting) return // Prevent double submission
    
    // Validate all questions are answered
    const unanswered = answers.findIndex((answer, i) =>
      (test.questions[i].type === 'mcq' && answer === -1) ||
      (test.questions[i].type === 'text' && (!answer || (typeof answer === 'string' && answer.trim() === '')))
    );
    if (unanswered !== -1) {
      alert(`Please answer question ${unanswered + 1} before submitting.`)
      return
    }
    
    setSubmitting(true)
    
    // Calculate score: only MCQs
    let sc = 0;
    test.questions.forEach((q, i) => {
      if (q.type === 'mcq' && answers[i] === q.correctAnswer) sc++;
    });
    const mcqCount = test.questions.filter(q => q.type === 'mcq').length;
    const percentageScore = mcqCount > 0 ? Math.round((sc / mcqCount) * 100) : 0;
    
    setScore(sc)
    setSubmitted(true)

    try {
      console.log('🚀 Submitting test with data:', {
        studentId: user?.id,
        testId: id,
        score: percentageScore,
        answers: answers,
        rawScore: sc,
        totalQuestions: test.questions.length
      });
      
      if (!user?.id) {
        throw new Error("User not logged in");
      }

      // Check for existing submission
      const scores = await supabaseApi.getStudentTestScoresWithTest(user.id)
      const found = scores.find((s: any) => String(s.test_id) === String(id))
      
      if (found) {
        const testData = await supabaseApi.getTestById(id);
        if (!testData?.allow_resubmit) {
          throw new Error("You have already submitted this test. Retake is not allowed.");
        }
        console.log("✅ Resubmission allowed, updating existing score");
      }

      // Submit using the correct parameter order: studentId, testId, score, answers
      await supabaseApi.submitTestResult(
        user.id,        // studentId
        id,             // testId  
        percentageScore, // score (as percentage)
        answers         // answers array
      );

      console.log('✅ Test submitted successfully!');

      // Dispatch events to update dashboard
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new CustomEvent("attendanceUpdated"));

      // Navigate to results page after a brief delay
      setTimeout(() => {
        router.push(`/test-result/${id}`)
      }, 1500)

    } catch (error) {
      console.error("❌ Error submitting test:", error);
      
      // More detailed error handling
      let errorMessage = 'Unknown error occurred';
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'object' && error !== null) {
        errorMessage = JSON.stringify(error);
      }
      
      alert(`Error submitting test: ${errorMessage}`);
      
      // Reset submission state so user can try again
      setSubmitted(false)
      setSubmitting(false)
      return
    }
    
    setSubmitting(false)
  }

  const isAllAnswered = !answers.includes(-1)

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="mb-8 text-center">
        <button 
          onClick={() => router.push('/dashboard')}
          className="text-blue-600 hover:text-blue-800 mb-4"
          disabled={submitting}
        >
          ← Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold mb-2">{test.title}</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Answer all questions below. Click <b>Submit Test</b> when done.
        </p>
        {alreadySubmitted && allowResubmit && (
          <div className="mt-2 p-2 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300 rounded">
            You have already submitted this test. This is a resubmission.
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {test.questions.map((q, qIdx) => (
          <div key={q.id} className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow border border-slate-200 dark:border-slate-700">
            <div className="font-semibold text-lg mb-4">
              <span className="text-blue-600">Q{qIdx + 1}.</span> {q.question}
              {((q.type === 'mcq' && answers[qIdx] === -1) || (q.type === 'text' && (!answers[qIdx] || (typeof answers[qIdx] === 'string' && answers[qIdx].trim() === '')))) && (
                <span className="ml-2 text-red-500 text-sm font-normal">*Required</span>
              )}
            </div>
            {q.type === 'mcq' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options.map((opt, optIdx) => (
                  <label 
                    key={optIdx} 
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-700 ${
                      answers[qIdx] === optIdx 
                        ? "bg-blue-100 dark:bg-blue-900 border-blue-400" 
                        : "border-slate-200 dark:border-slate-700"
                    } ${submitted || submitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                  >
                    <input
                      type="radio"
                      name={`q-${qIdx}`}
                      checked={answers[qIdx] === optIdx}
                      onChange={() => handleOptionChange(qIdx, optIdx)}
                      disabled={submitted || submitting}
                      className="accent-blue-600 w-4 h-4"
                    />
                    <span className="text-base">{opt}</span>
                  </label>
                ))}
              </div>
            ) : (
              <input
                type="text"
                className="w-full p-2 border rounded-lg dark:bg-slate-700 dark:text-white"
                value={typeof answers[qIdx] === 'string' ? answers[qIdx] : ''}
                onChange={e => handleTextChange(qIdx, e.target.value)}
                disabled={submitted || submitting}
                placeholder="Enter your answer"
              />
            )}
          </div>
        ))}

        <div className="flex justify-between items-center mt-8">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Questions answered: {answers.filter(a => a !== -1).length} / {test.questions.length}
          </div>
          <button
            type="submit"
            className={`px-8 py-3 rounded-lg font-semibold text-lg shadow-lg transition-all ${
              submitted || submitting || !isAllAnswered
                ? "bg-gray-400 cursor-not-allowed text-gray-700"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
            disabled={submitted || submitting || !isAllAnswered}
          >
            {submitting ? "Submitting..." : submitted ? "Submitted" : "Submit Test"}
          </button>
        </div>

        {submitted && score !== null && (
          <div className="text-center mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="text-green-600 dark:text-green-400 font-semibold text-lg">
              ✅ Test submitted successfully!
            </div>
            {(() => {
      const totalMcq = test.questions.filter(q => q.type === 'mcq').length;
      return (
        <div className="text-green-700 dark:text-green-300 mt-1">
          Your score: {score} / {totalMcq} (
          {totalMcq > 0 ? Math.round((score / totalMcq) * 100) : 0}%)
        </div>
      );
    })()}
            <div className="text-sm text-green-600 dark:text-green-400 mt-2">
              Redirecting to results page...
            </div>
          </div>
        )}
      </form>
    </div>
  )
}