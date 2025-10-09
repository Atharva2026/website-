"use client"

import { StudentProfile } from "@/components/student-profile"
import {PerformanceTrend} from "@/components/performance-trend"
import { ScoreboardCharts } from "@/components/scoreboard-charts"
import { AttendanceTable } from "@/components/attendance-table"
import { UpcomingTests } from "@/components/upcoming-tests"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import * as supabaseApi from "@/lib/supabaseApi"
import { PDFDocument, rgb, StandardFonts } from "pdf-lib"

interface Student {
  id: string
  firstName: string
  middleName: string
  lastName: string
  email: string
  rollNumber: string
  prnNumber: string
  dateOfBirth: string
  branch: string
  division: string
  gender: string
  address: string
  sgpaSem1?: string
  sgpaSem2?: string
  registrationDate: string
  isPaid: boolean
  mentor?: string
  mobileNumber?: string // Added mobileNumber field
}

interface StudentDashboardProps {
  student: Student | null
}

export function StudentDashboard({ student }: StudentDashboardProps) {
  const [activeSessions, setActiveSessions] = useState<any[]>([])
  const router = useRouter()

  const handleDownloadID = async () => {
    if (!student) return

    const pdfDoc = await PDFDocument.create()
    const page = pdfDoc.addPage([280, 450]) // Changed to vertical ID card size (width, height)

    const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
    const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica)

    const logoImageBytes = await fetch("/LOGO.png").then((res) => res.arrayBuffer())
    const logoImage = await pdfDoc.embedPng(logoImageBytes)

    // Background color (white)
    page.drawRectangle({
      x: 0,
      y: 0,
      width: 280,
      height: 450,
      color: rgb(1, 1, 1),
    })

    // EthiCraft Club Header
    page.drawImage(logoImage, {
      x: 25,
      y: 400, // Adjusted Y for vertical layout
      width: 30,
      height: 30,
    })

    page.drawText("EthiCraft Club", {
      x: 65,
      y: 410, // Adjusted Y for vertical layout
      size: 14,
      font,
      color: rgb(0.1, 0.1, 0.4),
    })

    page.drawText("Student Identification Card", {
      x: 65,
      y: 395, // Adjusted Y for vertical layout
      size: 11,
      font: regularFont,
      color: rgb(0.3, 0.3, 0.3),
    })

    // Horizontal line after header
    page.drawLine({
      start: { x: 20, y: 385 }, // Adjusted Y for vertical layout
      end: { x: 260, y: 385 }, // Adjusted X for vertical layout
      thickness: 0.5,
      color: rgb(0.7, 0.7, 0.7),
    })

    // Student Details Section
    let currentY = 365; // Starting Y for Name

    // Name
    page.drawText(`Name:`, { x: 25, y: currentY, size: 12, font, color: rgb(0, 0, 0) });
    page.drawText(`${student.firstName} ${student.middleName ?? ""} ${student.lastName}`, { x: 80, y: currentY, size: 12, font: regularFont, color: rgb(0, 0, 0) });
    currentY -= 15;

    // Email
    page.drawText(`Email:`, { x: 25, y: currentY, size: 12, font, color: rgb(0, 0, 0) });
    page.drawText(`${student.email}`, { x: 80, y: currentY, size: 12, font: regularFont, color: rgb(0, 0, 0) });
    currentY -= 15;

    // PRN (Login key)
    page.drawText(`Login key:`, { x: 25, y: currentY, size: 12, font, color: rgb(0, 0, 0) });
    page.drawText(`${student.prnNumber}`, { x: 100, y: currentY, size: 12, font: regularFont, color: rgb(0, 0, 0) });
    currentY -= 15;

    // Department
    page.drawText(`Department:`, { x: 25, y: currentY, size: 12, font, color: rgb(0, 0, 0) });
    page.drawText(`${student.branch}`, { x: 100, y: currentY, size: 12, font: regularFont, color: rgb(0, 0, 0) });
    currentY -= 15;

    // Division
    page.drawText(`Division:`, { x: 25, y: currentY, size: 12, font, color: rgb(0, 0, 0) });
    page.drawText(`${student.division}`, { x: 90, y: currentY, size: 12, font: regularFont, color: rgb(0, 0, 0) });
    currentY -= 15;

    // Gender
    page.drawText(`Gender:`, { x: 25, y: currentY, size: 12, font, color: rgb(0, 0, 0) });
    page.drawText(`${student.gender ?? "N/A"}`, { x: 85, y: currentY, size: 12, font: regularFont, color: rgb(0, 0, 0) });
    currentY -= 15;

    // Mobile Number (re-added)
    if (student.mobileNumber) {
      page.drawText(`Mobile:`, { x: 25, y: currentY, size: 12, font, color: rgb(0, 0, 0) });
      page.drawText(`${student.mobileNumber}`, { x: 85, y: currentY, size: 12, font: regularFont, color: rgb(0, 0, 0) });
      currentY -= 15; // Decrement Y after adding mobile number
    }

    // EC_ID Section
    currentY -= 20; // Add a gap before the ID section
    const idSectionY = currentY - 40; // Rectangle's bottom y-coordinate, assuming height 40
    
    page.drawRectangle({
      x: 20,
      y: idSectionY,
      width: 240,
      height: 40,
      color: rgb(0.95, 0.95, 0.95),
      borderColor: rgb(0.6, 0.6, 0.9),
      borderWidth: 1,
    });

    const idTextY = idSectionY + 25; // Adjusted to be slightly higher within the box
    const validUntilTextY = idSectionY + 10; // Adjusted to be slightly lower within the box

    const ecId = `EC${Math.floor(100000 + Math.random() * 900000)}`;
    page.drawText(`ID : ${ecId}`, {
      x: 30,
      y: idTextY,
      size: 12,
      font,
      color: rgb(0.1, 0.1, 0.5),
    });
    page.drawText("Valid Until : 1 October 2026", {
      x: 30,
      y: validUntilTextY,
      size: 10,
      font: regularFont,
      color: rgb(0.3, 0.3, 0.3),
    });

    // Remove QR section (already removed in previous iterations, ensuring no re-introduction)

    // Save PDF
    const pdfBytes = await pdfDoc.save()
    const finalPdfBytes = new Uint8Array(pdfBytes)
    const blob = new Blob([finalPdfBytes], { type: "application/pdf" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `${student.firstName}_ID_Card.pdf`
    link.click()
  }

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const sessions = await supabaseApi.getSessions()
        setActiveSessions(sessions.filter((s: any) => s.status === "active" && s.test))
      } catch (error) {
        console.error("Error fetching sessions:", error)
      }
    }
    fetchSessions()
  }, [student?.id])

  if (!student) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">No student data found</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Please login to view your dashboard</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            Welcome, {student.firstName}!
          </h1>
          <p className="text-slate-600 dark:text-slate-400">Track your academic progress and performance</p>
        </div>

        {/* Student Profile - Now uses actual student data */}
        <StudentProfile student={student} />

        {/* Performance Charts and Performance Trend Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScoreboardCharts />
          <PerformanceTrend />
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <AttendanceTable />
          <UpcomingTests />
        </div>
      </div>
      <div className="text-center mt-6">
        <button
          onClick={handleDownloadID}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Download your ID card
        </button>
      </div>
    </div>
  )
}
