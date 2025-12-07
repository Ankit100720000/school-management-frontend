"use client"

import { Plus, Eye, Edit, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { teachers } from "@/data/mock-data"
import Link from "next/link"

export default function TeachersPage() {
  const columns = [
    { key: "id", header: "Teacher ID" },
    { key: "name", header: "Name" },
    { key: "subject", header: "Subject" },
    { key: "qualification", header: "Qualification" },
    { key: "experience", header: "Experience" },
    { key: "phone", header: "Phone" },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof teachers)[0]) => <StatusBadge status={item.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      render: (item: (typeof teachers)[0]) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/teachers/${item.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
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
        title="Teachers"
        description="Manage all teachers in your school"
        action={{
          label: "Add Teacher",
          href: "/teachers/add",
          icon: Plus,
        }}
      />
      <DataTable data={teachers} columns={columns} searchKey="name" searchPlaceholder="Search teachers..." />
    </div>
  )
}
