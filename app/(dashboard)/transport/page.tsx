"use client"

import { Plus, Bus, MapPin, Users, Clock } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { transportRoutes } from "@/data/mock-data"

export default function TransportPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Transport Management"
        description="Manage school transport routes and vehicles"
        action={{
          label: "Add Route",
          href: "/transport/add",
          icon: Plus,
        }}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {transportRoutes.map((route) => (
          <Card key={route.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{route.routeName}</CardTitle>
                  <p className="text-sm text-muted-foreground">Route {route.routeNo}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bus className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>Driver: {route.driver}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bus className="h-4 w-4 text-muted-foreground" />
                  <span>Vehicle: {route.vehicle}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>
                    Students: {route.students}/{route.capacity}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>Start Time: {route.startTime}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span>Stops: {route.stops.join(" → ")}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  View Map
                </Button>
                <Button size="sm" className="flex-1">
                  Edit Route
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
