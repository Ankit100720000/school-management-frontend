import type { UserRole } from "@/context/auth-context"

export const rolePermissions: Record<UserRole, string[]> = {
  admin: [
    "/dashboard",
    "/students",
    "/teachers",
    "/staff",
    "/attendance",
    "/fees",
    "/classes",
    "/subjects",
    "/exams",
    "/results",
    "/timetable",
    "/homework",
    "/library",
    "/transport",
    "/hostel",
    "/inventory",
    "/communication",
    "/admissions",
    "/certificates",
    "/reports",
    "/settings",
  ],
  principal: [
    "/dashboard",
    "/students",
    "/teachers",
    "/staff",
    "/attendance",
    "/fees",
    "/classes",
    "/subjects",
    "/exams",
    "/results",
    "/timetable",
    "/homework",
    "/library",
    "/transport",
    "/hostel",
    "/inventory",
    "/communication",
    "/admissions",
    "/certificates",
    "/reports",
  ],
  accountant: ["/dashboard", "/fees", "/reports"],
  teacher: [
    "/dashboard",
    "/students",
    "/attendance",
    "/classes",
    "/subjects",
    "/exams",
    "/results",
    "/timetable",
    "/homework",
    "/communication",
  ],
  clerk: ["/dashboard", "/students", "/attendance", "/admissions", "/certificates"],
  librarian: ["/dashboard", "/library"],
  transport_manager: ["/dashboard", "/transport"],
  hostel_warden: ["/dashboard", "/hostel"],
  parent: ["/dashboard", "/portal", "/fees", "/results", "/attendance", "/communication"],
  student: ["/dashboard", "/portal", "/results", "/attendance", "/timetable", "/homework", "/library"],
}

export function canAccessRoute(role: UserRole, route: string): boolean {
  const allowedRoutes = rolePermissions[role]
  return allowedRoutes.some((r) => route.startsWith(r))
}

export function getDefaultRoute(role: UserRole): string {
  return "/dashboard"
}
