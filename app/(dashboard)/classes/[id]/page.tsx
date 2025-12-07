"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Edit, Users, BookOpen, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { classes, students, subjects } from "@/data/mock-data"
import Link from "next/link"

export default function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const classData = classes.find((c) => c.id === id)

  const classStudents = students.filter((s) => s.class === classData?.name.split(" ")[1])
  const classSubjects = subjects.filter((s) => s.classes.includes(classData?.name.split(" ")[1] || ""))

  if (!classData) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh]">
        <p className="text-muted-foreground">Class not found</p>
        <Button className="mt-4" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    )
  }

  const studentColumns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
    { key: "rollNo", header: "Roll No" },
    { key: "gender", header: "Gender" },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof students)[0]) => <StatusBadge status={item.status} />,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{classData.name}</h1>
          <p className="text-muted-foreground">{classData.room}</p>
        </div>
        <Button asChild>
          <Link href={`/classes/${id}/edit`}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Class
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Students</p>
                <p className="text-2xl font-bold">{classData.totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Subjects</p>
                <p className="text-2xl font-bold">{classSubjects.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-chart-3" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Grade</p>
                <p className="text-2xl font-bold">{classData.grade}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <p className="text-sm text-muted-foreground">Class Teacher</p>
              <p className="text-lg font-bold">{classData.classTeacher}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Students List */}
      <Card>
        <CardHeader>
          <CardTitle>Students ({classStudents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={classStudents}
            columns={studentColumns}
            searchKey="name"
            searchPlaceholder="Search students..."
          />
        </CardContent>
      </Card>

      {/* Subjects */}
      <Card>
        <CardHeader>
          <CardTitle>Subjects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {classSubjects.map((subject) => (
              <div key={subject.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div>
                  <p className="font-medium">{subject.name}</p>
                  <p className="text-sm text-muted-foreground">{subject.teacher}</p>
                </div>
                <StatusBadge status={subject.type} variant={subject.type === "Core" ? "default" : "secondary"} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
