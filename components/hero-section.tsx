"use client"

import { Trophy, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* High-energy stadium background */}
      <div className="absolute inset-0">
        <Image
          src="https://cdn.prod.website-files.com/689fd0a66c26ce8fe1446c25/69d95f4c71d00684ba1d8e76_FWC26_Ecomm_Photo_Update_B_1000x720.webp"
          alt="WC2026_logo_big"
          fill
          className="object-cover"
          priority
        />
        {/* Vibrant overlay - bright with blue tint for brand consistency */}
        <div className="absolute inset-0 bg-gradient-to-b from-royal-blue/40 via-sky-blue/30 to-white/95" />
      </div>

      {/* Festive confetti decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-24 right-[10%] w-6 h-6 bg-neon-cyan rounded-lg confetti" />
        <div className="absolute top-32 left-[15%] w-4 h-4 bg-gold rounded-full confetti confetti-delay-1" />
        <div className="absolute top-48 right-[25%] w-5 h-5 bg-neon-green rounded-lg rotate-45 confetti confetti-delay-2" />
        <div className="absolute top-64 left-[8%] w-3 h-3 bg-royal-blue rounded-full confetti confetti-delay-3" />
        <div className="absolute top-40 right-[8%] w-4 h-4 bg-sky-blue rounded-lg confetti confetti-delay-4" />
        <Star className="absolute top-36 left-[30%] w-6 h-6 text-gold confetti confetti-delay-2" />
        <Sparkles className="absolute top-56 right-[18%] w-5 h-5 text-neon-cyan confetti confetti-delay-3" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 md:px-8 py-4">
        <div className="flex items-center gap-2">
          <div className="bg-royal-blue text-white font-black text-xl md:text-2xl px-4 py-2 rounded-lg shadow-lg">
            1XBET
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <a href="#how-it-works" className="text-white drop-shadow-md hover:text-neon-cyan transition-colors">How It Works</a>
          <a href="#tickets" className="text-white drop-shadow-md hover:text-neon-cyan transition-colors">Tickets</a>
          <a href="#prizes" className="text-white drop-shadow-md hover:text-neon-cyan transition-colors">Prizes</a>
          <a href="#terms" className="text-white drop-shadow-md hover:text-neon-cyan transition-colors">Terms</a>
        </nav>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-8 text-center pt-8">
        {/* Trophy badge */}
        <div className="inline-flex items-center gap-2 bg-gold/90 text-foreground px-4 py-2 rounded-full mb-6 shadow-lg">
          <Trophy className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-wide">World Cup 2026 Festival</span>
          <Trophy className="w-5 h-5" />
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-2 drop-shadow-lg">
          <span className="block text-white">WC 2026</span>
          <span className="block bg-gradient-to-r from-gold via-yellow-400 to-gold bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">LUCKY DRAW</span>
        </h1>

        <p className="text-white/80 text-sm md:text-base mb-2 font-semibold bg-royal-blue/60 backdrop-blur-sm px-4 py-1.5 rounded-full">
          11 June - 19 July 2026
        </p>

        <p className="text-foreground max-w-xl text-base md:text-lg mb-8 leading-relaxed bg-white/90 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg">
          Place bets on World Cup matches, collect tickets, and win <span className="font-bold text-royal-blue">Huawei Watches</span>, <span className="font-bold text-royal-blue">Speakers</span>, <span className="font-bold text-royal-blue">Power Banks</span> & more!
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mb-10">
          <Button 
            size="lg" 
            className="flex-1 btn-neon text-base h-16 rounded-2xl text-lg"
          >
            Register & Join Promo
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex flex-col items-center pb-8">
        <span className="text-foreground/70 text-xs font-medium mb-2">Scroll to see ticket tiers</span>
        <div className="w-7 h-12 border-3 border-royal-blue rounded-full flex justify-center pt-2 bg-white/80">
          <div className="w-1.5 h-4 bg-neon-cyan rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
