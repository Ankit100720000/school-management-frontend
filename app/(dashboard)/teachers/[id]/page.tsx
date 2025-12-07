"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Edit, Mail, Phone, MapPin, Calendar, BookOpen, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { teachers, subjects, classes } from "@/data/mock-data"
import Link from "next/link"

export default function TeacherProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const teacher = teachers.find((t) => t.id === id)

  const teacherSubjects = subjects.filter((s) => s.teacher === teacher?.name)
  const teacherClasses = classes.filter((c) => c.classTeacher === teacher?.name)

  if (!teacher) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh]">
        <p className="text-muted-foreground">Teacher not found</p>
        <Button className="mt-4" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{teacher.name}</h1>
          <p className="text-muted-foreground">Teacher ID: {teacher.id}</p>
        </div>
        <Button asChild>
          <Link href={`/teachers/${id}/edit`}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-primary">{teacher.name.charAt(0)}</span>
              </div>
              <h2 className="text-xl font-semibold">{teacher.name}</h2>
              <p className="text-muted-foreground">{teacher.subject}</p>
              <StatusBadge status={teacher.status} />

              <div className="w-full mt-6 space-y-3 text-left">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{teacher.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{teacher.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{teacher.address}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Joined: {teacher.joinDate}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Professional Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Professional Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">Qualification</p>
                  <p className="font-medium">{teacher.qualification}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Experience</p>
                  <p className="font-medium">{teacher.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Salary</p>
                  <p className="font-medium">${teacher.salary.toLocaleString()}/year</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subjects */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Subjects Taught
              </CardTitle>
            </CardHeader>
            <CardContent>
              {teacherSubjects.length > 0 ? (
                <div className="space-y-3">
                  {teacherSubjects.map((subject) => (
                    <div key={subject.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div>
                        <p className="font-medium">{subject.name}</p>
                        <p className="text-sm text-muted-foreground">Code: {subject.code}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Classes</p>
                        <p className="font-medium">{subject.classes.join(", ")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No subjects assigned</p>
              )}
            </CardContent>
          </Card>

          {/* Class Teacher */}
          {teacherClasses.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Class Teacher Of</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {teacherClasses.map((cls) => (
                    <div key={cls.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div>
                        <p className="font-medium">{cls.name}</p>
                        <p className="text-sm text-muted-foreground">{cls.room}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Students</p>
                        <p className="font-medium">{cls.totalStudents}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
