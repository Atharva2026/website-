"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/contexts/auth-context"
import { CheckCircle, XCircle, Clock, Calendar } from "lucide-react"
import { getSessions, getAttendanceByStudentId, getTestScoresByStudentId } from "@/lib/supabaseApi"

export function AttendanceTable() {
  const { user } = useAuth()
  const [sessions, setSessions] = useState<any[]>([])
  const [attendance, setAttendance] = useState<any>({})
  const [testScores, setTestScores] = useState<any>({})

  useEffect(() => {
    if (!user) return
    loadData()
  }, [user])

  useEffect(() => {
    const handleAttendanceUpdate = () => {
      if (user) {
        loadData()
      }
    }

    // Listen for attendance updates
    window.addEventListener("attendanceUpdated", handleAttendanceUpdate)
    window.addEventListener("storage", handleAttendanceUpdate)

    return () => {
      window.removeEventListener("attendanceUpdated", handleAttendanceUpdate)
      window.removeEventListener("storage", handleAttendanceUpdate)
    }
  }, [user])

  useEffect(() => {
    const handleScoresUpdate = () => {
      if (user) {
        loadData()
      }
    }

    window.addEventListener("scoresUpdated", handleScoresUpdate)

    return () => {
      window.removeEventListener("scoresUpdated", handleScoresUpdate)
    }
  }, [user])

  const loadData = async () => {
    try {
      const sessionsData = await getSessions()
      setSessions(sessionsData)
      
      const attendanceData = await getAttendanceByStudentId(user!.id)
      // Convert array to object with session_id as key
      const attendanceObj = attendanceData.reduce((acc: any, record: any) => {
        acc[record.session_id] = record.status
        return acc
      }, {})
      setAttendance(attendanceObj)
      
      try {
        const testScoresData = await getTestScoresByStudentId(user!.id)
        // Convert array to object with session_id as key
        const testScoresObj = testScoresData.reduce((acc: any, record: any) => {
          acc[record.session_id] = record.score
          return acc
        }, {})
        setTestScores(testScoresObj)
      } catch (scoreError) {
        console.error("Error loading test scores:", scoreError)
        setTestScores({})
      } finally {
        // Dispatch a custom event after all data is loaded
        window.dispatchEvent(new CustomEvent("scoresUpdated"))
      }
    } catch (error) {
      console.error("Error loading data:", error)
    }
  }

  const getAttendanceStatus = (sessionId: string) => {
    return attendance[sessionId] || "not-attempted"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "absent":
        return <XCircle className="w-4 h-4 text-red-600" />
      default:
        return <Clock className="w-4 h-4 text-slate-400" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return <Badge className="bg-green-600 text-white rounded-full px-3 py-1 text-xs font-semibold">Present</Badge>
      case "absent":
        return <Badge className="bg-red-600 text-white rounded-full px-3 py-1 text-xs font-semibold">Absent</Badge>
      default:
        return <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">Not Attempted</Badge>
    }
  }

  const getTestScore = (sessionId: string) => {
    return testScores[sessionId] || null
  }

  // Calculate attendance statistics
  const totalSessions = sessions.length
  const presentCount = sessions.filter((session) => getAttendanceStatus(session.id) === "present").length
  const absentCount = sessions.filter((session) => getAttendanceStatus(session.id) === "absent").length
  const attendanceRate = totalSessions > 0 ? (presentCount / totalSessions) * 100 : 0

  return (
    <Card className="backdrop-blur-md bg-white/70 dark:bg-slate-800/70 border-white/20 shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Attendance Record
        </CardTitle>
        <div className="flex gap-4 text-sm mt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            <span className="font-medium">Present: {presentCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <span className="font-medium">Absent: {absentCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
            <span className="font-medium">Rate: {attendanceRate.toFixed(1)}%</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-lg border bg-white dark:bg-slate-800/70">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 dark:bg-slate-900/30">
                <TableHead className="font-semibold text-slate-700 dark:text-slate-200 min-w-[120px]">Session Name</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-200 min-w-[80px]">Type</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-200 min-w-[150px]">Description</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-200 min-w-[80px]">Venue</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-200 min-w-[80px]">Time</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-200 min-w-[100px]">Date</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-200 min-w-[100px]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => {
                const status = getAttendanceStatus(session.id)
                // const score = getTestScore(session.id) // Not directly used in this display

                return (
                  <TableRow key={session.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <TableCell className="align-top py-2">
                      <div className="font-medium text-base whitespace-normal">{session.name}</div>
                    </TableCell>
                    <TableCell className="align-top py-2">
                      <div className="text-xs text-slate-700 dark:text-slate-400 whitespace-normal">{session.type}</div>
                    </TableCell>
                    <TableCell className="align-top py-2">
                      <div className="text-xs text-slate-700 dark:text-slate-400 whitespace-normal max-w-[150px]">{session.description}</div>
                    </TableCell>
                    <TableCell className="align-top py-2">
                      <div className="text-xs whitespace-normal">{session.venue}</div>
                    </TableCell>
                    <TableCell className="align-top py-2">
                      <div className="text-xs whitespace-normal">{session.time}</div>
                    </TableCell>
                    <TableCell className="align-top py-2">
                      <div className="text-xs whitespace-normal">{new Date(session.date).toLocaleDateString()}</div>
                    </TableCell>
                    <TableCell className="align-top py-2">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        {getStatusIcon(status)}
                        {getStatusBadge(status)}
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
        {sessions.length === 0 && (
          <div className="text-center py-8">
            <Clock className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-600 dark:text-slate-400 mb-2">No Sessions Available</h3>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Attendance records will appear here when sessions are scheduled.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
