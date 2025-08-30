"use client"

import { useEffect, useState } from "react"
import { getSessions, getStudentTestScores } from "@/lib/supabaseApi"
import { useAuth } from "@/contexts/auth-context"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export function ScoreBreakdown() {
  const { user } = useAuth()
  const [sessions, setSessions] = useState<any[]>([])
  const [scores, setScores] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return
      try {
        const [sessionData, scoreData] = await Promise.all([
          getSessions(),
          getStudentTestScores(user.id)
        ])
        setSessions(sessionData)
        setScores(scoreData)
      } catch (error) {
        console.error("Error loading session scores:", error)
      }
    }

    fetchData()
  }, [user])

  const getScoreForSession = (sessionId: string) =>
    scores.find(score => score.session_id === sessionId)

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Session Scores</h2>
      <div className="space-y-3">
        {sessions.length === 0 ? (
          <div className="text-slate-500 dark:text-slate-400">No sessions available.</div>
        ) : (
          sessions.map(session => {
            const score = getScoreForSession(session.id)
            return (
              <div
                key={session.id}
                className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg p-4 shadow-sm bg-white dark:bg-slate-900"
              >
                <div className="mb-2 md:mb-0">
                  <div className="text-base font-medium text-slate-800 dark:text-white">{session.name}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{session.type}</div>
                </div>
                <div className="flex items-center gap-3">
                  {score ? (
                    <>
                      <Badge variant="secondary">Score: {score.score}</Badge>
                      <Badge variant="secondary">Completed</Badge>
                    </>
                  ) : (
                    <>
                      <Badge variant="destructive">Not Attempted</Badge>
                      {session.status === "active" && (
                        <Button
                          size="sm"
                          onClick={() => router.push(`/take-test/${session.id}`)}
                        >
                          Take Test
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
