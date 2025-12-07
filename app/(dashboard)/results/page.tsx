"use client"

import { Download, Filter } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { results, exams, classes } from "@/data/mock-data"

export default function ResultsPage() {
  const columns = [
    { key: "studentId", header: "Student ID" },
    { key: "studentName", header: "Student Name" },
    { key: "class", header: "Class" },
    { key: "subject", header: "Subject" },
    {
      key: "marks",
      header: "Marks",
      render: (item: (typeof results)[0]) => `${item.marks}/${item.totalMarks}`,
    },
    {
      key: "grade",
      header: "Grade",
      render: (item: (typeof results)[0]) => <StatusBadge status={item.grade} variant="default" />,
    },
    { key: "remarks", header: "Remarks" },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Exam Results" description="View and manage examination results" />

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <Select defaultValue="unit1">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Exam" />
              </SelectTrigger>
              <SelectContent>
                {exams.map((exam) => (
                  <SelectItem key={exam.id} value={exam.id}>
                    {exam.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Class" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((cls) => (
                  <SelectItem key={cls.id} value={cls.name}>
                    {cls.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>Unit Test 1 Results</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={results}
            columns={columns}
            searchKey="studentName"
            searchPlaceholder="Search by student name..."
          />
        </CardContent>
      </Card>
    </div>
  )
}
