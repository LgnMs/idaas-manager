"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { ManagerItem, UpdateManagerItem } from "@/types/manager"

interface EditModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: UpdateManagerItem) => Promise<void>
  item: ManagerItem | null
}

export function EditModal({ open, onOpenChange, onSubmit, item }: EditModalProps) {
  const [formData, setFormData] = useState<UpdateManagerItem>({
    id: "",
    name: "",
    email: "",
    role: "",
    department: "",
    status: "active",
    salary: 0
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (item) {
      setFormData({
        id: item.id,
        name: item.name,
        email: item.email,
        role: item.role,
        department: item.department,
        status: item.status,
        salary: item.salary
      })
    }
  }, [item])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.role || !formData.department) {
      return
    }

    try {
      setLoading(true)
      await onSubmit(formData)
      onOpenChange(false)
    } catch (error) {
      console.error("Failed to update item:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: keyof UpdateManagerItem, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Manager</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="edit-name" className="text-sm font-medium">
              Name *
            </label>
            <Input
              id="edit-name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter full name"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="edit-email" className="text-sm font-medium">
              Email *
            </label>
            <Input
              id="edit-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="edit-role" className="text-sm font-medium">
              Role *
            </label>
            <Input
              id="edit-role"
              value={formData.role}
              onChange={(e) => handleInputChange("role", e.target.value)}
              placeholder="Enter job role"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="edit-department" className="text-sm font-medium">
              Department *
            </label>
            <select
              id="edit-department"
              value={formData.department}
              onChange={(e) => handleInputChange("department", e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              required
            >
              <option value="">Select Department</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="edit-salary" className="text-sm font-medium">
              Salary
            </label>
            <Input
              id="edit-salary"
              type="number"
              value={formData.salary}
              onChange={(e) => handleInputChange("salary", parseInt(e.target.value) || 0)}
              placeholder="Enter salary"
              min="0"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="edit-status" className="text-sm font-medium">
              Status
            </label>
            <select
              id="edit-status"
              value={formData.status}
              onChange={(e) => handleInputChange("status", e.target.value as "active" | "inactive")}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Manager"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}