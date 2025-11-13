"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, AlertTriangle, TrendingDown, Zap } from "lucide-react"
import { ChartContainer } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const carbonTrendData = [
  { hour: "12am", carbon: 0.8 },
  { hour: "4am", carbon: 0.6 },
  { hour: "8am", carbon: 1.2 },
  { hour: "12pm", carbon: 1.8 },
  { hour: "4pm", carbon: 1.5 },
  { hour: "8pm", carbon: 1.3 },
  { hour: "11pm", carbon: 0.9 },
]

const tariffPeakData = [
  { period: "Off-Peak", hours: "12am-6am", rate: 4, co2Factor: 0.35 },
  { period: "Standard", hours: "6am-6pm", rate: 7, co2Factor: 0.52 },
  { period: "Peak", hours: "6pm-10pm", rate: 10, co2Factor: 0.68 },
  { period: "Night Rate", hours: "10pm-12am", rate: 5, co2Factor: 0.42 },
]

const CARBON_CHART_COLOR = "#fbbf24"

export default function CarbonFootprint() {
  const carbonStatus = "healthy"
  const carbonFootprint = 4.2
  const dailyTarget = 5.0
  const monthlyCarbon = 126
  const monthlyCarbonReduction = 12

  return (
    <div className="space-y-6">
      {/* Main Carbon Status Card */}
      <Card className="glass border-border/20 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${carbonStatus === "healthy" ? "bg-accent/20" : "bg-destructive/20"}`}>
                {carbonStatus === "healthy" ? (
                  <Leaf className="w-8 h-8 text-accent" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-destructive" />
                )}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Carbon Footprint</p>
                <p className="text-2xl font-bold">{carbonFootprint} kg CO₂</p>
                <p className="text-xs text-muted-foreground mt-1">Target: {dailyTarget} kg CO₂</p>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-32 bg-border/20 rounded-full h-2">
                  <div
                    className={`h-full rounded-full transition-all ${carbonStatus === "healthy" ? "bg-accent" : "bg-destructive"}`}
                    style={{ width: `${(carbonFootprint / dailyTarget) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-semibold">{Math.round((carbonFootprint / dailyTarget) * 100)}%</span>
              </div>
              <p className={`text-xs font-medium ${carbonStatus === "healthy" ? "text-accent" : "text-destructive"}`}>
                {carbonStatus === "healthy" ? "✓ Under control" : "⚠ Exceeding target"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Carbon Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Monthly Carbon */}
        <Card className="glass border-border/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Leaf className="w-4 h-4 text-green-500" />
              Monthly Carbon
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">{monthlyCarbon} kg</div>
            <div className="flex items-center gap-2 text-sm text-accent">
              <TrendingDown className="w-4 h-4" />
              <span>{monthlyCarbonReduction} kg reduction vs last month</span>
            </div>
          </CardContent>
        </Card>

        {/* Peak Hours Alert */}
        <Card className="glass border-border/20 border-destructive/30 bg-destructive/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              Peak Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">6-10 PM</div>
            <p className="text-xs text-muted-foreground">High tariff + high carbon rate</p>
          </CardContent>
        </Card>

        {/* Best Time to Use */}
        <Card className="glass border-border/20 border-accent/30 bg-accent/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent" />
              Best Usage Time
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">12-6 AM</div>
            <p className="text-xs text-muted-foreground">Lowest tariff + cleanest energy</p>
          </CardContent>
        </Card>
      </div>

      {/* Carbon Trend Chart */}
      <Card className="glass border-border/20">
        <CardHeader>
          <CardTitle className="text-base">Carbon Emissions Trend</CardTitle>
          <CardDescription>Hourly carbon footprint today</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              carbon: { label: "CO₂ (kg)", color: CARBON_CHART_COLOR },
            }}
            className="h-64"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={carbonTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.2} />
                <XAxis dataKey="hour" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Line
                  type="monotone"
                  dataKey="carbon"
                  stroke={CARBON_CHART_COLOR}
                  strokeWidth={3}
                  dot={{ fill: CARBON_CHART_COLOR, r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Tariff Periods Table */}
      <Card className="glass border-border/20">
        <CardHeader>
          <CardTitle className="text-base">Tariff Periods & Carbon Impact</CardTitle>
          <CardDescription>Optimize usage based on price and environmental impact</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tariffPeakData.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-border/10 rounded-lg hover:bg-border/20 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.period}</p>
                  <p className="text-xs text-muted-foreground">{item.hours}</p>
                </div>
                <div className="text-right space-y-1">
                  <div className="flex items-center gap-2 justify-end">
                    <span className="text-sm font-semibold">₹{item.rate}/unit</span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        item.rate >= 10
                          ? "bg-destructive/20 text-destructive"
                          : item.rate >= 7
                            ? "bg-primary/20 text-primary"
                            : "bg-accent/20 text-accent"
                      }`}
                    >
                      {item.rate >= 10 ? "High" : item.rate >= 7 ? "Mid" : "Low"}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">CO₂: {item.co2Factor} kg/kWh</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="glass border-border/20 border-accent/30 bg-accent/5">
        <CardHeader>
          <CardTitle className="text-base">Smart Recommendations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="text-sm space-y-1">
            <p>• Run washing machine and water heater during off-peak hours (12-6 AM) to save ₹30+ daily</p>
            <p>• Shift AC usage to early morning (4-6 AM) to reduce carbon footprint by 35%</p>
            <p>• Use LED lights exclusively to save 60% on lighting costs and emissions</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
