"use client"

import { Plus, Calendar, Clock, BookOpen } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { homework } from "@/data/mock-data"

export default function HomeworkPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Homework & Assignments"
        description="Manage homework and assignments"
        action={{
          label: "Add Assignment",
          href: "/homework/add",
          icon: Plus,
        }}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {homework.map((hw) => (
          <Card key={hw.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{hw.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {hw.subject} • {hw.class}
                  </p>
                </div>
                <StatusBadge status={hw.status} />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{hw.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span>Teacher: {hw.teacher}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Assigned: {hw.assignedDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>Due: {hw.dueDate}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  View Submissions
                </Button>
                <Button size="sm" className="flex-1">
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
