"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/auth-context"
import { canAccessRoute } from "@/lib/role-permissions"
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarCheck,
  DollarSign,
  BookOpen,
  FileText,
  Clock,
  ClipboardList,
  Library,
  Bus,
  Building,
  Package,
  MessageSquare,
  UserPlus,
  Award,
  Home,
  ChevronDown,
  Menu,
  X,
  LogOut,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavItem {
  title: string
  href: string
  icon: React.ElementType
  children?: { title: string; href: string }[]
}

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    title: "Students",
    href: "/students",
    icon: GraduationCap,
    children: [
      { title: "All Students", href: "/students" },
      { title: "Add Student", href: "/students/add" },
    ],
  },
  {
    title: "Teachers",
    href: "/teachers",
    icon: Users,
    children: [
      { title: "All Teachers", href: "/teachers" },
      { title: "Add Teacher", href: "/teachers/add" },
    ],
  },
  { title: "Staff", href: "/staff", icon: Users },
  {
    title: "Attendance",
    href: "/attendance",
    icon: CalendarCheck,
    children: [
      { title: "Student Attendance", href: "/attendance" },
      { title: "Teacher Attendance", href: "/attendance/teachers" },
    ],
  },
  {
    title: "Fees",
    href: "/fees",
    icon: DollarSign,
    children: [
      { title: "Fee Collection", href: "/fees" },
      { title: "Fee Structure", href: "/fees/structure" },
    ],
  },
  { title: "Classes", href: "/classes", icon: BookOpen },
  { title: "Subjects", href: "/subjects", icon: FileText },
  {
    title: "Exams",
    href: "/exams",
    icon: ClipboardList,
    children: [
      { title: "Exam Schedule", href: "/exams" },
      { title: "Results", href: "/results" },
    ],
  },
  { title: "Timetable", href: "/timetable", icon: Clock },
  { title: "Homework", href: "/homework", icon: ClipboardList },
  { title: "Library", href: "/library", icon: Library },
  { title: "Transport", href: "/transport", icon: Bus },
  { title: "Hostel", href: "/hostel", icon: Building },
  { title: "Inventory", href: "/inventory", icon: Package },
  { title: "Communication", href: "/communication", icon: MessageSquare },
  { title: "Admissions", href: "/admissions", icon: UserPlus },
  { title: "Certificates", href: "/certificates", icon: Award },
  { title: "Portal", href: "/portal", icon: Home },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]))
  }

  const filteredNavItems = navItems.filter((item) => user && canAccessRoute(user.role, item.href))

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar text-sidebar-foreground transition-transform duration-300 flex flex-col",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-semibold text-lg">EduManage</h1>
            <p className="text-xs text-sidebar-foreground/60">School Management</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {filteredNavItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
              const isExpanded = expandedItems.includes(item.title)
              const Icon = item.icon

              return (
                <li key={item.title}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleExpand(item.title)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
                          isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4" />
                          {item.title}
                        </span>
                        <ChevronDown className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-180")} />
                      </button>
                      {isExpanded && (
                        <ul className="mt-1 ml-4 space-y-1 border-l border-sidebar-border pl-4">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                  "block rounded-lg px-3 py-2 text-sm transition-colors",
                                  pathname === child.href
                                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                    : "hover:bg-sidebar-accent/50",
                                )}
                              >
                                {child.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                        isActive ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent/50",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.title}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User section */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-9 w-9 rounded-full bg-sidebar-accent flex items-center justify-center">
              <span className="text-sm font-medium">{user?.name?.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-sidebar-foreground/60 capitalize">{user?.role?.replace("_", " ")}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="flex-1 justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
              asChild
            >
              <Link href="/settings">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
