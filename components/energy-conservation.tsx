"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Lightbulb, Thermometer, Droplets, Zap, Clock, Leaf, CheckCircle } from "lucide-react"
import { ChartContainer } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import SmartScheduling from "./smart-scheduling"

const conservationTips = [
  {
    icon: <Thermometer className="w-6 h-6" />,
    title: "Optimal Temperature Settings",
    description: "Set AC to 24-25°C instead of 22°C. This can reduce energy consumption by 10-15%.",
    savings: "15-20%",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Switch to LED Lighting",
    description: "LED lights consume 75% less energy than incandescent bulbs and last much longer.",
    savings: "75%",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Use Smart Scheduling",
    description: "Schedule high-consumption appliances during off-peak hours for significant savings.",
    savings: "20-30%",
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Optimize Water Heating",
    description: "Use water heater only during morning and evening. Consider solar heating alternatives.",
    savings: "25-35%",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Reduce Phantom Load",
    description: "Unplug devices when not in use or use power strips to eliminate standby power consumption.",
    savings: "5-10%",
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Regular Maintenance",
    description: "Clean AC filters and service appliances regularly for optimal efficiency and performance.",
    savings: "10-15%",
  },
]

const scheduleOptimization = [
  {
    time: "12 AM - 6 AM",
    status: "Off-Peak",
    rate: "₹4-5/unit",
    recommendation: "Best for high-consumption tasks",
  },
  {
    time: "6 AM - 9 AM",
    status: "Rising",
    rate: "₹5-6/unit",
    recommendation: "Avoid heavy usage",
  },
  {
    time: "9 AM - 6 PM",
    status: "Peak",
    rate: "₹8-10/unit",
    recommendation: "Minimize all appliances",
  },
  {
    time: "6 PM - 11 PM",
    status: "Rising Peak",
    rate: "₹9-10/unit",
    recommendation: "Very expensive period",
  },
  {
    time: "11 PM - 12 AM",
    status: "Declining",
    rate: "₹6-7/unit",
    recommendation: "Good for scheduling",
  },
]

const savingsProjection = [
  { month: "Current", cost: 4160 },
  { month: "With Tips", cost: 3720 },
  { month: "With Schedule", cost: 3200 },
  { month: "Optimized", cost: 2850 },
]

const applianceSchedules = [
  { name: "Washing Machine", currentTime: "3 PM", bestTime: "3 AM", savings: "₹60" },
  { name: "Water Heater", currentTime: "7 AM", bestTime: "5-7 AM (Off-Peak)", savings: "₹45" },
  { name: "AC", currentTime: "24/7", bestTime: "18:00-06:00", savings: "₹120" },
  { name: "Dishwasher", currentTime: "Evening", bestTime: "1 AM", savings: "₹35" },
]

