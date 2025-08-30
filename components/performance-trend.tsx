"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"
import { useAuth } from "@/contexts/auth-context"
import { TrendingUp, Calendar } from "lucide-react"
import * as supabaseApi from "@/lib/supabaseApi"

interface DYSSession {
  id: string
  name: string
  description: string
  date: string
  time: string
  venue: string
  status: "upcoming" | "active" | "completed"
  type: "Assessment" | "Test" | "Quiz" | "Workshop"
  duration: string
}

export function PerformanceTrend() {
  const { user } = useAuth()
  const [sessions, setSessions] = useState<DYSSession[]>([])
  const [chartData, setChartData] = useState<any[]>([])
  const [trendStats, setTrendStats] = useState({
    trend: "stable" as "improving" | "declining" | "stable",
    changePercentage: 0,
    totalSessions: 0,
    averageScore: 0,
  })

  useEffect(() => {
    loadSessions()
  }, [])

  useEffect(() => {
    if (user && sessions.length > 0) {
      calculatePerformanceTrend()
    }
  }, [user, sessions])

  // Listen for updates
  useEffect(() => {
    const handleUpdate = () => {
      loadSessions()
    }

    window.addEventListener("sessionsUpdated", handleUpdate)
    window.addEventListener("attendanceUpdated", handleUpdate)

    return () => {
      window.removeEventListener("sessionsUpdated", handleUpdate)
      window.removeEventListener("attendanceUpdated", handleUpdate)
    }
  }, [])

  const loadSessions = async () => {
    try {
      const sessions = await supabaseApi.getSessions()
      setSessions(sessions)
    } catch (error) {
      console.error("Error loading sessions:", error)
    }
  }

  const calculatePerformanceTrend = async () => {
    if (!user) {
      setChartData([])
      setTrendStats({
        trend: "stable",
        changePercentage: 0,
        totalSessions: 0,
        averageScore: 0,
      })
      return
    }
    try {
      const testScores = await supabaseApi.getTestScoresByStudentId(user.id)
      if (!testScores || testScores.length === 0) {
        setChartData([])
        setTrendStats({ trend: "stable", changePercentage: 0, totalSessions: 0, averageScore: 0 })
        return
      }

      const scores = testScores.map((record: any) => record.score ?? 0)

      // Compose chart data (keep zeroes; prettier session labels)
      const chartDataWithNames = testScores.map((record: any, idx: number) => ({
        name: `Session ${idx + 1}`,
        score: Number(record.score ?? 0),
        rawSession: record.session_id ?? `Session ${idx + 1}`,
      }))

      setChartData(chartDataWithNames)

      // Trend & averages
      let trend: "improving" | "declining" | "stable" = "stable"
      let changePercentage = 0
      if (scores.length >= 2) {
        const first = scores[0]
        const last = scores[scores.length - 1]
        changePercentage = first === 0 ? (last > 0 ? 100 : 0) : ((last - first) / first) * 100
        if (changePercentage > 5) trend = "improving"
        else if (changePercentage < -5) trend = "declining"
      }
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length

      setTrendStats({
        trend,
        changePercentage: Math.abs(changePercentage),
        totalSessions: scores.length,
        averageScore: avg,
      })
    } catch (error) {
      console.error("Error calculating performance trend:", error)
      setChartData([])
      setTrendStats({ trend: "stable", changePercentage: 0, totalSessions: 0, averageScore: 0 })
    }
  }

  const getTrendColor = () => {
    switch (trendStats.trend) {
      case "improving":
        return "text-green-600"
      case "declining":
        return "text-red-600"
      default:
        return "text-blue-600"
    }
  }

  const getTrendIcon = () => {
    switch (trendStats.trend) {
      case "improving":
        return "↗️"
      case "declining":
        return "↘️"
      default:
        return "➡️"
    }
  }

  const getTrendText = () => {
    switch (trendStats.trend) {
      case "improving":
        return `Improving by ${trendStats.changePercentage.toFixed(1)}%`
      case "declining":
        return `Declining by ${trendStats.changePercentage.toFixed(1)}%`
      default:
        return "Stable performance"
    }
  }

  return (
    <Card className="backdrop-blur-md bg-white/70 dark:bg-slate-800/70 border-white/20 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-slate-800 dark:text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Performance Trend
        </CardTitle>
        <div className="flex items-center gap-4 text-sm">
          <div className={`flex items-center gap-1 ${getTrendColor()}`}>
            <span>{getTrendIcon()}</span>
            <span className="font-medium">{getTrendText()}</span>
          </div>
          <div className="text-slate-600 dark:text-slate-400">
            Average: {trendStats.averageScore.toFixed(1)}%
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {chartData.length > 0 ? (
          <div style={{ width: "100%", height: "260px" }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                {/* Soft grid */}
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.7} />

                {/* Minimal, elegant axes */}
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  tickMargin={8}
                  tickLine={false}
                  axisLine={{ stroke: "#e5e7eb" }}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  tickMargin={8}
                  tickLine={false}
                  axisLine={{ stroke: "#e5e7eb" }}
                />

                {/* Average reference line */}
                <ReferenceLine
                  y={Number.isFinite(trendStats.averageScore) ? trendStats.averageScore : 0}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  ifOverflow="extendDomain"
                />

                {/* Pretty tooltip */}
                <Tooltip
                  formatter={(value: any) => [`${value}%`, "Score"]}
                  labelFormatter={(label) => `${label}`}
                  contentStyle={{
                    backgroundColor: "rgba(255,255,255,0.98)",
                    border: "1px solid #e5e7eb",
                    borderRadius: 12,
                    boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
                    padding: "8px 10px",
                  }}
                  labelStyle={{ color: "#0f172a", fontWeight: 600 }}
                  itemStyle={{ color: "#334155" }}
                />

                {/* Gradient defs for line & active dot */}
                <defs>
                  <linearGradient id="trendLineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>

                {/* The line */}
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="url(#trendLineGradient)"
                  strokeWidth={3}
                  dot={{ r: 5, stroke: "#fff", strokeWidth: 2, fill: "#3b82f6" }}
                  activeDot={{ r: 7, stroke: "#fff", strokeWidth: 2, fill: "#2563eb" }}
                  isAnimationActive
                  animationDuration={700}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-600 dark:text-slate-400 mb-2">No Performance Data</h3>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Complete some tests to see your performance trend over time.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
