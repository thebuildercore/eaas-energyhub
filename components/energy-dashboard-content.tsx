"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Wind, Snowflake, Zap, Lightbulb, Waves, TrendingUp, TrendingDown, Clock, ZapIcon } from "lucide-react"
import EnergyAnalytics from "./energy-analytics"
import CarbonFootprint from "./carbon-footprint"
import { Button } from "@/components/ui/button"
import DashboardShortcutWidget from "./dashboard-shortcut-widget"

type PageSetter = (value: "dashboard" | "conservation" | "pricing" | { type: "appliance"; id: string }) => void

interface Appliance {
  id: string
  name: string
  power: number
  maxPower: number
  status: "on" | "off"
  icon: React.ReactNode
  color: string
  activeTime?: string
}

const appliances: Appliance[] = [
  {
    id: "1",
    name: "AC",
    power: 1200,
    maxPower: 1500,
    status: "on",
    icon: <Wind className="w-5 h-5" />,
    color: "from-blue-500 to-blue-400",
    activeTime: "3h 42m",
  },
  {
    id: "2",
    name: "Fridge",
    power: 450,
    maxPower: 500,
    status: "on",
    icon: <Snowflake className="w-5 h-5" />,
    color: "from-cyan-500 to-cyan-400",
    activeTime: "24h",
  },
  {
    id: "3",
    name: "Water",
    power: 0,
    maxPower: 2000,
    status: "off",
    icon: <Waves className="w-5 h-5" />,
    color: "from-red-500 to-red-400",
  },
  {
    id: "4",
    name: "Lights",
    power: 300,
    maxPower: 500,
    status: "on",
    icon: <Lightbulb className="w-5 h-5" />,
    color: "from-yellow-500 to-yellow-400",
    activeTime: "8h 15m",
  },
  {
    id: "5",
    name: "Wash",
    power: 0,
    maxPower: 1500,
    status: "off",
    icon: <Zap className="w-5 h-5" />,
    color: "from-purple-500 to-purple-400",
  },
]

export default function EnergyDashboardContent({ onNavigate }: { onNavigate: PageSetter }) {
  const totalPower = appliances.filter((a) => a.status === "on").reduce((sum, a) => sum + a.power, 0)
  const activeAppliances = appliances.filter((a) => a.status === "on").length
  const dailyUsage = 18.5
  const dailyCost = 240
  const carbonStatus = "healthy"

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Top Section: Carbon Status Quick Check */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className={`p-3 rounded-full ${carbonStatus === "healthy" ? "bg-accent/20" : "bg-destructive/20"}`}>
          {carbonStatus === "healthy" ? (
            <Leaf className="w-6 h-6 text-accent" />
          ) : (
            <TrendingUp className="w-6 h-6 text-destructive" />
          )}
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Carbon Status</p>
          <p className={`text-lg font-semibold ${carbonStatus === "healthy" ? "text-accent" : "text-destructive"}`}>
            {carbonStatus === "healthy" ? "✓ Under Control" : "⚠ Alert"}
          </p>
        </div>
      </div>

      {/* Central Concentric Circle Visualization - Core Energy Status */}
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="relative w-full max-w-sm aspect-square">
            {/* Outer Ring - Appliances Status */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Outer Circle - Dim */}
              <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

              {/* Middle Circle - Active */}
              <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(59,130,246,0.15)" strokeWidth="2" />
              <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(59,130,246,0.08)" strokeWidth="1" />

              {/* Inner Circle - Critical */}
              <circle
                cx="200"
                cy="200"
                r="70"
                fill="rgba(59,130,246,0.08)"
                stroke="rgba(59,130,246,0.3)"
                strokeWidth="2"
              />
              <circle
                cx="200"
                cy="200"
                r="60"
                fill="rgba(59,130,246,0.04)"
                stroke="rgba(59,130,246,0.15)"
                strokeWidth="1"
              />
            </svg>

            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
              <div className="text-center space-y-3">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Current Power</p>
                  <p className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {totalPower}
                  </p>
                  <p className="text-xs text-muted-foreground">Watts</p>
                </div>

                <div className="pt-4 border-t border-border/20">
                  <p className="text-sm font-medium text-accent">{activeAppliances} Active</p>
                </div>
              </div>
            </div>

            {/* Appliance Indicators around circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              {appliances.map((appliance, index) => {
                const angle = (index / appliances.length) * 360
                const radius = 155
                const x = 200 + radius * Math.cos((angle - 90) * (Math.PI / 180))
                const y = 200 + radius * Math.sin((angle - 90) * (Math.PI / 180))
                const isActive = appliance.status === "on"

                return (
                  <button
                    key={appliance.id}
                    onClick={() => onNavigate({ type: "appliance", id: appliance.id })}
                    className="absolute group cursor-pointer transition-transform hover:scale-110"
                    style={{
                      left: `${(x / 400) * 100}%`,
                      top: `${(y / 400) * 100}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <div
                      className={`relative p-3 rounded-full transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-br ${appliance.color} shadow-lg shadow-blue-500/50`
                          : "bg-muted/40 text-muted-foreground/50"
                      }`}
                    >
                      <div className={isActive ? "opacity-100" : "opacity-40"}>{appliance.icon}</div>
                      {isActive && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse" />
                      )}
                    </div>
                    <p
                      className={`text-xs text-center mt-2 font-medium ${isActive ? "text-foreground" : "text-muted-foreground/60"}`}
                    >
                      {appliance.name}
                    </p>
                    <p
                      className={`text-xs text-center ${isActive ? "text-accent font-semibold" : "text-muted-foreground/40"}`}
                    >
                      {isActive ? appliance.activeTime : "Off"}
                    </p>
                    {isActive && (
                      <p className="text-xs text-center text-muted-foreground text-opacity-70">{appliance.power}W</p>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column - Quick Stats */}
        <div className="w-full lg:w-1/2 space-y-4">
          {/* Daily Usage */}
          <Card className="glass border-border/20 hover:border-accent/40 transition-all">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Today's Usage
                  </p>
                  <p className="text-3xl font-bold text-primary">{dailyUsage} kWh</p>
                  <div className="flex items-center gap-2 text-xs text-accent">
                    <TrendingDown className="w-4 h-4" />
                    <span>12% below average</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">92%</p>
                      <p className="text-xs text-muted-foreground">Efficiency</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Estimated Cost */}
          <Card className="glass border-border/20 hover:border-accent/40 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <ZapIcon className="w-4 h-4" />
                    Estimated Cost
                  </p>
                  <p className="text-3xl font-bold text-secondary">₹{dailyCost}</p>
                  <p className="text-xs text-accent">Today</p>
                </div>
                <div className="text-right space-y-2">
                  <div className="text-sm">
                    <p className="text-muted-foreground text-xs">This Month</p>
                    <p className="text-2xl font-bold text-secondary">₹4,160</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Action */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={() => onNavigate("conservation")}
              className="bg-accent/20 text-accent hover:bg-accent/30 h-12"
            >
              💡 Save Energy
            </Button>
            <Button
              onClick={() => onNavigate("pricing")}
              className="bg-primary/20 text-primary hover:bg-primary/30 h-12"
            >
              💰 View Pricing
            </Button>
          </div>
        </div>
      </div>

      {/* Section: Carbon & Detailed Analytics */}
      <div className="space-y-8">
        <DashboardShortcutWidget onNavigate={onNavigate} />

        {/* Carbon Footprint Full Details */}
        <CarbonFootprint />

        {/* Analytics Below */}
        <EnergyAnalytics />
      </div>
    </div>
  )
}
