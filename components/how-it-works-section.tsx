import { CircleDollarSign, Ticket, Trophy, Sparkles } from "lucide-react"

const steps = [
  {
    icon: CircleDollarSign,
    title: "Place Bets",
    description: "Bet at least $5 USD on any World Cup 2026 matches during the campaign.",
  },
  {
    icon: Ticket,
    title: "Earn Tickets",
    description: "Higher bet amounts earn you exponentially more tickets. Gold tiers = best value!",
  },
  {
    icon: Trophy,
    title: "Win Prizes",
    description: "Participate in Weekly Draws and the Grand Final Lucky Draw for amazing prizes.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 md:px-8 section-royal relative overflow-hidden">
      {/* Decorative sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-16 left-[10%] w-6 h-6 text-neon-cyan/40 confetti confetti-delay-1" />
        <Sparkles className="absolute top-24 right-[15%] w-5 h-5 text-gold/50 confetti confetti-delay-2" />
        <Sparkles className="absolute bottom-20 left-[20%] w-4 h-4 text-white/30 confetti confetti-delay-3" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-white">How It Works</h2>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Three easy steps to start winning amazing prizes during the World Cup 2026!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative bg-white/15 backdrop-blur-md border-2 border-white/25 rounded-3xl p-8 text-center group hover:bg-white/25 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Step number */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-neon-cyan text-foreground rounded-2xl flex items-center justify-center font-black text-xl shadow-lg rotate-3 group-hover:rotate-0 transition-transform">
                {index + 1}
              </div>
              
              {/* Icon */}
              <div className="mt-8 mb-6 flex justify-center">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-colors shadow-inner">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
              <p className="text-white/75 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
