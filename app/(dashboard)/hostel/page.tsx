"use client"

import { Plus } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { hostelRooms } from "@/data/mock-data"

export default function HostelPage() {
  const totalRooms = hostelRooms.length
  const occupiedRooms = hostelRooms.filter((r) => r.occupied > 0).length
  const totalCapacity = hostelRooms.reduce((sum, r) => sum + r.capacity, 0)
  const totalOccupied = hostelRooms.reduce((sum, r) => sum + r.occupied, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hostel Management"
        description="Manage hostel rooms and allocations"
        action={{
          label: "Add Room",
          href: "/hostel/add",
          icon: Plus,
        }}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{totalRooms}</p>
              <p className="text-sm text-muted-foreground">Total Rooms</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">{occupiedRooms}</p>
              <p className="text-sm text-muted-foreground">Occupied</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-chart-3">
                {totalOccupied}/{totalCapacity}
              </p>
              <p className="text-sm text-muted-foreground">Students</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{totalCapacity - totalOccupied}</p>
              <p className="text-sm text-muted-foreground">Available Beds</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rooms */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {hostelRooms.map((room) => (
          <Card key={room.id} className={room.occupied === room.capacity ? "border-accent" : ""}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold">{room.roomNo}</h3>
                  <p className="text-sm text-muted-foreground">{room.block}</p>
                </div>
                <StatusBadge
                  status={room.occupied === room.capacity ? "Full" : room.occupied > 0 ? "Partial" : "Empty"}
                  variant={room.occupied === room.capacity ? "success" : room.occupied > 0 ? "warning" : "secondary"}
                />
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span>{room.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Occupancy:</span>
                  <span>
                    {room.occupied}/{room.capacity}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Fee:</span>
                  <span>${room.monthlyFee}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
