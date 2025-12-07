"use client"

import { useState } from "react"
import { Plus, Edit, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DataTable } from "@/components/ui/data-table"

const feeStructure = [
  { id: "FS001", class: "Class 10", feeType: "Tuition Fee", amount: 5000, frequency: "Monthly", dueDay: 15 },
  { id: "FS002", class: "Class 10", feeType: "Lab Fee", amount: 1000, frequency: "Quarterly", dueDay: 1 },
  { id: "FS003", class: "Class 9", feeType: "Tuition Fee", amount: 4500, frequency: "Monthly", dueDay: 15 },
  { id: "FS004", class: "Class 9", feeType: "Lab Fee", amount: 800, frequency: "Quarterly", dueDay: 1 },
  { id: "FS005", class: "Class 8", feeType: "Tuition Fee", amount: 4000, frequency: "Monthly", dueDay: 15 },
  { id: "FS006", class: "All Classes", feeType: "Library Fee", amount: 500, frequency: "Annual", dueDay: 1 },
  { id: "FS007", class: "All Classes", feeType: "Sports Fee", amount: 300, frequency: "Annual", dueDay: 1 },
  { id: "FS008", class: "Transport", feeType: "Bus Fee", amount: 1200, frequency: "Monthly", dueDay: 10 },
  { id: "FS009", class: "Hostel", feeType: "Hostel Fee", amount: 800, frequency: "Monthly", dueDay: 5 },
]

export default function FeeStructurePage() {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [formData, setFormData] = useState({
    class: "",
    feeType: "",
    amount: "",
    frequency: "",
    dueDay: "",
  })

  const columns = [
    { key: "id", header: "ID" },
    { key: "class", header: "Class/Category" },
    { key: "feeType", header: "Fee Type" },
    {
      key: "amount",
      header: "Amount",
      render: (item: (typeof feeStructure)[0]) => `$${item.amount.toLocaleString()}`,
    },
    { key: "frequency", header: "Frequency" },
    {
      key: "dueDay",
      header: "Due Day",
      render: (item: (typeof feeStructure)[0]) => `Day ${item.dueDay}`,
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

  const handleSubmit = () => {
    console.log("Adding fee structure:", formData)
    setIsAddOpen(false)
    setFormData({ class: "", feeType: "", amount: "", frequency: "", dueDay: "" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fee Structure"
        description="Manage fee types and amounts for different classes"
        action={{
          label: "Add Fee Type",
          onClick: () => setIsAddOpen(true),
          icon: Plus,
        }}
      />

      <Card>
        <CardHeader>
          <CardTitle>Fee Structure</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={feeStructure}
            columns={columns}
            searchKey="feeType"
            searchPlaceholder="Search fee types..."
          />
        </CardContent>
      </Card>

      {/* Add Fee Type Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Fee Type</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Class/Category</Label>
              <Select value={formData.class} onValueChange={(value) => setFormData({ ...formData, class: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Classes">All Classes</SelectItem>
                  <SelectItem value="Class 10">Class 10</SelectItem>
                  <SelectItem value="Class 9">Class 9</SelectItem>
                  <SelectItem value="Class 8">Class 8</SelectItem>
                  <SelectItem value="Transport">Transport</SelectItem>
                  <SelectItem value="Hostel">Hostel</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fee Type</Label>
              <Input
                value={formData.feeType}
                onChange={(e) => setFormData({ ...formData, feeType: e.target.value })}
                placeholder="e.g., Tuition Fee"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="5000"
                />
              </div>
              <div className="space-y-2">
                <Label>Due Day</Label>
                <Input
                  type="number"
                  min="1"
                  max="31"
                  value={formData.dueDay}
                  onChange={(e) => setFormData({ ...formData, dueDay: e.target.value })}
                  placeholder="15"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Frequency</Label>
              <Select
                value={formData.frequency}
                onValueChange={(value) => setFormData({ ...formData, frequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                  <SelectItem value="Quarterly">Quarterly</SelectItem>
                  <SelectItem value="Annual">Annual</SelectItem>
                  <SelectItem value="One-time">One-time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>Add Fee Type</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
