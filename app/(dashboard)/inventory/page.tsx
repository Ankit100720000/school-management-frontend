"use client"

import { Plus, Package, AlertTriangle } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { inventory } from "@/data/mock-data"

export default function InventoryPage() {
  const columns = [
    { key: "id", header: "Item ID" },
    { key: "item", header: "Item Name" },
    { key: "category", header: "Category" },
    { key: "quantity", header: "Total Qty" },
    { key: "available", header: "Available" },
    { key: "location", header: "Location" },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof inventory)[0]) => <StatusBadge status={item.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <Button variant="ghost" size="sm">
          Update
        </Button>
      ),
    },
  ]

  const lowStockItems = inventory.filter((i) => i.status === "low")

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventory Management"
        description="Manage school inventory and supplies"
        action={{
          label: "Add Item",
          href: "/inventory/add",
          icon: Plus,
        }}
      />

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Card className="border-warning bg-warning/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-warning-foreground" />
              <div>
                <p className="font-medium text-warning-foreground">Low Stock Alert</p>
                <p className="text-sm text-muted-foreground">
                  {lowStockItems.length} item(s) are running low on stock: {lowStockItems.map((i) => i.item).join(", ")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Inventory Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable data={inventory} columns={columns} searchKey="item" searchPlaceholder="Search items..." />
        </CardContent>
      </Card>
    </div>
  )
}
