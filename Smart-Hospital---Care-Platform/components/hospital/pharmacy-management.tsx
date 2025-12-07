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

function isExpiringSoon(expiry: string | null, days = 30) {
  if (!expiry) return false
  const exp = new Date(expiry)
  const now = new Date()
  const diff = exp.getTime() - now.getTime()
  const diffDays = diff / (1000 * 60 * 60 * 24)
  return diffDays >= 0 && diffDays <= days
}

function PharmacyManagement() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [typeFilter, setTypeFilter] = useState<"all" | "medicine" | "consumables">("all")
  const [statusFilter, setStatusFilter] = useState<"all" | "low" | "ok" | "over" | "out">("all")
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function fetchInventory() {
      try {
        setLoading(true)
        setError(null)

        const res = await api.get<InventoryItem[]>("/api/inventory")
        // Focus only on pharmacy-related items
        const pharmacyItems = res.data.filter((item) =>
          item.category === "Medicine" || item.category === "Consumables",
        )
        setItems(pharmacyItems)

        console.log("Pharmacy items from API:", pharmacyItems.length)
      } catch (err) {
        console.error("Failed to load pharmacy inventory", err)
        setError("Failed to load pharmacy inventory from server.")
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
    let outOfStock = 0
    let expiringSoon = 0

    for (const item of items) {
      if (item.current_stock === 0) outOfStock += 1
      if (item.current_stock <= item.min_stock_level && item.current_stock > 0) lowStock += 1
      if (item.current_stock > item.max_stock_level) overStock += 1
      if (isExpiringSoon(item.expiry_date)) expiringSoon += 1
    }

    return { totalItems, lowStock, overStock, outOfStock, expiringSoon }
  }, [items])

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (typeFilter === "medicine" && item.category !== "Medicine") return false
      if (typeFilter === "consumables" && item.category !== "Consumables") return false

      const isOut = item.current_stock === 0
      const isLow = item.current_stock <= item.min_stock_level && item.current_stock > 0
      const isOver = item.current_stock > item.max_stock_level
      const isOk = !isOut && !isLow && !isOver

      if (statusFilter === "out" && !isOut) return false
      if (statusFilter === "low" && !isLow) return false
      if (statusFilter === "over" && !isOver) return false
      if (statusFilter === "ok" && !isOk) return false

      if (search.trim()) {
        const s = search.toLowerCase()
        const combined = `${item.item_name} ${item.supplier ?? ""} ${item.batch_number ?? ""}`.toLowerCase()
        if (!combined.includes(s)) return false
      }

      return true
    })
  }, [items, typeFilter, statusFilter, search])

  const getStockBadgeVariant = (item: InventoryItem) => {
    if (item.current_stock === 0) return "destructive"
    if (item.current_stock <= item.min_stock_level) return "destructive"
    if (item.current_stock > item.max_stock_level) return "outline"
    return "secondary"
  }

  const getStockLabel = (item: InventoryItem) => {
    if (item.current_stock === 0) return "Out"
    if (item.current_stock <= item.min_stock_level) return "Low"
    if (item.current_stock > item.max_stock_level) return "Over"
    return "OK"
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Pharmacy Management</CardTitle>
          <CardDescription>Loading medicines and consumables…</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching pharmacy inventory from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Pharmacy Management</CardTitle>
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
          <CardTitle className="font-serif">Pharmacy Management</CardTitle>
          <CardDescription>
            Monitor medicine and consumable stock to prevent stockouts and expiry losses
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="outline">Items: {stats.totalItems}</Badge>
          <Badge variant="outline">Out of stock: {stats.outOfStock}</Badge>
          <Badge variant="outline">Low stock: {stats.lowStock}</Badge>
          <Badge variant="outline">Over stock: {stats.overStock}</Badge>
          <Badge variant="outline">Expiring soon: {stats.expiringSoon}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Filters and search */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Type</span>
            <Select
              value={typeFilter}
              onValueChange={(v) => setTypeFilter(v as "all" | "medicine" | "consumables")}
            >
              <SelectTrigger className="h-8 w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All pharmacy items</SelectItem>
                <SelectItem value="medicine">Medicines only</SelectItem>
                <SelectItem value="consumables">Consumables only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Stock status</span>
            <Select
              value={statusFilter}
              onValueChange={(v) =>
                setStatusFilter(v as "all" | "low" | "ok" | "over" | "out")
              }
            >
              <SelectTrigger className="h-8 w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="out">Out of stock</SelectItem>
                <SelectItem value="low">Low stock</SelectItem>
                <SelectItem value="ok">OK</SelectItem>
                <SelectItem value="over">Over stock</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <Input
              placeholder="Search by medicine name, supplier, batch…"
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
            <div>Type</div>
            <div>Stock</div>
            <div>Thresholds</div>
            <div>Supplier</div>
            <div>Expiry</div>
            <div>Batch</div>
            <div>Status</div>
          </div>
          {filteredItems.length === 0 ? (
            <div className="px-3 py-4 text-muted-foreground">
              No medicines or consumables match the selected filters.
            </div>
          ) : (
            filteredItems.map((item) => {
              const expSoon = isExpiringSoon(item.expiry_date)
              const out = item.current_stock === 0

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
                    {expSoon && !out && (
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
export { PharmacyManagement }
export default PharmacyManagement
