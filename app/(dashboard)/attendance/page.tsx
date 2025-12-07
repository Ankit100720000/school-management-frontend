"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/ui/status-badge"
import { students, classes } from "@/data/mock-data"
import { Check, X, Clock, Calendar } from "lucide-react"

export default function AttendancePage() {
  const [selectedClass, setSelectedClass] = useState("10-A")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [attendanceData, setAttendanceData] = useState<Record<string, string>>({})

  const filteredStudents = students.filter((s) => s.class === selectedClass)

  const markAttendance = (studentId: string, status: string) => {
    setAttendanceData((prev) => ({ ...prev, [studentId]: status }))
  }

  const getAttendanceStatus = (studentId: string) => {
    return attendanceData[studentId] || ""
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Student Attendance" description="Mark and manage daily attendance" />

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="w-48">
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Class" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.name.split(" ")[1]}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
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

      {/* Attendance Stats */}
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
              <p className="text-3xl font-bold">{filteredStudents.length - Object.keys(attendanceData).length}</p>
              <p className="text-sm text-muted-foreground">Not Marked</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance List */}
      <Card>
        <CardHeader>
          <CardTitle>Mark Attendance - {selectedClass}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredStudents.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-medium text-primary">{student.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">Roll #{student.rollNo}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getAttendanceStatus(student.id) && <StatusBadge status={getAttendanceStatus(student.id)} />}
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant={getAttendanceStatus(student.id) === "present" ? "default" : "outline"}
                      className={getAttendanceStatus(student.id) === "present" ? "bg-accent hover:bg-accent/90" : ""}
                      onClick={() => markAttendance(student.id, "present")}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={getAttendanceStatus(student.id) === "absent" ? "default" : "outline"}
                      className={
                        getAttendanceStatus(student.id) === "absent" ? "bg-destructive hover:bg-destructive/90" : ""
                      }
                      onClick={() => markAttendance(student.id, "absent")}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={getAttendanceStatus(student.id) === "late" ? "default" : "outline"}
                      className={
                        getAttendanceStatus(student.id) === "late"
                          ? "bg-chart-3 hover:bg-chart-3/90 text-chart-3-foreground"
                          : ""
                      }
                      onClick={() => markAttendance(student.id, "late")}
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
