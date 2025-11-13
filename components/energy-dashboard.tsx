"use client"
import Navbar from "./navbar"
import EnergyDashboardContent from "./energy-dashboard-content"

type PageSetter = (value: "dashboard" | "conservation" | "pricing" | { type: "appliance"; id: string }) => void

export default function EnergyDashboard({ onNavigate }: { onNavigate: PageSetter }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80">
      <Navbar onNavigate={onNavigate} />
      <EnergyDashboardContent onNavigate={onNavigate} />
    </div>
  )
}
