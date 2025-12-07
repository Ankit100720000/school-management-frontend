"use client"

import { Plus, Edit, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { subjects } from "@/data/mock-data"

export default function SubjectsPage() {
  const columns = [
    { key: "code", header: "Code" },
    { key: "name", header: "Subject Name" },
    { key: "teacher", header: "Teacher" },
    {
      key: "classes",
      header: "Classes",
      render: (item: (typeof subjects)[0]) => item.classes.join(", "),
    },
    {
      key: "type",
      header: "Type",
      render: (item: (typeof subjects)[0]) => (
        <StatusBadge status={item.type} variant={item.type === "Core" ? "default" : "secondary"} />
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <Edit className="h-4 w-4" />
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
        title="Subjects"
        description="Manage subjects and curriculum"
        action={{
          label: "Add Subject",
          href: "/subjects/add",
          icon: Plus,
        }}
      />
      <DataTable data={subjects} columns={columns} searchKey="name" searchPlaceholder="Search subjects..." />
    </div>
  )
}
