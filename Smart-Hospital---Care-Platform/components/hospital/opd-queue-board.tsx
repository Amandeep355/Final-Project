"use client"

import { useEffect, useState } from "react"
import api from "@/lib/api-client"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type OPDQueueEntry = {
  id: string
  hospital_id: string
  appointment_id: string
  queue_date: string
  queue_position: number
  estimated_wait_time: number | null
  status: "Waiting" | "In Progress" | "Completed" | "Skipped"
  called_at: string | null
  started_at: string | null
  completed_at: string | null
  created_at: string
}

function isToday(dateStr: string) {
  if (!dateStr) return false
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return false

  const today = new Date()

  const toYMD = (dt: Date) => dt.toISOString().slice(0, 10)
  return toYMD(d) === toYMD(today)
}

function OpdQueueBoard() {
  const [queue, setQueue] = useState<OPDQueueEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // default: show ALL dates so the board is never blank if data exists
  const [showAll, setShowAll] = useState(true)

  useEffect(() => {
    async function fetchQueue() {
      try {
        setLoading(true)
        setError(null)

        const res = await api.get<OPDQueueEntry[]>("/api/opd-queue")
        const data = res.data

        const sorted = [...data].sort((a, b) => {
          const aToday = isToday(a.queue_date)
          const bToday = isToday(b.queue_date)
          if (aToday && !bToday) return -1
          if (!aToday && bToday) return 1
          return a.queue_position - b.queue_position
        })

        setQueue(sorted)
        console.log("OPD queue entries from API:", sorted.length)
      } catch (err) {
        console.error("Failed to load OPD queue", err)
        setError("Failed to load OPD queue from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchQueue()

    const interval = setInterval(fetchQueue, 30000)
    return () => clearInterval(interval)
  }, [])

  const getStatusVariant = (status: OPDQueueEntry["status"]) => {
    switch (status) {
      case "Waiting":
        return "outline"
      case "In Progress":
        return "default"
      case "Completed":
        return "secondary"
      case "Skipped":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusLabel = (status: OPDQueueEntry["status"]) => {
    switch (status) {
      case "Waiting":
        return "Waiting"
      case "In Progress":
        return "In progress"
      case "Completed":
        return "Completed"
      case "Skipped":
        return "Skipped"
      default:
        return status
    }
  }

  const todayQueue = queue.filter((q) => isToday(q.queue_date))
  const visibleQueue = showAll ? queue : todayQueue

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">OPD Queue Board</CardTitle>
          <CardDescription>Loading live OPD queue...</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fetching queue data from server…</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">OPD Queue Board</CardTitle>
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
      <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-4">
        <div>
          <CardTitle className="font-serif">OPD Queue Board</CardTitle>
          <CardDescription>Live queue positions and wait times</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            Total: {queue.length}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Today: {todayQueue.length}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            className="bg-transparent"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Show today only" : "Show all dates"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {visibleQueue.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No OPD queue entries {showAll ? "found" : "for today"}.
          </p>
        ) : (
          <div className="space-y-2">
            <div className="grid grid-cols-6 gap-2 text-xs font-medium text-muted-foreground border-b border-border pb-2">
              <div>#</div>
              <div>Date</div>
              <div>Appointment ID</div>
              <div>Status</div>
              <div>Est. Wait</div>
              <div>Timeline</div>
            </div>

            {visibleQueue.map((entry) => (
              <div
                key={entry.id}
                className="grid grid-cols-6 gap-2 text-xs items-center border-b border-border/50 py-2"
              >
                <div className="font-semibold text-foreground">{entry.queue_position}</div>
                <div className="text-muted-foreground">
                  {new Date(entry.queue_date).toLocaleDateString()}
                </div>
                <div className="font-mono text-[11px] truncate" title={entry.appointment_id}>
                  {entry.appointment_id}
                </div>
                <div>
                  <Badge variant={getStatusVariant(entry.status)} className="text-[11px]">
                    {getStatusLabel(entry.status)}
                  </Badge>
                </div>
                <div className="text-muted-foreground">
                  {entry.estimated_wait_time != null ? `${entry.estimated_wait_time} min` : "—"}
                </div>
                <div className="text-muted-foreground">
                  {entry.called_at && <span>Called: {new Date(entry.called_at).toLocaleTimeString()} </span>}
                  {entry.started_at && <span>· Started: {new Date(entry.started_at).toLocaleTimeString()} </span>}
                  {entry.completed_at && (
                    <span>· Done: {new Date(entry.completed_at).toLocaleTimeString()}</span>
                  )}
                  {!entry.called_at && !entry.started_at && !entry.completed_at && <span>Not yet called</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { OpdQueueBoard }
export default OpdQueueBoard
