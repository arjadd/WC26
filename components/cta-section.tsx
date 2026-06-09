"use client"

import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-12 px-4 bg-gradient-to-r from-sky-blue to-royal-blue">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-balance">
          Ready to Win Amazing Prizes?
        </h2>
        <p className="text-white/90 mb-6 text-lg">
          Fill out the registration form and start collecting your lucky draw tickets today!
        </p>
        <Button 
          size="lg"
          className="bg-gradient-to-r from-neon-green to-emerald-400 hover:from-emerald-400 hover:to-neon-green text-royal-blue font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-neon-green/30 hover:shadow-neon-green/50 transition-all duration-300 hover:scale-105"
        >
          <FileText className="w-5 h-5 mr-2" />
          Fill the Form to Join
        </Button>
      </div>
    </section>
  )
}
