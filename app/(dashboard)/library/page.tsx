"use client"

import { Plus, BookOpen, BookCopy } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { libraryBooks } from "@/data/mock-data"

export default function LibraryPage() {
  const columns = [
    { key: "id", header: "Book ID" },
    { key: "title", header: "Title" },
    { key: "author", header: "Author" },
    { key: "isbn", header: "ISBN" },
    { key: "category", header: "Category" },
    {
      key: "available",
      header: "Availability",
      render: (item: (typeof libraryBooks)[0]) => (
        <span className={item.available > 0 ? "text-accent" : "text-destructive"}>
          {item.available}/{item.copies}
        </span>
      ),
    },
    { key: "location", header: "Location" },
    {
      key: "actions",
      header: "Actions",
      render: (item: (typeof libraryBooks)[0]) => (
        <Button variant="ghost" size="sm" disabled={item.available === 0}>
          Issue
        </Button>
      ),
    },
  ]

  const totalBooks = libraryBooks.reduce((sum, b) => sum + b.copies, 0)
  const availableBooks = libraryBooks.reduce((sum, b) => sum + b.available, 0)
  const issuedBooks = totalBooks - availableBooks

  return (
    <div className="space-y-6">
      <PageHeader
        title="Library Management"
        description="Manage books and library resources"
        action={{
          label: "Add Book",
          href: "/library/add",
          icon: Plus,
        }}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Books</p>
                <p className="text-2xl font-bold">{totalBooks}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-accent">{availableBooks}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                <BookCopy className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Issued</p>
                <p className="text-2xl font-bold text-chart-3">{issuedBooks}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-chart-3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Books Table */}
      <Card>
        <CardHeader>
          <CardTitle>Book Catalog</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={libraryBooks}
            columns={columns}
            searchKey="title"
            searchPlaceholder="Search books by title..."
          />
        </CardContent>
      </Card>
    </div>
  )
}
