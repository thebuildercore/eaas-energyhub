"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, Snowflake, Zap, Waves, Wind, TrendingUp, Clock } from "lucide-react"
import type React from "react"

interface ApplianceData {
  id: string
  name: string
  icon: React.ReactNode
  status: "on" | "off"
  currentPower: number
  dailyUsage: number
  color: string
  efficiency: number
  trend: "up" | "down" | "stable"
}

const applianceData: ApplianceData[] = [
  {
    id: "1",
    name: "AC",
    icon: <Wind className="w-5 h-5" />,
    status: "on",
    currentPower: 1200,
    dailyUsage: 8.5,
    color: "text-blue-400",
    efficiency: 92,
    trend: "stable",
  },
  {
    id: "2",
    name: "Refrigerator",
    icon: <Snowflake className="w-5 h-5" />,
    status: "on",
    currentPower: 450,
    dailyUsage: 10.8,
    color: "text-cyan-400",
    efficiency: 88,
    trend: "stable",
  },
  {
    id: "3",
    name: "Water Heater",
    icon: <Waves className="w-5 h-5" />,
    status: "off",
    currentPower: 0,
    dailyUsage: 5.2,
    color: "text-red-400",
    efficiency: 85,
    trend: "down",
  },
  {
    id: "4",
    name: "Lights",
    icon: <Lightbulb className="w-5 h-5" />,
    status: "on",
    currentPower: 300,
    dailyUsage: 4.5,
    color: "text-yellow-400",
    efficiency: 95,
    trend: "down",
  },
  {
    id: "5",
    name: "Washing Machine",
    icon: <Zap className="w-5 h-5" />,
    status: "off",
    currentPower: 0,
    dailyUsage: 1.8,
    color: "text-purple-400",
    efficiency: 90,
    trend: "stable",
  },
]

export default function ApplianceStatus({ onApplianceClick }: { onApplianceClick: (id: string) => void }) {
  const [activeAppliances, setActiveAppliances] = useState(
    applianceData.filter((a) => a.status === "on").map((a) => a.id),
  )

  const totalPower = applianceData.filter((a) => a.status === "on").reduce((sum, a) => sum + a.currentPower, 0)

  const handleToggle = (id: string) => {
    setActiveAppliances((prev) => (prev.includes(id) ? prev.filter((aid) => aid !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <Card className="glass border-border/20 bg-gradient-to-r from-accent/10 to-primary/10">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Connected Appliances</CardTitle>
              <CardDescription className="mt-1">
                {activeAppliances.length} device{activeAppliances.length !== 1 ? "s" : ""} running
              </CardDescription>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-accent">{totalPower}W</p>
              <p className="text-xs text-muted-foreground">Total consumption</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Appliance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {applianceData.map((appliance) => {
          const isActive = activeAppliances.includes(appliance.id)
          const currentStatus = isActive ? "on" : "off"

          return (
            <Card
              key={appliance.id}
              className="glass border-border/20 hover:border-accent/40 transition-all cursor-pointer group"
              onClick={() => onApplianceClick(appliance.id)}
            >
              <CardContent className="p-4 space-y-4">
                {/* Top Section: Icon and Status */}
                <div className="flex items-start justify-between">
                  <div
                    className={`p-2 rounded-lg ${
                      currentStatus === "on" ? "bg-accent/20 text-accent" : "bg-muted/20 text-muted-foreground"
                    } transition-colors`}
                  >
                    {appliance.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        currentStatus === "on" ? "bg-accent/20 text-accent" : "bg-muted/20 text-muted-foreground"
                      }`}
                    >
                      {currentStatus === "on" ? "ON" : "OFF"}
                    </span>
                    {appliance.trend !== "stable" && (
                      <TrendingUp
                        className={`w-4 h-4 ${
                          appliance.trend === "down" ? "text-accent -scale-y-100" : "text-primary"
                        }`}
                      />
                    )}
                  </div>
                </div>

                {/* Appliance Name */}
                <div>
                  <p className="font-semibold text-sm">{appliance.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{appliance.currentPower}W</p>
                </div>

                {/* Power Usage Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Daily</span>
                    <span className="font-medium">{appliance.dailyUsage} kWh</span>
                  </div>
                  <div className="w-full bg-border/20 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all"
                      style={{ width: `${Math.min((appliance.dailyUsage / 12) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Efficiency Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Efficiency</span>
                    <span className="font-medium">{appliance.efficiency}%</span>
                  </div>
                  <div className="w-full bg-border/20 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500/60 to-accent rounded-full"
                      style={{ width: `${appliance.efficiency}%` }}
                    />
                  </div>
                </div>

                {/* Toggle Button */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleToggle(appliance.id)
                  }}
                  className="w-full bg-border/20 hover:bg-border/40 text-foreground"
                >
                  {currentStatus === "on" ? "Turn Off" : "Turn On"}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Usage Insights */}
      <Card className="glass border-border/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Power Usage Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-border/10 rounded-lg">
            <span className="text-sm">Peak consumption</span>
            <span className="font-semibold text-accent">6-9 PM</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-border/10 rounded-lg">
            <span className="text-sm">Current efficiency</span>
            <span className="font-semibold text-accent">90.2%</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-border/10 rounded-lg">
            <span className="text-sm">Estimated daily cost</span>
            <span className="font-semibold text-primary">₹148</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
