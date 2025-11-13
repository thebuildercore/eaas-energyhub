"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChartContainer } from "@/components/ui/chart"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
} from "recharts"
import { ArrowLeft, Power, Calendar, Settings, TrendingDown, AlertCircle, CheckCircle } from "lucide-react"

const applianceData: Record<string, any> = {
  "1": {
    name: "Air Conditioner (AC)",
    status: "on",
    currentPower: 1200,
    dailyUsage: 8.5,
    monthlyUsage: 240,
    schedule: { start: "18:00", end: "06:00" },
    efficiency: 92,
    temperature: 22,
    carbonFootprint: 2.1,
    estimatedCost: 68,
    lastMonth: { usage: 245, cost: 70 },
  },
  "2": {
    name: "Refrigerator",
    status: "on",
    currentPower: 450,
    dailyUsage: 10.8,
    monthlyUsage: 324,
    schedule: { start: "24/7", end: "24/7" },
    efficiency: 88,
    temperature: 4,
    carbonFootprint: 1.8,
    estimatedCost: 116,
    lastMonth: { usage: 320, cost: 115 },
  },
  "3": {
    name: "Water Heater",
    status: "off",
    currentPower: 2000,
    dailyUsage: 5.2,
    monthlyUsage: 156,
    schedule: { start: "06:00", end: "09:00" },
    efficiency: 85,
    temperature: 50,
    carbonFootprint: 0.9,
    estimatedCost: 56,
    lastMonth: { usage: 160, cost: 58 },
  },
  "4": {
    name: "Lights",
    status: "on",
    currentPower: 300,
    dailyUsage: 4.5,
    monthlyUsage: 135,
    schedule: { start: "19:00", end: "23:00" },
    efficiency: 95,
    temperature: null,
    carbonFootprint: 0.3,
    estimatedCost: 48,
    lastMonth: { usage: 140, cost: 50 },
  },
  "5": {
    name: "Washing Machine",
    status: "off",
    currentPower: 1500,
    dailyUsage: 1.8,
    monthlyUsage: 54,
    schedule: { start: "09:00", end: "10:00" },
    efficiency: 90,
    temperature: null,
    carbonFootprint: 0.25,
    estimatedCost: 19,
    lastMonth: { usage: 55, cost: 20 },
  },
}

const usageHistory = [
  { hour: "12am", power: 450 },
  { hour: "3am", power: 450 },
  { hour: "6am", power: 1200 },
  { hour: "9am", power: 300 },
  { hour: "12pm", power: 200 },
  { hour: "3pm", power: 1200 },
  { hour: "6pm", power: 1400 },
  { hour: "9pm", power: 1200 },
  { hour: "11pm", power: 600 },
]

const weeklyData = [
  { day: "Mon", usage: 8.2 },
  { day: "Tue", usage: 8.5 },
  { day: "Wed", usage: 8.1 },
  { day: "Thu", usage: 8.8 },
  { day: "Fri", usage: 9.0 },
  { day: "Sat", usage: 8.7 },
  { day: "Sun", usage: 8.5 },
]

const costData = [
  { week: "Week 1", cost: 65, carbon: 1.8 },
  { week: "Week 2", cost: 68, carbon: 1.9 },
  { week: "Week 3", cost: 72, carbon: 2.0 },
  { week: "Week 4", cost: 68, carbon: 1.9 },
]

