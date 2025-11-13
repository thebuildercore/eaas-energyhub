"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Plus, Wifi, Check, Zap, Wind, Snowflake, Waves, Lightbulb } from "lucide-react"

interface AvailableAppliance {
  id: string
  name: string
  category: string
  icon: React.ReactNode
  power: number
  estimatedCost: number
  features: string[]
  connected: boolean
  automationCost: number
}

const availableAppliances: AvailableAppliance[] = [
  {
    id: "socket-1",
    name: "Smart Socket 1",
    category: "Kitchen Appliances",
    icon: <Zap className="w-6 h-6" />,
    power: 1500,
    estimatedCost: 150,
    features: ["Real-time monitoring", "Schedule automation", "Energy alerts"],
    connected: false,
    automationCost: 299,
  },
  {
    id: "socket-2",
    name: "Smart Socket 2",
    category: "Living Room",
    icon: <Wind className="w-6 h-6" />,
    power: 2000,
    estimatedCost: 180,
    features: ["Real-time monitoring", "Schedule automation", "Voice control"],
    connected: false,
    automationCost: 399,
  },
  {
    id: "iot-heater",
    name: "Smart Water Heater",
    category: "Bathroom",
    icon: <Waves className="w-6 h-6" />,
    power: 2500,
    estimatedCost: 200,
    features: ["Temperature control", "Schedule automation", "Safety alerts"],
    connected: true,
    automationCost: 499,
  },
  {
    id: "iot-lights",
    name: "Smart Lighting Panel",
    category: "Whole Home",
    icon: <Lightbulb className="w-6 h-6" />,
    power: 500,
    estimatedCost: 80,
    features: ["Dimming control", "Schedule automation", "Motion detection"],
    connected: true,
    automationCost: 199,
  },
  {
    id: "iot-pool",
    name: "Pool Pump",
    category: "Outdoor",
    icon: <Snowflake className="w-6 h-6" />,
    power: 1800,
    estimatedCost: 220,
    features: ["Flow monitoring", "Schedule automation", "Leak detection"],
    connected: false,
    automationCost: 599,
  },
]

export default function ApplianceConnection({ onBack }: { onBack: () => void }) {
  const [connectedAppliances, setConnectedAppliances] = useState(
    availableAppliances.filter((a) => a.connected).map((a) => a.id),
  )
  const [selectedAppliance, setSelectedAppliance] = useState<string | null>(null)

  const toggleConnection = (id: string) => {
    setConnectedAppliances((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const totalMonthlyAutomationCost = availableAppliances
    .filter((a) => connectedAppliances.includes(a.id))
    .reduce((sum, a) => sum + a.automationCost, 0)

  const groupedAppliances = availableAppliances.reduce(
    (groups, appliance) => {
      const category = appliance.category
      if (!groups[category]) groups[category] = []
      groups[category].push(appliance)
      return groups
    },
    {} as Record<string, AvailableAppliance[]>,
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 p-6">
      <div className="container mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="hover:bg-border/20">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Connect Appliances</h1>
            <p className="text-sm text-muted-foreground mt-1">Add smart devices to your energy management system</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="glass border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Connected Devices</p>
                  <p className="text-3xl font-bold text-accent">{connectedAppliances.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-accent/20">
                  <Wifi className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Available Devices</p>
                  <p className="text-3xl font-bold text-primary">{availableAppliances.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-primary/20">
                  <Plus className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Automation Cost</p>
                  <p className="text-3xl font-bold text-secondary">₹{totalMonthlyAutomationCost}</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/20">
                  <Zap className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Available Appliances by Category */}
        <div className="space-y-6">
          {Object.entries(groupedAppliances).map(([category, appliances]) => (
            <div key={category} className="space-y-3">
              <h2 className="text-lg font-bold">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {appliances.map((appliance) => {
                  const isConnected = connectedAppliances.includes(appliance.id)
                  return (
                    <Card
                      key={appliance.id}
                      className={`glass border-border/20 hover:border-accent/40 transition-all cursor-pointer ${
                        isConnected ? "border-accent/40 bg-accent/5" : ""
                      }`}
                      onClick={() => setSelectedAppliance(appliance.id)}
                    >
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="p-3 rounded-lg bg-accent/20 text-accent">{appliance.icon}</div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleConnection(appliance.id)
                            }}
                            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                              isConnected
                                ? "bg-accent/20 text-accent"
                                : "bg-muted/20 text-muted-foreground hover:bg-accent/20 hover:text-accent"
                            }`}
                          >
                            {isConnected ? "Connected" : "Connect"}
                          </button>
                        </div>

                        <div>
                          <h3 className="font-semibold">{appliance.name}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{appliance.category}</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Power</span>
                            <span className="font-semibold">{appliance.power}W</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Est. Cost/Month</span>
                            <span className="font-semibold">₹{appliance.estimatedCost}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Automation</span>
                            <span className="font-semibold text-accent">₹{appliance.automationCost}/yr</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {appliance.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Check className="w-3 h-3 text-accent" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>

                        {isConnected && (
                          <div className="p-3 bg-accent/10 rounded-lg flex items-center gap-2">
                            <Wifi className="w-4 h-4 text-accent" />
                            <span className="text-xs text-accent font-semibold">Connected & Active</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <Card className="glass border-border/20 border-accent/30 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-base">Smart Automation Benefits</CardTitle>
            <CardDescription>What you get with connected appliances</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="font-semibold text-accent">Real-time Monitoring</div>
                <p className="text-sm text-muted-foreground">
                  Track power consumption of each device in real-time with detailed analytics
                </p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-accent">AI-Powered Scheduling</div>
                <p className="text-sm text-muted-foreground">
                  Automatic scheduling based on tariff rates and usage patterns
                </p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-accent">Smart Recommendations</div>
                <p className="text-sm text-muted-foreground">
                  Get personalized energy-saving tips and automation suggestions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button onClick={onBack} variant="outline" className="flex-1 bg-transparent">
            Back to Dashboard
          </Button>
          <Button className="flex-1 bg-accent/20 text-accent hover:bg-accent/30">Save & Apply Settings</Button>
        </div>
      </div>
    </div>
  )
}
