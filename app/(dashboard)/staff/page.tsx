"use client"

import { useState } from "react"
import { Plus, Eye, Edit, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock staff data
const staff = [
  {
    id: "STF001",
    name: "John Parker",
    role: "Administrative Officer",
    department: "Administration",
    phone: "555-2001",
    email: "john.parker@school.com",
    joinDate: "2018-03-15",
    salary: 45000,
    status: "active",
  },
  {
    id: "STF002",
    name: "Mary Johnson",
    role: "Accountant",
    department: "Finance",
    phone: "555-2002",
    email: "mary.johnson@school.com",
    joinDate: "2019-06-01",
    salary: 50000,
    status: "active",
  },
  {
    id: "STF003",
    name: "Robert Lee",
    role: "Librarian",
    department: "Library",
    phone: "555-2003",
    email: "robert.lee@school.com",
    joinDate: "2017-09-10",
    salary: 40000,
    status: "active",
  },
  {
    id: "STF004",
    name: "Susan Williams",
    role: "Receptionist",
    department: "Administration",
    phone: "555-2004",
    email: "susan.williams@school.com",
    joinDate: "2020-01-15",
    salary: 35000,
    status: "active",
  },
  {
    id: "STF005",
    name: "James Brown",
    role: "IT Support",
    department: "IT",
    phone: "555-2005",
    email: "james.brown@school.com",
    joinDate: "2021-04-20",
    salary: 48000,
    status: "on_leave",
  },
  {
    id: "STF006",
    name: "Patricia Davis",
    role: "Nurse",
    department: "Medical",
    phone: "555-2006",
    email: "patricia.davis@school.com",
    joinDate: "2019-08-01",
    salary: 42000,
    status: "active",
  },
]

export default function StaffPage() {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    department: "",
    phone: "",
    email: "",
    salary: "",
  })

  const columns = [
    { key: "id", header: "Staff ID" },
    { key: "name", header: "Name" },
    { key: "role", header: "Role" },
    { key: "department", header: "Department" },
    { key: "phone", header: "Phone" },
    {
      key: "salary",
      header: "Salary",
      render: (item: (typeof staff)[0]) => `$${item.salary.toLocaleString()}`,
    },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof staff)[0]) => <StatusBadge status={item.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      render: (item: (typeof staff)[0]) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <Eye className="h-4 w-4" />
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

  const handleSubmit = () => {
    console.log("Adding staff:", formData)
    setIsAddOpen(false)
    setFormData({ name: "", role: "", department: "", phone: "", email: "", salary: "" })
  }

  return (
    <div>
      <PageHeader
        title="Staff Management"
        description="Manage all non-teaching staff members"
        action={{
          label: "Add Staff",
          onClick: () => setIsAddOpen(true),
          icon: Plus,
        }}
      />
      <DataTable data={staff} columns={columns} searchKey="name" searchPlaceholder="Search staff..." />

      {/* Add Staff Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Staff Member</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter full name"
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Input
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="Enter role"
              />
            </div>
            <div className="space-y-2">
              <Label>Department</Label>
              <Select
                value={formData.department}
                onValueChange={(value) => setFormData({ ...formData, department: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Administration">Administration</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Library">Library</SelectItem>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="Medical">Medical</SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="555-0000"
                />
              </div>
              <div className="space-y-2">
                <Label>Salary</Label>
                <Input
                  type="number"
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                  placeholder="40000"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@school.com"
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>Add Staff</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
