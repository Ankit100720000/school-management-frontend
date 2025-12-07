"use client"

import { Plus, Eye, Edit, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { students } from "@/data/mock-data"
import Link from "next/link"

export default function StudentsPage() {
  const columns = [
    { key: "id", header: "Student ID" },
    { key: "name", header: "Name" },
    { key: "class", header: "Class" },
    { key: "rollNo", header: "Roll No" },
    { key: "gender", header: "Gender" },
    { key: "parentName", header: "Parent Name" },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof students)[0]) => <StatusBadge status={item.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      render: (item: (typeof students)[0]) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/students/${item.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/students/${item.id}/edit`}>
              <Edit className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Students"
        description="Manage all students in your school"
        action={{
          label: "Add Student",
          href: "/students/add",
          icon: Plus,
        }}
      />
      <DataTable data={students} columns={columns} searchKey="name" searchPlaceholder="Search students..." />
    </div>
  )
}
