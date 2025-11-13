"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
  { time: "12am", energy: 45, target: 60 },
  { time: "4am", energy: 38, target: 55 },
  { time: "8am", energy: 72, target: 70 },
  { time: "12pm", energy: 95, target: 85 },
  { time: "4pm", energy: 88, target: 80 },
  { time: "8pm", energy: 78, target: 75 },
  { time: "11pm", energy: 52, target: 65 },
]

export default function EnergyChart() {
  const status = "EXCELLENT"
  const percentage = 92

  return (
    <Card className="glass col-span-1 border-border/20">
      <CardHeader>
        <CardTitle className="text-lg">Energy Status</CardTitle>
        <CardDescription>Real-time energy consumption analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">System Status</span>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-accent/20 text-accent">{status}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-border/20 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="text-sm font-semibold">{percentage}%</span>
          </div>
        </div>

        <ChartContainer
          config={{
            energy: { label: "Current", color: "var(--color-accent)" },
            target: { label: "Target", color: "var(--color-primary)" },
          }}
          className="h-64"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="accentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
              <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="energy" stroke="var(--color-accent)" fill="url(#accentGradient)" />
              <Line type="monotone" dataKey="target" stroke="var(--color-primary)" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border/20">
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">2.4 kW</p>
            <p className="text-xs text-muted-foreground">Current</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">18.5 kWh</p>
            <p className="text-xs text-muted-foreground">Today</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-secondary">₹240</p>
            <p className="text-xs text-muted-foreground">Est. Cost</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
