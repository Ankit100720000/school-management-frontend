"use client"

import { FileText, CreditCard, Award, Download, Printer } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { students } from "@/data/mock-data"

export default function CertificatesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Certificates" description="Generate ID cards, transfer certificates, and other documents" />

      <Tabs defaultValue="idcard" className="space-y-6">
        <TabsList>
          <TabsTrigger value="idcard" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            ID Card
          </TabsTrigger>
          <TabsTrigger value="tc" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Transfer Certificate
          </TabsTrigger>
          <TabsTrigger value="bonafide" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            Bonafide Certificate
          </TabsTrigger>
        </TabsList>

        <TabsContent value="idcard">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Generate ID Card</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Student</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Search and select student" />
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
                  <Label>Academic Year</Label>
                  <Select defaultValue="2024-25">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2023-24">2023-24</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Printer className="h-4 w-4 mr-2" />
                    Print
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* ID Card Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[1.6/1] rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 p-6 flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-xl font-bold text-primary-foreground">E</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">EduManage School</h3>
                      <p className="text-xs text-muted-foreground">123 Education Street</p>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center gap-4">
                    <div className="h-20 w-20 rounded-lg bg-muted flex items-center justify-center">
                      <span className="text-2xl">📷</span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold">Student Name</p>
                      <p className="text-sm text-muted-foreground">Class: 10-A</p>
                      <p className="text-sm text-muted-foreground">Roll: 101</p>
                      <p className="text-sm text-muted-foreground">ID: STU001</p>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground text-center mt-4 pt-2 border-t border-border">
                    Valid for Academic Year 2024-25
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tc">
          <Card>
            <CardHeader>
              <CardTitle>Generate Transfer Certificate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="space-y-2">
                <Label>Select Student</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Search and select student" />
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
                <Label>Reason for Transfer</Label>
                <Input placeholder="Enter reason" />
              </div>
              <div className="space-y-2">
                <Label>Date of Leaving</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Conduct</Label>
                <Select defaultValue="good">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Excellent</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="satisfactory">Satisfactory</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Generate TC
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bonafide">
          <Card>
            <CardHeader>
              <CardTitle>Generate Bonafide Certificate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="space-y-2">
                <Label>Select Student</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Search and select student" />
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
                <Label>Purpose</Label>
                <Input placeholder="e.g., Bank Account, Scholarship, etc." />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Generate Certificate
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