export default function EnergyConservation({ onBack }: { onBack: () => void }) {
  const [selectedApplianceSchedule, setSelectedApplianceSchedule] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 p-6">
      <div className="container mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="hover:bg-border/20">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Energy Conservation</h1>
            <p className="text-sm text-muted-foreground mt-1">Smart tips and optimal schedules for maximum savings</p>
          </div>
        </div>

        {/* Smart Scheduling */}
        <SmartScheduling />

        {/* Savings Projection */}
        <Card className="glass border-border/20 bg-gradient-to-r from-accent/10 to-primary/10">
          <CardHeader>
            <CardTitle className="text-base">Potential Monthly Savings</CardTitle>
            <CardDescription>Impact of implementing conservation strategies</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                cost: { label: "Monthly Cost (₹)", color: "var(--color-primary)" },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={savingsProjection}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip />
                  <Bar dataKey="cost" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 p-3 bg-accent/20 rounded-lg">
              <p className="text-sm text-accent font-semibold">Potential Annual Savings: ₹15,660 (31% reduction)</p>
            </div>
          </CardContent>
        </Card>

        {/* Conservation Tips */}
        <div>
          <h2 className="text-xl font-bold mb-4">Conservation Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {conservationTips.map((tip, index) => (
              <Card key={index} className="glass border-border/20 hover:border-accent/40 transition-all">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-lg bg-accent/20 text-accent">{tip.icon}</div>
                    <span className="text-xs font-bold px-2 py-1 rounded-full bg-accent/20 text-accent">
                      Save {tip.savings}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{tip.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Smart Schedule Recommendations</h2>
          <Card className="glass border-border/20">
            <CardContent className="p-6">
              <div className="space-y-3">
                {applianceSchedules.map((appliance, index) => (
                  <div key={index} className="p-4 rounded-lg bg-border/10 border border-border/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-sm">{appliance.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{appliance.currentTime}</p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-semibold ${
                            appliance.name === "Washing Machine" && selectedApplianceSchedule === "Washing Machine"
                              ? "bg-accent/20 text-accent"
                              : appliance.name === "Water Heater" && selectedApplianceSchedule === "Water Heater"
                                ? "bg-destructive/20 text-destructive"
                                : "bg-primary/20 text-primary"
                          }`}
                        >
                          {selectedApplianceSchedule === appliance.name ? "Selected" : "Optimal"}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Current:</span>
                        <span>{appliance.currentTime}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Optimal:</span>
                        <span className="text-accent font-semibold">{appliance.bestTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Schedule Optimization */}
        <div>
          <h2 className="text-xl font-bold mb-4">Tariff-Based Schedule Optimization</h2>
          <Card className="glass border-border/20">
            <CardContent className="p-6">
              <div className="space-y-3">
                {scheduleOptimization.map((slot, index) => (
                  <div key={index} className="p-4 rounded-lg bg-border/10 border border-border/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-sm">{slot.time}</p>
                        <p className="text-xs text-muted-foreground mt-1">{slot.rate}</p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-semibold ${
                            slot.status === "Off-Peak"
                              ? "bg-accent/20 text-accent"
                              : slot.status === "Peak" || slot.status === "Rising Peak"
                                ? "bg-destructive/20 text-destructive"
                                : "bg-primary/20 text-primary"
                          }`}
                        >
                          {slot.status}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{slot.recommendation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Smart Recommendations */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Personalized Recommendations</h2>
          <Card className="glass border-border/20 border-accent/30 bg-accent/5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                Shift Laundry to Off-Peak Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm">Running washing machine at 3 AM instead of 3 PM can save ₹60 per wash.</p>
              <p className="text-xs text-accent font-semibold">Potential monthly saving: ₹720</p>
            </CardContent>
          </Card>

          <Card className="glass border-border/20 border-accent/30 bg-accent/5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                Adjust AC Temperature Intelligently
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm">Increase AC setpoint from 22°C to 24°C reduces consumption by 10W/hour.</p>
              <p className="text-xs text-accent font-semibold">Potential monthly saving: ₹580</p>
            </CardContent>
          </Card>

          <Card className="glass border-border/20 border-accent/30 bg-accent/5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                Water Heater Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm">Use heater only during off-peak hours (5-7 AM) to minimize peak-hour costs.</p>
              <p className="text-xs text-accent font-semibold">Potential monthly saving: ₹450</p>
            </CardContent>
          </Card>
        </div>

        {/* Implementation Guide */}
        <Card className="glass border-border/20 border-primary/30 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              Quick Start Guide
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <ol className="text-sm space-y-2">
              <li className="flex gap-2">
                <span className="text-primary font-bold">1.</span>
                <span>Start with LED lighting upgrade - easiest and most impactful change</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">2.</span>
                <span>Set washing machine to run at 3 AM - saves ₹60 per cycle</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">3.</span>
                <span>Increase AC temperature by 2-3°C during peak hours</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">4.</span>
                <span>Schedule water heater for off-peak hours only</span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
