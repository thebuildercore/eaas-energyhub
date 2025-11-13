"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Settings, Zap } from "lucide-react"

type PageSetter = (value: string) => void

export default function DashboardShortcutWidget({ onNavigate }: { onNavigate: PageSetter }) {
  return (
    <Card className="glass border-border/20 hover:border-accent/40 transition-all">
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Connected Devices & Scheduling
          </h3>
          <p className="text-sm text-muted-foreground">
            Add smart appliances and create AI-powered automation schedules
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            onClick={() => onNavigate("appliance-connection")}
            className="bg-primary/20 text-primary hover:bg-primary/30 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Connect Appliances
          </Button>
          <Button
            onClick={() => onNavigate("conservation")}
            className="bg-accent/20 text-accent hover:bg-accent/30 flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Manage Schedules
          </Button>
        </div>

        <div className="p-3 bg-accent/10 rounded-lg space-y-2">
          <p className="text-xs font-semibold text-accent">💡 Pro Tip</p>
          <p className="text-xs text-muted-foreground">
            Connect your appliances to unlock AI-powered scheduling that can save up to 35% on your monthly bill
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
