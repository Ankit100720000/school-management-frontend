"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { teachers } from "@/data/mock-data"
import { Check, X, Clock, Calendar } from "lucide-react"

export default function TeacherAttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [attendanceData, setAttendanceData] = useState<Record<string, string>>({})

  const markAttendance = (teacherId: string, status: string) => {
    setAttendanceData((prev) => ({ ...prev, [teacherId]: status }))
  }

  const getAttendanceStatus = (teacherId: string) => {
    return attendanceData[teacherId] || ""
  }

  const activeTeachers = teachers.filter((t) => t.status === "active")

  return (
    <div className="space-y-6">
      <PageHeader title="Teacher Attendance" description="Mark and manage teacher attendance" />

      {/* Date Selector */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="w-48">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
            <Button>
              <Calendar className="h-4 w-4 mr-2" />
              Load Attendance
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-chart-2">
                {Object.values(attendanceData).filter((s) => s === "present").length}
              </p>
              <p className="text-sm text-muted-foreground">Present</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-destructive">
                {Object.values(attendanceData).filter((s) => s === "absent").length}
              </p>
              <p className="text-sm text-muted-foreground">Absent</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-chart-3">
                {Object.values(attendanceData).filter((s) => s === "late").length}
              </p>
              <p className="text-sm text-muted-foreground">Late</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{activeTeachers.length - Object.keys(attendanceData).length}</p>
              <p className="text-sm text-muted-foreground">Not Marked</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance List */}
      <Card>
        <CardHeader>
          <CardTitle>Mark Teacher Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {activeTeachers.map((teacher) => (
              <div key={teacher.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-medium text-primary">{teacher.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium">{teacher.name}</p>
                    <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getAttendanceStatus(teacher.id) && <StatusBadge status={getAttendanceStatus(teacher.id)} />}
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant={getAttendanceStatus(teacher.id) === "present" ? "default" : "outline"}
                      className={getAttendanceStatus(teacher.id) === "present" ? "bg-accent hover:bg-accent/90" : ""}
                      onClick={() => markAttendance(teacher.id, "present")}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={getAttendanceStatus(teacher.id) === "absent" ? "default" : "outline"}
                      className={
                        getAttendanceStatus(teacher.id) === "absent" ? "bg-destructive hover:bg-destructive/90" : ""
                      }
                      onClick={() => markAttendance(teacher.id, "absent")}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={getAttendanceStatus(teacher.id) === "late" ? "default" : "outline"}
                      className={
                        getAttendanceStatus(teacher.id) === "late"
                          ? "bg-chart-3 hover:bg-chart-3/90 text-chart-3-foreground"
                          : ""
                      }
                      onClick={() => markAttendance(teacher.id, "late")}
                    >
                      <Clock className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-6">
            <Button>Save Attendance</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
