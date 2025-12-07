"use client"

import { GraduationCap, Users, BookOpen, DollarSign, TrendingUp, CalendarCheck, Clock, Bell } from "lucide-react"
import { StatCard } from "@/components/ui/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { dashboardStats, students } from "@/data/mock-data"
import { StatusBadge } from "@/components/ui/status-badge"
import { useAuth } from "@/context/auth-context"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const enrollmentData = [
  { month: "Jan", students: 750 },
  { month: "Feb", students: 780 },
  { month: "Mar", students: 800 },
  { month: "Apr", students: 820 },
  { month: "May", students: 840 },
  { month: "Jun", students: 856 },
]

const attendanceData = [
  { day: "Mon", present: 92, absent: 8 },
  { day: "Tue", present: 95, absent: 5 },
  { day: "Wed", present: 88, absent: 12 },
  { day: "Thu", present: 94, absent: 6 },
  { day: "Fri", present: 90, absent: 10 },
]

const feeData = [
  { name: "Paid", value: 89.2, color: "var(--chart-2)" },
  { name: "Pending", value: 7.3, color: "var(--chart-3)" },
  { name: "Overdue", value: 3.5, color: "var(--chart-5)" },
]

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(" ")[0]}!</h1>
        <p className="text-muted-foreground">Here is an overview of your school today.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Students"
          value={dashboardStats.totalStudents.toLocaleString()}
          change={`+${dashboardStats.studentGrowth}% from last month`}
          changeType="positive"
          icon={GraduationCap}
          iconColor="bg-chart-1/10 text-chart-1"
        />
        <StatCard
          title="Total Teachers"
          value={dashboardStats.totalTeachers}
          change={`+${dashboardStats.teacherGrowth}% from last month`}
          changeType="positive"
          icon={Users}
          iconColor="bg-chart-2/10 text-chart-2"
        />
        <StatCard
          title="Total Classes"
          value={dashboardStats.totalClasses}
          change="6 sections active"
          changeType="neutral"
          icon={BookOpen}
          iconColor="bg-chart-3/10 text-chart-3"
        />
        <StatCard
          title="Revenue"
          value={`$${(dashboardStats.totalRevenue / 1000).toFixed(0)}K`}
          change={`${dashboardStats.feeCollection}% collected`}
          changeType="positive"
          icon={DollarSign}
          iconColor="bg-chart-4/10 text-chart-4"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Enrollment Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Student Enrollment Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={enrollmentData}>
                  <defs>
                    <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--card-foreground)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="students"
                    stroke="var(--chart-1)"
                    strokeWidth={2}
                    fill="url(#colorStudents)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarCheck className="h-5 w-5 text-primary" />
              Weekly Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--card-foreground)",
                    }}
                  />
                  <Bar dataKey="present" name="Present %" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="absent" name="Absent %" fill="var(--chart-5)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity and Fee Status */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Students */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Student Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {students.slice(0, 5).map((student) => (
                <div key={student.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">{student.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {student.class} • Roll #{student.rollNo}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={student.status} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fee Collection Status */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Collection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={feeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {feeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--card-foreground)",
                    }}
                    formatter={(value: number) => [`${value}%`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {feeData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Events & Notifications */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-lg bg-muted/30">
                <div className="flex flex-col items-center justify-center rounded-lg bg-primary/10 p-2 min-w-[50px]">
                  <span className="text-xs text-primary font-medium">JAN</span>
                  <span className="text-lg font-bold text-primary">15</span>
                </div>
                <div>
                  <p className="font-medium">Parent-Teacher Meeting</p>
                  <p className="text-sm text-muted-foreground">10:00 AM - Auditorium</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-lg bg-muted/30">
                <div className="flex flex-col items-center justify-center rounded-lg bg-chart-2/10 p-2 min-w-[50px]">
                  <span className="text-xs text-chart-2 font-medium">JAN</span>
                  <span className="text-lg font-bold text-chart-2">20</span>
                </div>
                <div>
                  <p className="font-medium">Unit Test 2 Begins</p>
                  <p className="text-sm text-muted-foreground">All Classes</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-lg bg-muted/30">
                <div className="flex flex-col items-center justify-center rounded-lg bg-chart-3/10 p-2 min-w-[50px]">
                  <span className="text-xs text-chart-3 font-medium">FEB</span>
                  <span className="text-lg font-bold text-chart-3">01</span>
                </div>
                <div>
                  <p className="font-medium">Annual Sports Day</p>
                  <p className="text-sm text-muted-foreground">Sports Ground</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Recent Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <div className="h-2 w-2 mt-2 rounded-full bg-chart-1" />
                <div>
                  <p className="font-medium">New admission request</p>
                  <p className="text-sm text-muted-foreground">John Doe requested admission for Class 5</p>
                  <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <div className="h-2 w-2 mt-2 rounded-full bg-chart-2" />
                <div>
                  <p className="font-medium">Fee payment received</p>
                  <p className="text-sm text-muted-foreground">Emma Wilson paid tuition fee</p>
                  <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <div className="h-2 w-2 mt-2 rounded-full bg-chart-5" />
                <div>
                  <p className="font-medium">Leave request pending</p>
                  <p className="text-sm text-muted-foreground">Mr. David Brown requested 3 days leave</p>
                  <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
