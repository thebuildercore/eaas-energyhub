"use client"

import { Button } from "@/components/ui/button"
import { Zap, Menu, X } from "lucide-react"
import { useState } from "react"

type PageSetter = (
  value: "dashboard" | "conservation" | "pricing" | "appliance-connection" | "scheduling" | string,
) => void

export default function Navbar({ onNavigate }: { onNavigate: PageSetter }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-border/20 bg-background/80 backdrop-blur-md glass">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("dashboard")}>
            <div className="p-2 rounded-lg bg-accent/20 text-accent">
              <Zap className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg hidden sm:inline">EnergyHub</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" onClick={() => onNavigate("dashboard")} className="hover:bg-border/20">
              Dashboard
            </Button>
            <Button variant="ghost" onClick={() => onNavigate("conservation")} className="hover:bg-border/20">
              Conservation
            </Button>
            <Button variant="ghost" onClick={() => onNavigate("appliance-connection")} className="hover:bg-border/20">
              Devices
            </Button>
            <Button variant="ghost" onClick={() => onNavigate("scheduling")} className="hover:bg-border/20">
              Scheduling
            </Button>
            <Button variant="ghost" onClick={() => onNavigate("pricing")} className="hover:bg-border/20">
              Pricing
            </Button>
            <Button className="bg-accent/20 text-accent hover:bg-accent/30 ml-2">Sign In</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/20 py-4 space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start hover:bg-border/20"
              onClick={() => {
                onNavigate("dashboard")
                setIsMenuOpen(false)
              }}
            >
              Dashboard
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start hover:bg-border/20"
              onClick={() => {
                onNavigate("conservation")
                setIsMenuOpen(false)
              }}
            >
              Conservation
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start hover:bg-border/20"
              onClick={() => {
                onNavigate("appliance-connection")
                setIsMenuOpen(false)
              }}
            >
              Devices
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start hover:bg-border/20"
              onClick={() => {
                onNavigate("scheduling")
                setIsMenuOpen(false)
              }}
            >
              Scheduling
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start hover:bg-border/20"
              onClick={() => {
                onNavigate("pricing")
                setIsMenuOpen(false)
              }}
            >
              Pricing
            </Button>
            <Button className="w-full bg-accent/20 text-accent hover:bg-accent/30">Sign In</Button>
          </div>
        )}
      </div>
    </nav>
  )
}
