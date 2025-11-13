"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, TrendingDown, AlertCircle, CheckCircle, Clock } from "lucide-react"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { ChartContainer } from "@/components/ui/chart"

const dailyCosts = [
  { day: "Mon", cost: 180, consumed: 22.5 },
  { day: "Tue", cost: 165, consumed: 20.6 },
  { day: "Wed", cost: 198, consumed: 24.8 },
  { day: "Thu", cost: 172, consumed: 21.5 },
  { day: "Fri", cost: 185, consumed: 23.1 },
  { day: "Sat", cost: 205, consumed: 25.6 },
  { day: "Sun", cost: 220, consumed: 27.5 },
]

const applianceBreakdown = [
  { name: "AC", cost: 320, percentage: 35 },
  { name: "Refrigerator", cost: 220, percentage: 24 },
  { name: "Water Heater", cost: 180, percentage: 20 },
  { name: "Lights", cost: 140, percentage: 15 },
  { name: "Others", cost: 65, percentage: 6 },
]

const colors = [
  "var(--color-accent)",
  "var(--color-primary)",
  "var(--color-secondary)",
  "var(--color-chart-4)",
  "var(--color-muted)",
]

const monthlyProjection = [
  { date: "Week 1", cost: 1240 },
  { date: "Week 2", cost: 1185 },
  { date: "Week 3", cost: 1320 },
  { date: "Week 4", cost: 1450 },
  { date: "Est. Total", cost: 5195 },
]

const tariffPlans = [
  { name: "Standard Plan", monthly: "₹5,195", features: ["Basic monitoring", "Weekly reports", "Standard support"] },
  {
    name: "Smart Plan",
    monthly: "₹6,500",
    features: ["Real-time monitoring", "AI recommendations", "Priority support", "Schedule optimization"],
  },
  {
    name: "Pro Plan",
    monthly: "₹8,999",
    features: ["24/7 monitoring", "Advanced AI", "Premium support", "Full automation"],
  },
]

const savingsComparison = [
  { category: "Current Usage", cost: 5195 },
  { category: "With Tips", cost: 4640 },
  { category: "With Smart Scheduling", cost: 4160 },
  { category: "With Full Optimization", cost: 3445 },
]

export default function PricingPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 p-6">
      <div className="container mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="hover:bg-border/20">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Pricing & Analysis</h1>
            <p className="text-sm text-muted-foreground mt-1">Detailed cost breakdown and projections</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">Today's Cost</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-accent">₹220</p>
              <p className="text-xs text-muted-foreground mt-1">27.5 kWh consumed</p>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">₹1,325</p>
              <p className="text-xs text-muted-foreground mt-1">165.6 kWh consumed</p>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-secondary">₹5,195</p>
              <p className="text-xs text-muted-foreground mt-1">Est. projection</p>
            </CardContent>
          </Card>

          <Card className="glass border-border/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-medium">Potential Saving</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-accent flex items-center gap-1">
                <TrendingDown className="w-5 h-5" />
                ₹1,750
              </p>
              <p className="text-xs text-muted-foreground mt-1">With optimization</p>
            </CardContent>
          </Card>
        </div>

        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base">Monthly Cost Optimization Potential</CardTitle>
            <CardDescription>Projected savings with different optimization levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                cost: { label: "Monthly Cost (₹)", color: "var(--color-primary)" },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={savingsComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
                  <XAxis
                    dataKey="category"
                    stroke="var(--color-muted-foreground)"
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip />
                  <Bar dataKey="cost" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 p-3 bg-accent/20 rounded-lg">
              <p className="text-sm text-accent font-semibold">Total Annual Potential Savings: ₹20,860</p>
            </div>
          </CardContent>
        </Card>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Cost Trend */}
          <Card className="glass border-border/20">
            <CardHeader>
              <CardTitle className="text-base">Daily Cost Trend</CardTitle>
              <CardDescription>Last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  cost: { label: "Daily Cost (₹)", color: "var(--color-accent)" },
                }}
                className="h-64"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyCosts}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
                    <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip cursor={{ fill: "rgba(255,255,255,0.1)" }} />
                    <Bar dataKey="cost" fill="var(--color-accent)" opacity={0.8} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Appliance Cost Breakdown */}
          <Card className="glass border-border/20">
            <CardHeader>
              <CardTitle className="text-base">Cost Breakdown</CardTitle>
              <CardDescription>By appliance (this week)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  value: { label: "Cost (₹)" },
                }}
                className="h-64"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={applianceBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ₹${entry.cost}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="cost"
                    >
                      {applianceBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index]} opacity={0.8} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Breakdown */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base">Appliance-wise Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {applianceBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-border/10">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[index] }} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{item.cost}</p>
                    <p className="text-xs text-muted-foreground">{item.percentage}% of total</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Projection */}
        <Card className="glass border-border/20">
          <CardHeader>
            <CardTitle className="text-base">Monthly Cost Projection</CardTitle>
            <CardDescription>Based on current consumption patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                cost: { label: "Cost (₹)", color: "var(--color-secondary)" },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyProjection}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
                  <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="cost"
                    stroke="var(--color-secondary)"
                    strokeWidth={3}
                    dot={{ fill: "var(--color-secondary)", r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-xl font-bold mb-4">Service Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tariffPlans.map((plan, index) => (
              <Card
                key={index}
                className={`glass border-border/20 ${index === 1 ? "border-accent/60 lg:scale-105" : ""}`}
              >
                <CardHeader>
                  <CardTitle className="text-base">{plan.name}</CardTitle>
                  <div className="mt-2">
                    <p className="text-3xl font-bold text-accent">{plan.monthly}</p>
                    <p className="text-xs text-muted-foreground">/month</p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${index === 1 ? "bg-accent text-background hover:bg-accent/90" : "bg-border/20 hover:bg-border/40"}`}
                  >
                    {index === 1 ? "Get Started" : "Learn More"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tariff Info */}
        <Card className="glass border-border/20 border-primary/30 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Current Tariff Structure
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-border/10">
                <p className="text-xs text-muted-foreground">Off-Peak</p>
                <p className="font-bold text-sm">₹4-5/unit</p>
                <p className="text-xs text-muted-foreground mt-1">12 AM - 6 AM</p>
              </div>
              <div className="p-3 rounded-lg bg-border/10">
                <p className="text-xs text-muted-foreground">Normal</p>
                <p className="font-bold text-sm">₹6-8/unit</p>
                <p className="text-xs text-muted-foreground mt-1">6 AM - 6 PM</p>
              </div>
              <div className="p-3 rounded-lg bg-border/10">
                <p className="text-xs text-muted-foreground">Peak</p>
                <p className="font-bold text-sm">₹9-10/unit</p>
                <p className="text-xs text-muted-foreground mt-1">6 PM - 12 AM</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="glass border-border/20 border-accent/30 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-accent" />
              Next Steps to Reduce Your Bill
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <ol className="text-sm space-y-2">
              <li className="flex gap-2">
                <span className="text-accent font-bold">1.</span>
                <span>Shift washing machine and water heater to 3-5 AM</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">2.</span>
                <span>Replace remaining incandescent bulbs with LED</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">3.</span>
                <span>Set AC temperature 2-3°C higher during peak hours</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">4.</span>
                <span>Subscribe to Smart Plan for automated optimization</span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
