"use client"

import { useState } from "react"
import { Plus, Download, Printer, Filter } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { fees, students } from "@/data/mock-data"

export default function FeesPage() {
  const [isCollectOpen, setIsCollectOpen] = useState(false)

  const columns = [
    { key: "id", header: "Receipt ID" },
    { key: "studentName", header: "Student" },
    { key: "class", header: "Class" },
    { key: "feeType", header: "Fee Type" },
    {
      key: "amount",
      header: "Amount",
      render: (item: (typeof fees)[0]) => `$${item.amount}`,
    },
    { key: "dueDate", header: "Due Date" },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof fees)[0]) => <StatusBadge status={item.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      render: (item: (typeof fees)[0]) => (
        <div className="flex items-center gap-1">
          {item.status === "paid" && (
            <Button variant="ghost" size="sm">
              <Printer className="h-4 w-4 mr-1" />
              Receipt
            </Button>
          )}
          {item.status !== "paid" && (
            <Button variant="ghost" size="sm" onClick={() => setIsCollectOpen(true)}>
              Collect
            </Button>
          )}
        </div>
      ),
    },
  ]

  const totalCollected = fees.filter((f) => f.status === "paid").reduce((sum, f) => sum + f.amount, 0)
  const totalPending = fees.filter((f) => f.status === "pending").reduce((sum, f) => sum + f.amount, 0)
  const totalOverdue = fees.filter((f) => f.status === "overdue").reduce((sum, f) => sum + f.amount, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fee Management"
        description="Manage fee collection and records"
        action={{
          label: "Collect Fee",
          onClick: () => setIsCollectOpen(true),
          icon: Plus,
        }}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Collected</p>
                <p className="text-2xl font-bold text-accent">${totalCollected.toLocaleString()}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Download className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-chart-3">${totalPending.toLocaleString()}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                <Filter className="h-6 w-6 text-chart-3" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold text-destructive">${totalOverdue.toLocaleString()}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                <Filter className="h-6 w-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fee Table */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Records</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={fees}
            columns={columns}
            searchKey="studentName"
            searchPlaceholder="Search by student name..."
          />
        </CardContent>
      </Card>

      {/* Collect Fee Dialog */}
      <Dialog open={isCollectOpen} onOpenChange={setIsCollectOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Collect Fee</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Student</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select student" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name} - {student.class}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fee Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select fee type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tuition">Tuition Fee</SelectItem>
                  <SelectItem value="lab">Lab Fee</SelectItem>
                  <SelectItem value="transport">Transport Fee</SelectItem>
                  <SelectItem value="hostel">Hostel Fee</SelectItem>
                  <SelectItem value="exam">Exam Fee</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Amount</Label>
              <Input type="number" placeholder="Enter amount" />
            </div>
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="check">Check</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setIsCollectOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsCollectOpen(false)}>Collect Payment</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