export default function ApplianceDetail({ applianceId, onBack }: { applianceId: string; onBack: () => void }) {
  const appliance = applianceData[applianceId] || applianceData["1"]
  const [isRunning, setIsRunning] = useState(appliance.status === "on")
  const [showScheduleEditor, setShowScheduleEditor] = useState(false)

  const usageChange = (
    ((appliance.monthlyUsage - appliance.lastMonth.usage) / appliance.lastMonth.usage) *
    100
  ).toFixed(1)
  const costChange = (((appliance.estimatedCost - appliance.lastMonth.cost) / appliance.lastMonth.cost) * 100).toFixed(
    1,
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 p-6">
      <div className="container mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="hover:bg-border/20">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{appliance.name}</h1>
            <p className="text-sm text-muted-foreground mt-1">Detailed analytics and control</p>
          </div>
        </div>

        {/* Status and Control */}
        <Card className="glass border-border/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Status</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className={`w-3 h-3 rounded-full ${isRunning ? "bg-accent" : "bg-muted"}`} />
                  <p className="text-lg font-semibold">{isRunning ? "Running" : "Standby"}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Power Consumption</p>
                <p className="text-3xl font-bold text-accent mt-1">{appliance.currentPower}W</p>
              </div>
              <Button onClick={() => setIsRunning(!isRunning)} className="bg-accent/20 text-accent hover:bg-accent/30">
                <Power className="w-4 h-4 mr-2" />
                {isRunning ? "Turn Off" : "Turn On"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">Today's Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{appliance.dailyUsage} kWh</p>
              <p className="text-xs text-muted-foreground mt-2">Est. cost: ₹{Math.round(appliance.dailyUsage * 8)}</p>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">Monthly Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{appliance.monthlyUsage} kWh</p>
              <div
                className={`flex items-center gap-1 text-xs mt-2 ${Number.parseFloat(usageChange) > 0 ? "text-destructive" : "text-accent"}`}
              >
                <TrendingDown
                  className="w-3 h-3"
                  style={{ transform: Number.parseFloat(usageChange) > 0 ? "scaleY(-1)" : "" }}
                />
                <span>{Math.abs(Number.parseFloat(usageChange))}% vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">Est. Monthly Cost</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">₹{appliance.estimatedCost}</p>
              <div
                className={`flex items-center gap-1 text-xs mt-2 ${Number.parseFloat(costChange) > 0 ? "text-destructive" : "text-accent"}`}
              >
                <TrendingDown
                  className="w-3 h-3"
                  style={{ transform: Number.parseFloat(costChange) > 0 ? "scaleY(-1)" : "" }}
                />
                <span>{Math.abs(Number.parseFloat(costChange))}% vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">Efficiency Rating</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-accent">{appliance.efficiency}%</p>
              <div className="w-full bg-border/20 rounded-full h-2 mt-2">
                <div className="h-full bg-accent rounded-full" style={{ width: `${appliance.efficiency}%` }} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Usage History */}
          <Card className="glass border-border/20">
            <CardHeader>
              <CardTitle className="text-base">24-Hour Usage Pattern</CardTitle>
              <CardDescription>Power consumption over the last 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  power: { label: "Power (W)", color: "var(--color-accent)" },
                }}
                className="h-64"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={usageHistory}>
                    <defs>
                      <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
                    <XAxis dataKey="hour" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip />
                    <Area type="monotone" dataKey="power" stroke="var(--color-accent)" fill="url(#colorPower)" />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Weekly Trend */}
          <Card className="glass border-border/20">
            <CardHeader>
              <CardTitle className="text-base">Weekly Usage Trend</CardTitle>
              <CardDescription>Daily consumption this week (kWh)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  usage: { label: "Usage (kWh)", color: "var(--color-primary)" },
                }}
                className="h-64"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
                    <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip cursor={{ fill: "rgba(255,255,255,0.1)" }} />
                    <Bar dataKey="usage" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Cost and Carbon */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base">Monthly Cost & Carbon Impact</CardTitle>
            <CardDescription>Cost and environmental metrics by week</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                cost: { label: "Cost (₹)", color: "var(--color-primary)" },
                carbon: { label: "Carbon (kg CO₂)", color: "var(--color-accent)" },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={costData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
                  <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="cost" stroke="var(--color-primary)" strokeWidth={2} />
                  <Line type="monotone" dataKey="carbon" stroke="var(--color-accent)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Schedule */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Operating Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-border/10 rounded-lg">
                <span className="text-sm text-muted-foreground">Start Time</span>
                <span className="font-semibold">{appliance.schedule.start}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-border/10 rounded-lg">
                <span className="text-sm text-muted-foreground">End Time</span>
                <span className="font-semibold">{appliance.schedule.end}</span>
              </div>
            </div>
            <Button className="w-full mt-4 bg-primary/20 text-primary hover:bg-primary/30 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Edit Schedule
            </Button>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="glass border-border/20 border-accent/30 bg-accent/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-base text-accent flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Performance Insight
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p>
                Your {appliance.name} is running efficiently at {appliance.efficiency}% capacity.
              </p>
              <p>Maintenance recommended: Next service in 120 operating hours.</p>
            </CardContent>
          </Card>

          <Card className="glass border-border/20 border-destructive/30 bg-destructive/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-base text-destructive flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Cost Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p>
                Potential savings: ₹{Math.round(appliance.estimatedCost * 0.15)} monthly by shifting usage to off-peak
                hours (12-6 AM).
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
