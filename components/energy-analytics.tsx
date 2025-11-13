"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { ArrowDown, TrendingUp, Zap, Target, Leaf } from "lucide-react"

const dailyData = [
  { day: "Mon", usage: 16, lastWeek: 18 },
  { day: "Tue", usage: 14, lastWeek: 15 },
  { day: "Wed", usage: 18, lastWeek: 19 },
  { day: "Thu", usage: 15, lastWeek: 16 },
  { day: "Fri", usage: 17, lastWeek: 18 },
  { day: "Sat", usage: 18, lastWeek: 20 },
  { day: "Sun", usage: 19, lastWeek: 21 },
]

const tariffData = [
  { hour: "12am", rate: 4 },
  { hour: "6am", rate: 5 },
  { hour: "12pm", rate: 8 },
  { hour: "6pm", rate: 10 },
  { hour: "10pm", rate: 6 },
  { hour: "12am", rate: 4 },
]

const applianceBreakdown = [
  { name: "AC", value: 45, color: "#5b6bff" },
  { name: "Water Heater", value: 20, color: "#22d3ee" },
  { name: "Refrigerator", value: 18, color: "#fcd34d" },
  { name: "Washing Machine", value: 12, color: "#a855f7" },
  { name: "Lights", value: 5, color: "#ef4444" },
]

const monthlyData = [
  { week: "Week 1", usage: 108, target: 110 },
  { week: "Week 2", usage: 105, target: 110 },
  { week: "Week 3", usage: 117, target: 110 },
  { week: "Week 4", usage: 112, target: 110 },
]

const COLORS = {
  accent: "#fbbf24",
  primary: "#5b6bff",
  secondary: "#22d3ee",
  destructive: "#ef4444",
}

export default function EnergyAnalytics() {
  return (
    <div className="space-y-6">
      {/* Enhanced Energy Usage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass border-border/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Today vs Yesterday</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">18.5 kWh</div>
            <div className="flex items-center gap-2 text-sm">
              <ArrowDown className="w-4 h-4 text-accent" />
              <span className="text-accent">12% less than yesterday</span>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Saved ₹22.4 today</p>
          </CardContent>
        </Card>

        <Card className="glass border-border/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">This Week vs Last Week</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">117 kWh</div>
            <div className="flex items-center gap-2 text-sm">
              <ArrowDown className="w-4 h-4 text-accent" />
              <span className="text-accent">8% less than last week</span>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Saved ₹93.6 this week</p>
          </CardContent>
        </Card>

        <Card className="glass border-border/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Monthly Projection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">520 kWh</div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-primary">On track with budget</span>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Est. cost: ₹4,160</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Appliance Breakdown Pie Chart */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Power by Appliance
            </CardTitle>
            <CardDescription>Today's consumption breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={Object.fromEntries(
                applianceBreakdown.map((item) => [
                  item.name.toLowerCase().replace(/\s+/g, ""),
                  { label: item.name, color: item.color },
                ]),
              )}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={applianceBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    label={{ fill: "#ffffff", fontSize: 12 }}
                  >
                    {applianceBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => `${value}%`}
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {applianceBreakdown.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="w-4 h-4" />
              Monthly Goal
            </CardTitle>
            <CardDescription>Weekly usage vs target</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                usage: { label: "Usage", color: COLORS.accent },
                target: { label: "Target", color: COLORS.primary },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.2} />
                  <XAxis dataKey="week" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                  <Legend />
                  <Bar dataKey="usage" fill={COLORS.accent} opacity={0.8} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="target" fill={COLORS.primary} opacity={0.5} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Carbon Savings */}
        <Card className="glass border-border/20 bg-gradient-to-br from-green-500/10 to-accent/10">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Leaf className="w-4 h-4 text-green-500" />
              Environmental Impact
            </CardTitle>
            <CardDescription>Carbon reduction this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-3xl font-bold text-green-500">125 kg</p>
              <p className="text-xs text-muted-foreground mt-1">CO2 saved</p>
            </div>
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">
                Equivalent to planting <span className="font-semibold text-foreground">8 trees</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Or driving <span className="font-semibold text-foreground">520 km less</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Comparison */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base">Weekly Comparison</CardTitle>
            <CardDescription>Energy usage vs last week</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                usage: { label: "This Week", color: COLORS.accent },
                lastWeek: { label: "Last Week", color: COLORS.primary },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.2} />
                  <XAxis dataKey="day" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                  <Legend />
                  <Bar dataKey="usage" fill={COLORS.accent} opacity={0.8} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="lastWeek" fill={COLORS.primary} opacity={0.6} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Tariff Analysis - Peak Rate Chart */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base">Peak Rate Analysis</CardTitle>
            <CardDescription>Electricity tariff by time of day</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                rate: { label: "Rate (₹/unit)", color: COLORS.secondary },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tariffData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.2} />
                  <XAxis dataKey="hour" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                  <Line
                    type="monotone"
                    dataKey="rate"
                    stroke={COLORS.secondary}
                    strokeWidth={3}
                    dot={{ fill: COLORS.secondary, r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
