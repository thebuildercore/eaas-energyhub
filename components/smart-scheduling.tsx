"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Zap, TrendingDown, Sparkles, Plus } from "lucide-react"

interface ScheduleRecommendation {
  id: string
  appliance: string
  currentTime: string
  suggestedTime: string
  reason: string
  savings: number
  carbonSavings: number
  difficulty: "easy" | "medium" | "hard"
}

const aiScheduleRecommendations: ScheduleRecommendation[] = [
  {
    id: "1",
    appliance: "Washing Machine",
    currentTime: "3:00 PM (Peak)",
    suggestedTime: "3:00 AM (Off-Peak)",
    reason: "AI detected 45% cost savings during off-peak hours",
    savings: 180,
    carbonSavings: 2.1,
    difficulty: "easy",
  },
  {
    id: "2",
    appliance: "Water Heater",
    currentTime: "7:00 AM (Rising)",
    suggestedTime: "5:30 AM (Off-Peak)",
    reason: "Shift 30 minutes earlier to catch off-peak tariff",
    savings: 240,
    carbonSavings: 3.2,
    difficulty: "medium",
  },
  {
    id: "3",
    appliance: "Dishwasher",
    currentTime: "6:00 PM (Peak)",
    suggestedTime: "11:30 PM (Off-Peak)",
    reason: "AI predicts 52% cost reduction with delayed start",
    savings: 95,
    carbonSavings: 1.3,
    difficulty: "easy",
  },
  {
    id: "4",
    appliance: "EV Charging",
    currentTime: "6:00 PM (Peak)",
    suggestedTime: "12:00 AM - 6:00 AM (Off-Peak)",
    reason: "Overnight charging avoids peak hours completely",
    savings: 560,
    carbonSavings: 7.5,
    difficulty: "hard",
  },
]

const tariffSchedule = [
  { time: "12 AM - 5 AM", rate: "₹4/kWh", status: "Super Off-Peak", color: "bg-accent/20 text-accent" },
  { time: "5 AM - 9 AM", rate: "₹5/kWh", status: "Off-Peak", color: "bg-primary/20 text-primary" },
  { time: "9 AM - 6 PM", rate: "₹10/kWh", status: "Peak", color: "bg-destructive/20 text-destructive" },
  { time: "6 PM - 11 PM", rate: "₹9/kWh", status: "Evening Peak", color: "bg-orange-500/20 text-orange-500" },
  { time: "11 PM - 12 AM", rate: "₹5/kWh", status: "Late Off-Peak", color: "bg-primary/20 text-primary" },
]

export default function SmartScheduling() {
  const [appliedSchedules, setAppliedSchedules] = useState<string[]>([])
  const [customSchedules, setCustomSchedules] = useState<ScheduleRecommendation[]>([])

  const toggleApplySchedule = (id: string) => {
    setAppliedSchedules((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const totalMonthlySavings = aiScheduleRecommendations
    .filter((r) => appliedSchedules.includes(r.id))
    .reduce((sum, r) => sum + r.savings, 0)

  const totalCarbonSavings = aiScheduleRecommendations
    .filter((r) => appliedSchedules.includes(r.id))
    .reduce((sum, r) => sum + r.carbonSavings, 0)

  return (
    <div className="space-y-8">
      {/* Header with Summary */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            AI-Powered Smart Scheduling
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            Automated schedule recommendations based on tariff times and usage patterns
          </p>
        </div>

        {/* Applied Savings Summary */}
        {appliedSchedules.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="glass border-accent/30 bg-accent/5">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Savings Applied</p>
                    <p className="text-3xl font-bold text-accent mt-2">₹{totalMonthlySavings}</p>
                  </div>
                  <TrendingDown className="w-8 h-8 text-accent opacity-50" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-accent/30 bg-accent/5">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Carbon Reduced</p>
                    <p className="text-3xl font-bold text-accent mt-2">{totalCarbonSavings.toFixed(1)} kg</p>
                  </div>
                  <Zap className="w-8 h-8 text-accent opacity-50" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Tariff Schedule Reference */}
      <Card className="glass border-border/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Today's Tariff Schedule
          </CardTitle>
          <CardDescription>Current electricity rates throughout the day</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {tariffSchedule.map((slot, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-border/10 rounded-lg">
                <div className="space-y-1">
                  <p className="text-sm font-semibold">{slot.time}</p>
                  <p className="text-xs text-muted-foreground">{slot.rate}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${slot.color}`}>{slot.status}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            AI Recommendations ({aiScheduleRecommendations.length})
          </h3>
          <span className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-semibold">
            {appliedSchedules.length} Applied
          </span>
        </div>

        <div className="space-y-3">
          {aiScheduleRecommendations.map((rec) => {
            const isApplied = appliedSchedules.includes(rec.id)
            return (
              <Card
                key={rec.id}
                className={`glass border-border/20 transition-all ${isApplied ? "border-accent/40 bg-accent/5" : ""}`}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{rec.appliance}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          <span
                            className={`inline-block px-2 py-0.5 rounded mr-2 ${
                              rec.difficulty === "easy"
                                ? "bg-accent/20 text-accent"
                                : rec.difficulty === "medium"
                                  ? "bg-primary/20 text-primary"
                                  : "bg-orange-500/20 text-orange-500"
                            }`}
                          >
                            {rec.difficulty.charAt(0).toUpperCase() + rec.difficulty.slice(1)}
                          </span>
                        </p>
                      </div>
                      <button
                        onClick={() => toggleApplySchedule(rec.id)}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                          isApplied
                            ? "bg-accent/20 text-accent"
                            : "bg-muted/20 text-muted-foreground hover:bg-accent/20 hover:text-accent"
                        }`}
                      >
                        {isApplied ? "Applied" : "Apply"}
                      </button>
                    </div>

                    {/* Time Comparison */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-destructive/10 rounded-lg">
                        <p className="text-xs text-muted-foreground">Current Time</p>
                        <p className="text-sm font-semibold text-destructive mt-1">{rec.currentTime}</p>
                      </div>
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <p className="text-xs text-muted-foreground">Suggested Time</p>
                        <p className="text-sm font-semibold text-accent mt-1">{rec.suggestedTime}</p>
                      </div>
                    </div>

                    {/* Reason */}
                    <p className="text-sm text-muted-foreground">{rec.reason}</p>

                    {/* Benefits */}
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border/20">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Monthly Savings</p>
                        <p className="text-lg font-bold text-primary">₹{rec.savings}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Carbon Reduction</p>
                        <p className="text-lg font-bold text-accent">{rec.carbonSavings} kg CO₂</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Custom Schedule Creator */}
      <Card className="glass border-border/20 border-primary/30 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Custom Schedule
          </CardTitle>
          <CardDescription>Manually create a schedule for any appliance</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full bg-primary/20 text-primary hover:bg-primary/30">
            <Plus className="w-4 h-4 mr-2" />
            Add New Schedule
          </Button>
        </CardContent>
      </Card>

      {/* Implementation Button */}
      <Button className="w-full h-12 bg-accent/20 text-accent hover:bg-accent/30 text-base font-semibold">
        Apply Selected Schedules & Save
      </Button>
    </div>
  )
}
