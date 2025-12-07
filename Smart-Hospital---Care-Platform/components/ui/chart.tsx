"use client"

import * as React from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts"
import { cn } from "@/lib/utils"


function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("useChart must be used within a <ChartProvider>")
  }
  return context
}

type ChartContextType = {
  colors: Record<string, string>
}

const ChartContext = React.createContext<ChartContextType | null>(null)

export function ChartProvider({
  children,
  colors = {},
}: {
  children: React.ReactNode
  colors?: Record<string, string>
}) {
  return (
    <ChartContext.Provider value={{ colors }}>
      {children}
    </ChartContext.Provider>
  )
}


function getPayloadConfigFromPayload(payload: any) {
  if (!payload || !payload.payload) return {}
  return payload.payload
}

export function Chart({
  children,
  className,
}: {
  children: React.ReactElement
  className?: string
}) {
  return (
    <div className={cn("w-full h-[350px]", className)}>
      <ResponsiveContainer>{children}</ResponsiveContainer>
    </div>
  )
}

export function ChartTooltip({
  labelFormatter,
}: {
  labelFormatter?: (value: string) => string
}) {
  const { colors } = useChart()
  return (
    <Tooltip
      content={({ label, payload }) => {
        if (!payload?.length) return null
        return (
          <div className="rounded-lg border bg-background p-2 shadow-sm">
            <div className="grid gap-2">
              {payload.map((item, index) => {
                const config = getPayloadConfigFromPayload(item)
                return (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-sm"
                      style={{ backgroundColor: item.color || colors[item.dataKey as string] }}
                    />
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.value}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      }}
      labelFormatter={labelFormatter}
    />
  )
}


export function ChartBar(props: any) {
  return <BarChart {...props} />
}

export function ChartLine(props: any) {
  return <LineChart {...props} />
}

export function ChartPie(props: any) {
  return <PieChart {...props} />
}

export function ChartXAxis(props: any) {
  return <XAxis {...props} />
}

export function ChartYAxis(props: any) {
  return <YAxis {...props} />
}

export function ChartGrid(props: any) {
  return <CartesianGrid {...props} />
}

export function ChartBarItem({ dataKey, fill }: { dataKey: string; fill?: string }) {
  const { colors } = useChart()
  return <Bar dataKey={dataKey} fill={fill || colors[dataKey] || "#8884d8"} radius={4} />
}

export function ChartLineItem({ dataKey, stroke }: { dataKey: string; stroke?: string }) {
  const { colors } = useChart()
  return <Line dataKey={dataKey} stroke={stroke || colors[dataKey] || "#82ca9d"} strokeWidth={2} dot={false} />
}

export function ChartPieItem(props: any) {
  return <Pie {...props} />
}
