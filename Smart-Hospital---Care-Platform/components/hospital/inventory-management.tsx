"use client"

import { useEffect, useMemo, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"

type InventoryCategory = "Medicine" | "Equipment" | "Supplies" | "Consumables"

type InventoryItem = {
  id: string
  hospital_id: string
  item_name: string
  category: InventoryCategory
  description: string | null
  current_stock: number
  min_stock_level: number
  max_stock_level: number
  unit: string
  unit_cost: string | null
  supplier: string | null
  expiry_date: string | null
  batch_number: string | null
  last_restocked_date: string | null
  is_active: boolean | null
  created_at: string
  updated_at: string
}

type NewItemForm = {
  item_name: string
  category: InventoryCategory | ""
  description: string
  current_stock: string
  min_stock_level: string
  max_stock_level: string
  unit: string
  unit_cost: string
  supplier: string
  expiry_date: string
  batch_number: string
  last_restocked_date: string
}

function isExpiringSoon(expiry: string | null, days = 30) {
  if (!expiry) return false
  const exp = new Date(expiry)
  const now = new Date()
  const diff = exp.getTime() - now.getTime()
  const diffDays = diff / (1000 * 60 * 60 * 24)
  return diffDays >= 0 && diffDays <= days
}

function InventoryManagement() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<InventoryCategory | "All">("All")
  const [statusFilter, setStatusFilter] = useState<"all" | "low" | "ok" | "over">("all")
  const [search, setSearch] = useState("")

  // dialog + form state
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [form, setForm] = useState<NewItemForm>({
    item_name: "",
    category: "",
    description: "",
    current_stock: "",
    min_stock_level: "",
    max_stock_level: "",
    unit: "",
    unit_cost: "",
    supplier: "",
    expiry_date: "",
    batch_number: "",
    last_restocked_date: "",
  })

  useEffect(() => {
    async function fetchInventory() {
      try {
        setLoading(true)
        setError(null)

        const res = await api.get<InventoryItem[]>("/api/inventory")
        setItems(res.data)

        console.log("Inventory items fetched from API:", res.data.length)
      } catch (err) {
        console.error("Failed to load inventory", err)
        setError("Failed to load inventory from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchInventory()

    const interval = setInterval(fetchInventory, 60000)
    return () => clearInterval(interval)
  }, [])

  const stats = useMemo(() => {
    const totalItems = items.length
    let lowStock = 0
    let overStock = 0
    let expiringSoon = 0

    for (const item of items) {
      if (item.current_stock <= item.min_stock_level) lowStock += 1
      if (item.current_stock > item.max_stock_level) overStock += 1
      if (isExpiringSoon(item.expiry_date)) expiringSoon += 1
    }

    return { totalItems, lowStock, overStock, expiringSoon }
  }, [items])

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (categoryFilter !== "All" && item.category !== categoryFilter) return false

      const isLow = item.current_stock <= item.min_stock_level
      const isOver = item.current_stock > item.max_stock_level

      if (statusFilter === "low" && !isLow) return false
      if (statusFilter === "over" && !isOver) return false
      if (statusFilter === "ok" && (isLow || isOver)) return false

      if (search.trim()) {
        const s = search.toLowerCase()
        const combined =
          `${item.item_name} ${item.category} ${item.supplier ?? ""} ${item.batch_number ?? ""}`.toLowerCase()
        if (!combined.includes(s)) return false
      }

      return true
    })
  }, [items, categoryFilter, statusFilter, search])

  const getStockBadgeVariant = (item: InventoryItem) => {
    if (item.current_stock <= item.min_stock_level) return "destructive"
    if (item.current_stock > item.max_stock_level) return "outline"
    return "secondary"
  }

  const getStockLabel = (item: InventoryItem) => {
    if (item.current_stock <= item.min_stock_level) return "Low"
    if (item.current_stock > item.max_stock_level) return "Over"
    return "OK"
  }

  async function handleCreateItem(e: React.FormEvent) {
    e.preventDefault()
    setSaveError(null)

    if (!form.item_name || !form.unit || !form.category) {
      setSaveError("Please fill item name, category and unit.")
      return
    }

    try {
      setIsSaving(true)

      const payload = {
        item_name: form.item_name,
        category: form.category,
        description: form.description || null,
        current_stock: form.current_stock ? Number(form.current_stock) : 0,
        min_stock_level: form.min_stock_level ? Number(form.min_stock_level) : 0,
        max_stock_level: form.max_stock_level ? Number(form.max_stock_level) : 0,
        unit: form.unit,
        unit_cost: form.unit_cost ? Number(form.unit_cost) : null,
        supplier: form.supplier || null,
        expiry_date: form.expiry_date || null,
        batch_number: form.batch_number || null,
        last_restocked_date: form.last_restocked_date || null,
      }

      const res = await api.post<InventoryItem>("/api/inventory", payload)

      // prepend the newly created item
      setItems((prev) => [res.data, ...prev])

      // reset and close
      setForm({
        item_name: "",
        category: "",
        description: "",
        current_stock: "",
        min_stock_level: "",
        max_stock_level: "",
        unit: "",
        unit_cost: "",
        supplier: "",
        expiry_date: "",
        batch_number: "",
        last_restocked_date: "",
      })
      setIsDialogOpen(false)
    } catch (err: any) {
      console.error("Failed to create inventory item", err)
      setSaveError(
        err?.response?.data?.error ??
          err?.response?.data?.details ??
          "Failed to create inventory item."
      )
    } finally {
      setIsSaving(false)
    }
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Inventory Management</CardTitle>
          <CardDescription>Loading hospital inventory…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching inventory from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Inventory Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-destructive mb-4">{error}</p>
          <Button
            variant="outline"
            className="bg-transparent"
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="font-serif">Inventory Management</CardTitle>
          <CardDescription>
            Monitor medicine, equipment and consumable stock levels
          </CardDescription>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Total items: {stats.totalItems}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Low stock: {stats.lowStock}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Over stock: {stats.overStock}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Expiring soon: {stats.expiringSoon}
            </Badge>
          </div>

          {/* Add Item dialog */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">Add Item</Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Inventory Item</DialogTitle>
                <DialogDescription>
                  Create a new inventory record. 
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleCreateItem} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="item_name">Item name</Label>
                    <Input
                      id="item_name"
                      value={form.item_name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, item_name: e.target.value }))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <Label>Category</Label>
                    <Select
                      value={form.category}
                      onValueChange={(v) =>
                        setForm((f) => ({ ...f, category: v as InventoryCategory }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Medicine">Medicine</SelectItem>
                        <SelectItem value="Equipment">Equipment</SelectItem>
                        <SelectItem value="Supplies">Supplies</SelectItem>
                        <SelectItem value="Consumables">Consumables</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="current_stock">Current stock</Label>
                    <Input
                      id="current_stock"
                      type="number"
                      value={form.current_stock}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, current_stock: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="unit">Unit</Label>
                    <Input
                      id="unit"
                      placeholder="vials, boxes, pcs…"
                      value={form.unit}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, unit: e.target.value }))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="min_stock_level">Min stock</Label>
                    <Input
                      id="min_stock_level"
                      type="number"
                      value={form.min_stock_level}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, min_stock_level: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="max_stock_level">Max stock</Label>
                    <Input
                      id="max_stock_level"
                      type="number"
                      value={form.max_stock_level}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, max_stock_level: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="unit_cost">Unit cost</Label>
                    <Input
                      id="unit_cost"
                      type="number"
                      step="0.01"
                      value={form.unit_cost}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, unit_cost: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input
                      id="supplier"
                      value={form.supplier}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, supplier: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="expiry_date">Expiry date</Label>
                    <Input
                      id="expiry_date"
                      type="date"
                      value={form.expiry_date}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, expiry_date: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="last_restocked_date">Last restocked</Label>
                    <Input
                      id="last_restocked_date"
                      type="date"
                      value={form.last_restocked_date}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          last_restocked_date: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="space-y-1 md:col-span-2">
                    <Label htmlFor="batch_number">Batch number</Label>
                    <Input
                      id="batch_number"
                      value={form.batch_number}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, batch_number: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1 md:col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      value={form.description}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, description: e.target.value }))
                      }
                      placeholder="Optional notes about this item"
                    />
                  </div>
                </div>

                {saveError && (
                  <p className="text-xs text-destructive">{saveError}</p>
                )}

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-transparent"
                    onClick={() => setIsDialogOpen(false)}
                    disabled={isSaving}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSaving}>
                    {isSaving ? "Saving…" : "Save item"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Filters and search */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Category</span>
            <Select
              value={categoryFilter}
              onValueChange={(v) => setCategoryFilter(v as InventoryCategory | "All")}
            >
              <SelectTrigger className="h-8 w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All categories</SelectItem>
                <SelectItem value="Medicine">Medicine</SelectItem>
                <SelectItem value="Equipment">Equipment</SelectItem>
                <SelectItem value="Supplies">Supplies</SelectItem>
                <SelectItem value="Consumables">Consumables</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Stock status</span>
            <Select
              value={statusFilter}
              onValueChange={(v) =>
                setStatusFilter(v as "all" | "low" | "ok" | "over")
              }
            >
              <SelectTrigger className="h-8 w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="low">Low only</SelectItem>
                <SelectItem value="ok">OK only</SelectItem>
                <SelectItem value="over">Over only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <Input
              placeholder="Search by name, supplier, batch…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8"
            />
          </div>
        </div>

        {/* Table */}
        <div className="border border-border rounded-lg divide-y divide-border text-xs">
          <div className="grid grid-cols-8 gap-2 px-3 py-2 font-medium text-muted-foreground">
            <div>Name</div>
            <div>Category</div>
            <div>Stock</div>
            <div>Threshold</div>
            <div>Supplier</div>
            <div>Expiry</div>
            <div>Batch</div>
            <div>Status</div>
          </div>
          {filteredItems.length === 0 ? (
            <div className="px-3 py-4 text-muted-foreground">
              No inventory items match the selected filters.
            </div>
          ) : (
            filteredItems.map((item) => {
              const expSoon = isExpiringSoon(item.expiry_date)

              return (
                <div
                  key={item.id}
                  className="grid grid-cols-8 gap-2 px-3 py-2 items-center"
                >
                  <div className="text-foreground">{item.item_name}</div>
                  <div className="text-muted-foreground">{item.category}</div>
                  <div className="text-muted-foreground">
                    {item.current_stock} {item.unit}
                  </div>
                  <div className="text-muted-foreground">
                    min {item.min_stock_level} / max {item.max_stock_level}
                  </div>
                  <div className="text-muted-foreground">
                    {item.supplier ?? "—"}
                  </div>
                  <div className="text-muted-foreground">
                    {item.expiry_date
                      ? new Date(item.expiry_date).toLocaleDateString()
                      : "—"}
                    {expSoon && (
                      <span className="ml-1 text-[10px] text-destructive">
                        (soon)
                      </span>
                    )}
                  </div>
                  <div className="text-muted-foreground">
                    {item.batch_number ?? "—"}
                  </div>
                  <div>
                    <Badge
                      variant={getStockBadgeVariant(item)}
                      className="text-[11px]"
                    >
                      {getStockLabel(item)}
                    </Badge>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// named + default exports so existing imports keep working
export { InventoryManagement }
export default InventoryManagement
