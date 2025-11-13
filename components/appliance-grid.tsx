"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Snowflake, Zap, Waves, Wind } from "lucide-react"

interface Appliance {
  id: string
  name: string
  power: number
  status: "on" | "off"
  icon: React.ReactNode
  color: string
}

const appliances: Appliance[] = [
  { id: "1", name: "AC", power: 1200, status: "on", icon: <Wind className="w-6 h-6" />, color: "text-blue-400" },
  {
    id: "2",
    name: "Refrigerator",
    power: 450,
    status: "on",
    icon: <Snowflake className="w-6 h-6" />,
    color: "text-cyan-400",
  },
  {
    id: "3",
    name: "Water Heater",
    power: 2000,
    status: "off",
    icon: <Waves className="w-6 h-6" />,
    color: "text-red-400",
  },
  {
    id: "4",
    name: "Lights",
    power: 300,
    status: "on",
    icon: <Lightbulb className="w-6 h-6" />,
    color: "text-yellow-400",
  },
  {
    id: "5",
    name: "Washing Machine",
    power: 1500,
    status: "off",
    icon: <Zap className="w-6 h-6" />,
    color: "text-purple-400",
  },
]

export default function ApplianceGrid({ onApplianceClick }: { onApplianceClick: (id: string) => void }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-muted-foreground px-1">Connected Devices</h3>
      <div className="space-y-3">
        {appliances.map((appliance) => (
          <Card
            key={appliance.id}
            className="glass border-border/20 cursor-pointer hover:bg-card/60 transition-all hover:border-accent/40"
            onClick={() => onApplianceClick(appliance.id)}
          >
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`${appliance.status === "on" ? appliance.color : "text-muted-foreground"} transition-colors`}
                >
                  {appliance.icon}
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    appliance.status === "on" ? "bg-accent/20 text-accent" : "bg-muted/20 text-muted-foreground"
                  }`}
                >
                  {appliance.status === "on" ? "ON" : "OFF"}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold">{appliance.name}</p>
                <p className="text-xs text-muted-foreground">{appliance.power}W</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
