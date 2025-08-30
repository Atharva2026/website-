'use client'

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import * as supabaseApi from "@/lib/supabaseApi"
import { useAuth } from "@/contexts/auth-context"

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

interface Test {
  id: string
  title: string
  questions: Question[]
}

export default function TestResultPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const id = params.id
  const [test, setTest] = useState<Test | null>(null)
  const [result, setResult] = useState<{ score: number; answers: number[] } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()

  useEffect(() => {
    const fetchTestAndResult = async () => {
      setLoading(true)
      setError(null)
      
      try {
        // First fetch the test
        console.log('🔍 Fetching test with ID:', id)
        const testData = await supabaseApi.getTestById(id)
        
        if (!testData) {
          console.error('❌ Test not found with ID:', id)
          setError('Test not found')
          return
        }
        
        console.log('✅ Test fetched successfully:', testData)

        // Get questions for this test
        const questions = await supabaseApi.getQuestionsByTestId(id);
        
        if (!questions || questions.length === 0) {
          console.error('❌ No questions found for test ID:', id)
          setError('Test questions not found')
          return
        }

        console.log('✅ Questions fetched successfully:', questions)

        // Transform questions to match the expected format
        const transformedQuestions = questions.map((q: any) => ({
          id: q.id,
          question: q.question,
          options: q.options,
          correctAnswer: q.correct_answer
        }));

        const testWithQuestions = {
          id: testData.id,
          title: testData.title,
          questions: transformedQuestions
        };
        
        setTest(testWithQuestions)

        if (!user) {
          console.log('❌ No user logged in')
          setError('Please log in to view results')
          return
        }

        console.log('🔍 Fetching results for user:', user.id, 'test:', testWithQuestions.id)
        
        // Add retry mechanism for freshly submitted results
        let attempts = 0
        const maxAttempts = 5
        let found = null
        
        while (attempts < maxAttempts && !found) {
          const testScores = await supabaseApi.getStudentTestScoresWithTest(user.id)
          console.log(`🔄 Attempt ${attempts + 1}/${maxAttempts} - Scores fetched:`, testScores)
          
          // Try multiple comparison methods to handle type mismatches
          found = testScores.find((s: any) => {
            const scoreTestId = String(s.test_id || '').trim()
            const currentTestId = String(testWithQuestions.id || '').trim()
            console.log('🔍 Comparing test_id:', scoreTestId, 'with current test:', currentTestId)
            console.log('📊 Full score object:', s)
            return scoreTestId === currentTestId
          })
          
          if (!found && attempts < maxAttempts - 1) {
            console.log('⏳ Result not found, waiting before retry...')
            await new Promise(resolve => setTimeout(resolve, 2000)) // Wait 2 seconds
          }
          
          attempts++
        }
        
        if (!found) {
          console.error('❌ No result found for test:', testWithQuestions.id, 'user:', user.id)
          setError('Test result not found. The test may not have been submitted properly.')
          return
        }
        
        console.log('✅ Result found:', found)
        const score = found.score || 0
        const answers = found.answers || []
        
        // Validate answers array
        if (!Array.isArray(answers)) {
          console.warn('⚠️ Answers is not an array:', answers)
          setError('Invalid test result format')
          return
        }
        
        if (answers.length !== testWithQuestions.questions.length) {
          console.warn('⚠️ Answer count mismatch. Expected:', testWithQuestions.questions.length, 'Got:', answers.length)
          // Don't error out, just log the warning and continue
        }
        
        setResult({ score, answers })
        
      } catch (error) {
        console.error("❌ Error fetching test or result:", error)
        setError('Failed to load test result. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    
    if (id && user !== undefined) { // Wait for auth to initialize
      fetchTestAndResult()
    }
  }, [id, user])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-blue-600 font-semibold text-lg">Loading result...</div>
        <div className="text-sm text-gray-500 mt-2">Please wait while we fetch your test results...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-red-600 font-semibold mb-4 text-lg">
          Please log in to view your test result.
        </div>
        <div className="space-x-4">
          <button 
            onClick={() => router.push('/login')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Go to Login
          </button>
          <button 
            onClick={() => router.push('/dashboard')}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-red-600 font-semibold mb-4 text-lg">{error}</div>
        <div className="space-x-4">
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Try Again
          </button>
          <button 
            onClick={() => router.push('/dashboard')}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium"
          >
            Back to Dashboard
          </button>
          <button 
            onClick={() => router.push(`/test/${id}`)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
          >
            Retake Test
          </button>
        </div>
      </div>
    )
  }

  if (!test) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-red-600 font-semibold mb-4 text-lg">Test not found.</div>
        <button 
          onClick={() => router.push('/dashboard')}
          className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium"
        >
          Back to Dashboard
        </button>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-red-600 font-semibold mb-4 text-lg">
          Test result not available. Please take the test from the dashboard.
        </div>
        <div className="space-x-4">
          <button 
            onClick={() => router.push(`/test/${id}`)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Take Test
          </button>
          <button 
            onClick={() => router.push('/dashboard')}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const correctAnswers = result.answers.filter((a, i) => a === test.questions[i]?.correctAnswer).length
  const totalQuestions = test.questions.length
  const percentage = result.score

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <button 
          onClick={() => router.push('/dashboard')}
          className="text-blue-600 hover:text-blue-800 mb-4 inline-flex items-center gap-2 font-medium"
        >
          ← Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{test.title}</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">Test Results</p>
      </div>
      
      {/* Score Summary */}
      <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl border border-green-200 dark:border-green-800">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-green-700 dark:text-green-400">
              Score: {percentage}%
            </h2>
            <p className="text-green-600 dark:text-green-300 text-lg">
              {correctAnswers} out of {totalQuestions} questions correct
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-gray-700 dark:text-gray-300">
              {correctAnswers}/{totalQuestions}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Questions Correct
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* Questions Review */}
      <div className="space-y-6">
  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
    Detailed Review
  </h3>

  {test.questions.map((q, qIdx) => {
    const userAnswer = result.answers[qIdx]
    const isMCQ = Array.isArray(q.options) && q.options.length > 0
    const isCorrect = isMCQ ? userAnswer === q.correctAnswer : false

    return (
      <div
        key={q.id}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden"
      >
        {/* Question Header */}
        <div
          className={`p-4 ${
            isMCQ
              ? isCorrect
                ? "bg-green-50 dark:bg-green-900/20 border-b border-green-200 dark:border-green-800"
                : "bg-red-50 dark:bg-red-900/20 border-b border-red-200 dark:border-red-800"
              : "bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800"
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
                Question {qIdx + 1}
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mt-1">
                {q.question}
              </p>
            </div>
            {isMCQ && (
              <div className="ml-4 flex-shrink-0">
                {isCorrect ? (
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-semibold">
                    <span className="text-xl">✓</span>
                    <span>Correct</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-semibold">
                    <span className="text-xl">✗</span>
                    <span>Incorrect</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Answer Display */}
        <div className="p-4">
          {isMCQ ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {q.options.map((opt, optIdx) => {
                const isCorrectAnswer = q.correctAnswer === optIdx
                const isUserAnswer = userAnswer === optIdx

                let className =
                  "flex items-center gap-3 p-3 rounded-lg border transition-all "

                if (isCorrectAnswer && isUserAnswer) {
                  className +=
                    "border-green-500 bg-green-100 dark:bg-green-900/30 "
                } else if (isCorrectAnswer) {
                  className +=
                    "border-green-500 bg-green-50 dark:bg-green-900/20 "
                } else if (isUserAnswer) {
                  className +=
                    "border-red-400 bg-red-100 dark:bg-red-900/30 "
                } else {
                  className +=
                    "border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 "
                }

                return (
                  <div key={optIdx} className={className}>
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        type="radio"
                        checked={isUserAnswer}
                        readOnly
                        disabled
                        className="pointer-events-none w-4 h-4"
                      />
                      <span
                        className={`flex-1 ${
                          isCorrectAnswer
                            ? "font-semibold text-green-700 dark:text-green-400"
                            : ""
                        }`}
                      >
                        {opt}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isCorrectAnswer && (
                        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded font-medium">
                          Correct
                        </span>
                      )}
                      {isUserAnswer && !isCorrectAnswer && (
                        <span className="text-xs bg-red-500 text-white px-2 py-1 rounded font-medium">
                          Your Answer
                        </span>
                      )}
                      {isUserAnswer && isCorrectAnswer && (
                        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded font-medium">
                          Your Answer
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="space-y-2">
              <div>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  Your Answer:
                </span>
                <div className="mt-1 p-3 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-gray-800 dark:text-gray-200">
                  {userAnswer || <em>No answer provided</em>}
                </div>
              </div>
              {q.correctAnswer && (
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    Correct Answer:
                  </span>
                  <div className="mt-1 p-3 border border-green-200 dark:border-green-600 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300">
                    {q.correctAnswer}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    )
  })}
</div>

    </div>
  )
}
