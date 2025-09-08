"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useAuth } from "@/contexts/auth-context"
import { Clock, Calendar, MapPin, ExternalLink, CheckCircle, AlertCircle } from "lucide-react"
import * as supabaseApi from "@/lib/supabaseApi"

// DYSSession and StudentWithAttendance types are not needed for user, use Student from context

export function UpcomingTests() {
  const { user } = useAuth() // user is Student | null
  const [tests, setTests] = useState<any[]>([])
  const [takeTestLoading, setTakeTestLoading] = useState<string | null>(null)
  const [studentScores, setStudentScores] = useState<any[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    loadTests()
    loadScores()
  }, [user])

  const loadTests = async () => {
    try {
      const tests = await supabaseApi.getActivePublishedTests()
      setTests(tests)
      setLoadError(null)
    } catch (error: any) {
      // Improved error logging
      console.error("Error loading tests:", error, JSON.stringify(error))
      setLoadError("Failed to load tests. Please try again later or contact support.")
    }
  }

  const loadScores = async () => {
    if (!user) return
    try {
      const scores = await supabaseApi.getStudentTestScoresWithTest(user.id)
      setStudentScores(scores)
    } catch (error) {
      console.error("Error loading test scores:", error)
    }
  }

  const getStatusColor = (session: any) => {
    switch (session.status) {
      case "active":
        return "bg-yellow-500"
      case "completed":
        return "bg-green-500"
      case "upcoming":
      default:
        return "bg-blue-500"
    }
  }

  const getStatusText = (session: any) => {
    switch (session.status) {
      case "active":
        return "Active"
      case "completed":
        // No attendance info available here, just show Completed
        return "Completed"
      case "upcoming":
      default:
        return "Upcoming"
    }
  }

  const getStatusIcon = (session: any) => {
    switch (session.status) {
      case "active":
        return <Clock className="w-4 h-4" />
      case "completed":
        // No attendance info available here, just show CheckCircle
        return <CheckCircle className="w-4 h-4" />
      case "upcoming":
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const TestCard = ({ test }: { test: any }) => {
    const scoreEntry = studentScores.find((s) => s.test_id === test.id)
    const alreadySubmitted = !!scoreEntry
    const allowResubmit = test.allow_resubmit
    return (
      <div className="p-4 border rounded-lg hover:shadow-md transition-shadow bg-white dark:bg-slate-800">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className="font-semibold text-slate-800 dark:text-white mb-1">{test.title}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{test.sessions.description}</p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(test.sessions.date).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {test.sessions.time}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {test.sessions.venue}
              </div>
            </div>
          </div>
          <Badge className={`bg-blue-500 text-white text-xs`}>
            <span className="flex items-center gap-1">Active</span>
          </Badge>
          <Badge variant="outline" className="text-xs">
            {test.sessions.type}
          </Badge>
        </div>
        {scoreEntry && (
          <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">Score:</span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{scoreEntry.score}</span>
              <span className="text-xs text-slate-500 ml-2">{new Date(scoreEntry.submitted_at).toLocaleDateString()}</span>
            </div>
          </div>
        )}
        <div className="mt-3 flex gap-2">
          {(!scoreEntry || allowResubmit) ? (
            <Button
              size="sm"
              className="flex-1 flex items-center justify-center"
              disabled={takeTestLoading === test.id}
              onClick={() => {
                window.location.href = `/take-test/${test.id}`
              }}
            >
              <ExternalLink className="w-3 h-3 mr-1" /> Take Test
            </Button>
          ) : (
            <Button size="sm" className="flex-1" disabled>
              <ExternalLink className="w-3 h-3 mr-1" /> Test Submitted
            </Button>
          )}
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
        <h3 className="font-semibold text-red-600 dark:text-red-400 mb-2">{loadError}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-500">
          There was a problem loading your tests. Please refresh the page or contact support if this continues.
        </p>
      </div>
    )
  }

  if (!tests || tests.length === 0) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
        <h3 className="font-semibold text-slate-600 dark:text-slate-400 mb-2">No Tests Available</h3>
        <p className="text-sm text-slate-500 dark:text-slate-500">
          Tests and assessments will appear here when they are scheduled and published.
        </p>
      </div>
    )
  }

  return (
    <Card className="backdrop-blur-md bg-white/70 dark:bg-slate-800/70 border-white/20 shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-slate-800 dark:text-white">Tests & Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {tests.map((test) => (
            <div key={test.id} className="rounded-lg border bg-white dark:bg-slate-800/70 p-4 shadow-sm flex flex-col gap-2">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg text-slate-800 dark:text-white mb-1">{test.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{test.sessions.description}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(test.sessions.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {test.sessions.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {test.sessions.venue}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 ml-4">
                  {(() => {
                    const scoreEntry = studentScores.find((s) => s.test_id === test.id)
                    return (
                      <Badge className={`${scoreEntry ? 'bg-green-500' : 'bg-blue-500'} text-white text-xs rounded-full px-3 py-1 font-semibold`}>
                        <span className="flex items-center gap-1">
                          {scoreEntry ? (
                            <><CheckCircle className="w-3 h-3 mr-1" /> Test Submitted</>
                          ) : (
                            <><Clock className="w-3 h-3 mr-1" /> Upcoming</>
                          )}
                        </span>
                      </Badge>
                    )
                  })()}
                  <Badge variant="outline" className="text-xs rounded-full px-3 py-1 font-semibold">
                    {test.sessions.type}
                  </Badge>
                </div>
              </div>
              {(() => {
                const scoreEntry = studentScores.find((s) => s.test_id === test.id)
                const allowResubmit = test.allow_resubmit
                if (scoreEntry) {
                  return (
                    <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded flex items-center justify-between">
                      <span className="text-xs font-medium text-blue-800 dark:text-blue-200">Score:</span>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{scoreEntry.score}</span>
                      <span className="text-xs text-slate-500 ml-2">{new Date(scoreEntry.submitted_at).toLocaleDateString()}</span>
                    </div>
                  )
                }
                return null
              })()}
              <div className="mt-2 flex gap-2">
                {(() => {
                  const scoreEntry = studentScores.find((s) => s.test_id === test.id)
                  const allowResubmit = test.allow_resubmit
                  if (!scoreEntry) {
                    return (
                      <Button
                        size="sm"
                        className="flex-1 flex items-center justify-center"
                        disabled={takeTestLoading === test.id}
                        onClick={() => {
                          window.location.href = `/take-test/${test.id}`
                        }}
                      >
                        <ExternalLink className="w-3 h-3 mr-1" /> Take Test
                      </Button>
                    )
                  } else {
                    return (
                      <Button size="sm" className="flex-1" disabled>
                        <CheckCircle className="w-3 h-3 mr-1" /> Test Submitted
                      </Button>
                    )
                  }
                })()}
                <Button size="sm" variant="outline" className="flex-1">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
