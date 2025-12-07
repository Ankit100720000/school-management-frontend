"use client"

import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { timetable, classes } from "@/data/mock-data"
import { useState } from "react"

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

export default function TimetablePage() {
  const [selectedClass, setSelectedClass] = useState("10-A")
  const currentTimetable = timetable[0] // Using first timetable as example

  return (
    <div className="space-y-6">
      <PageHeader title="Timetable" description="View and manage class schedules" />

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <CardTitle>Class Schedule</CardTitle>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-48">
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
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted/50">
                  <th className="border border-border p-3 text-left font-semibold">Time</th>
                  {days.map((day) => (
                    <th key={day} className="border border-border p-3 text-left font-semibold">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentTimetable.periods.map((period, index) => (
                  <tr key={index} className={period.subject === "Lunch Break" ? "bg-muted/30" : ""}>
                    <td className="border border-border p-3 font-medium text-sm">{period.time}</td>
                    {days.map((day) => (
                      <td key={day} className="border border-border p-3">
                        {period.subject === "Lunch Break" ? (
                          <span className="text-muted-foreground text-sm">Lunch Break</span>
                        ) : (
                          <div className="space-y-1">
                            <p className="font-medium text-sm">{period.subject}</p>
                            <p className="text-xs text-muted-foreground">{period.teacher}</p>
                            <p className="text-xs text-muted-foreground">{period.room}</p>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
