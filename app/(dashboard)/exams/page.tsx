"use client"

import { Plus, Calendar, FileText } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { exams } from "@/data/mock-data"
import Link from "next/link"

export default function ExamsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Examinations"
        description="Manage exam schedules and results"
        action={{
          label: "Schedule Exam",
          href: "/exams/add",
          icon: Plus,
        }}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {exams.map((exam) => (
          <Card key={exam.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{exam.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{exam.type}</p>
                </div>
                <StatusBadge status={exam.status} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {exam.startDate} - {exam.endDate}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span>Classes: {exam.classes.join(", ")}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  View Schedule
                </Button>
                <Button size="sm" className="flex-1" asChild>
                  <Link href="/results">View Results</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
