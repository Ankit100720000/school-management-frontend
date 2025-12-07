"use client"

import { Plus, Users, Eye } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { classes } from "@/data/mock-data"
import Link from "next/link"

export default function ClassesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Classes"
        description="Manage all classes and sections"
        action={{
          label: "Add Class",
          href: "/classes/add",
          icon: Plus,
        }}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => (
          <Card key={cls.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{cls.name}</h3>
                  <p className="text-sm text-muted-foreground">{cls.room}</p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Class Teacher:</span>
                  <span className="font-medium">{cls.classTeacher}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Students:</span>
                  <span className="font-medium">{cls.totalStudents}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Grade:</span>
                  <span className="font-medium">{cls.grade}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="ghost" size="sm" className="w-full" asChild>
                  <Link href={`/classes/${cls.id}`}>
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
