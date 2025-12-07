"use client"

import { useAuth } from "@/context/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { GraduationCap, Calendar, DollarSign, BookOpen, ClipboardList, TrendingUp } from "lucide-react"
import { students, fees, results, homework, attendance } from "@/data/mock-data"
import Link from "next/link"

export default function PortalPage() {
  const { user } = useAuth()
  const isStudent = user?.role === "student"
  const isParent = user?.role === "parent"

  // Mock data for the logged-in student/parent
  const student = students[0]
  const studentFees = fees.filter((f) => f.studentId === student.id)
  const studentResults = results.filter((r) => r.studentId === student.id)
  const studentHomework = homework.filter((h) => h.class === student.class)
  const studentAttendance = attendance.filter((a) => a.studentId === student.id)

  const paidFees = studentFees.filter((f) => f.status === "paid").reduce((sum, f) => sum + f.amount, 0)
  const pendingFees = studentFees.filter((f) => f.status !== "paid").reduce((sum, f) => sum + f.amount, 0)
  const avgMarks =
    studentResults.length > 0
      ? Math.round(studentResults.reduce((sum, r) => sum + r.marks, 0) / studentResults.length)
      : 0

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
          <GraduationCap className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">
            {isParent ? `Parent Portal - ${student.name}` : `Welcome, ${student.name}!`}
          </h1>
          <p className="text-muted-foreground">
            {student.class} • Roll #{student.rollNo}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Attendance</p>
                <p className="text-2xl font-bold">94.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-chart-1/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-chart-1" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Average Score</p>
                <p className="text-2xl font-bold">{avgMarks}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fees Paid</p>
                <p className="text-2xl font-bold">${paidFees.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-chart-5/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-chart-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Fees</p>
                <p className="text-2xl font-bold text-chart-5">${pendingFees.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Results */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              Recent Results
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/results">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentResults.length > 0 ? (
                studentResults.slice(0, 4).map((result) => (
                  <div key={result.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div>
                      <p className="font-medium">{result.subject}</p>
                      <p className="text-sm text-muted-foreground">{result.exam}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">
                        {result.marks}/{result.totalMarks}
                      </p>
                      <StatusBadge status={result.grade} />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-4">No results available</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Pending Homework */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Pending Homework
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/homework">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentHomework.filter((h) => h.status === "active").length > 0 ? (
                studentHomework
                  .filter((h) => h.status === "active")
                  .slice(0, 4)
                  .map((hw) => (
                    <div key={hw.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div>
                        <p className="font-medium">{hw.title}</p>
                        <p className="text-sm text-muted-foreground">{hw.subject}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Due</p>
                        <p className="font-medium text-chart-5">{hw.dueDate}</p>
                      </div>
                    </div>
                  ))
              ) : (
                <p className="text-center text-muted-foreground py-4">No pending homework</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Fee History */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Fee History
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/fees">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentFees.map((fee) => (
                <div key={fee.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div>
                    <p className="font-medium">{fee.feeType}</p>
                    <p className="text-sm text-muted-foreground">Due: {fee.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${fee.amount}</p>
                    <StatusBadge status={fee.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Attendance History */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Recent Attendance
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/attendance">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentAttendance.length > 0 ? (
                studentAttendance.map((att) => (
                  <div key={att.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div>
                      <p className="font-medium">{att.date}</p>
                      {att.remarks && <p className="text-sm text-muted-foreground">{att.remarks}</p>}
                    </div>
                    <StatusBadge status={att.status} />
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-4">No attendance records</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
