"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import EnergyDashboard from "@/components/energy-dashboard"
import ApplianceDetail from "@/components/appliance-detail"
import EnergyConservation from "@/components/energy-conservation"
import PricingPage from "@/components/pricing-page"
import ApplianceConnection from "@/components/appliance-connection"
import SmartScheduling from "@/components/smart-scheduling"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<
    "dashboard" | "conservation" | "pricing" | "appliance-connection" | "scheduling" | { type: "appliance"; id: string }
  >("dashboard")

  return (
    <main className="min-h-screen bg-background">
      {typeof currentPage === "string" ? (
        <>
          {currentPage === "dashboard" && <EnergyDashboard onNavigate={setCurrentPage} />}
          {currentPage === "conservation" && <EnergyConservation onBack={() => setCurrentPage("dashboard")} />}
          {currentPage === "pricing" && <PricingPage onBack={() => setCurrentPage("dashboard")} />}
          {currentPage === "appliance-connection" && <ApplianceConnection onBack={() => setCurrentPage("dashboard")} />}
          {currentPage === "scheduling" && (
            <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 p-6">
              <div className="container mx-auto max-w-5xl space-y-6">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setCurrentPage("dashboard")}
                    className="p-2 hover:bg-border/20 rounded-lg transition-all"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div>
                    <h1 className="text-3xl font-bold">Smart Scheduling</h1>
                    <p className="text-sm text-muted-foreground mt-1">AI-powered automation and schedule management</p>
                  </div>
                </div>
                <SmartScheduling />
              </div>
            </div>
          )}
        </>
      ) : (
        <ApplianceDetail applianceId={currentPage.id} onBack={() => setCurrentPage("dashboard")} />
      )}
    </main>
  )
}
