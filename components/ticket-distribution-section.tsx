import { Ticket, Sparkles, Star } from "lucide-react"

const ticketTiers = [
  { bet: "$5", tickets: 3, highlighted: false },
  { bet: "$10", tickets: 6, highlighted: false },
  { bet: "$20", tickets: 14, highlighted: false },
  { bet: "$40", tickets: 36, highlighted: false },
  { bet: "$60", tickets: 70, highlighted: true, label: "Popular" },
  { bet: "$100", tickets: 130, highlighted: true, label: "Best Value" },
  { bet: "$150", tickets: 210, highlighted: true, label: "Most Tickets" },
  { bet: "$200", tickets: 300, highlighted: false },
  { bet: "$300", tickets: 450, highlighted: false },
  { bet: "$400+", tickets: 650, highlighted: false },
]

export function TicketDistributionSection() {
  return (
    <section id="tickets" className="py-20 px-4 md:px-8 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-sky-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-neon-cyan/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-royal-blue text-white px-4 py-2 rounded-full mb-4">
            <Ticket className="w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-wide">Ticket Tiers</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-royal-blue">Earn More Tickets</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            The more you bet, the more tickets you earn. <span className="text-gold-dark font-semibold">Gold tiers</span> offer the best value!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {ticketTiers.map((tier) => (
            <div
              key={tier.bet}
              className={`relative rounded-3xl p-5 text-center overflow-hidden ${
                tier.highlighted
                  ? "ticket-card-gold text-foreground"
                  : "ticket-card text-white"
              }`}
            >
              {/* Ticket perforations - left side */}
              <div className="absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-around py-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-4 h-4 bg-background rounded-full -ml-2" />
                ))}
              </div>
              
              {/* Ticket perforations - right side */}
              <div className="absolute right-0 top-0 bottom-0 w-4 flex flex-col justify-around py-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-4 h-4 bg-background rounded-full -mr-2" />
                ))}
              </div>

              {/* Highlight badge */}
              {tier.highlighted && tier.label && (
                <div className="absolute -top-0 left-1/2 -translate-x-1/2 text-xs font-black px-3 py-1.5 rounded-b-xl flex items-center gap-1 shadow-lg bg-royal-blue text-white">
                  <Star className="w-3 h-3 fill-current" />
                  {tier.label}
                </div>
              )}
              
              {/* Bet amount */}
              <div className={`text-3xl md:text-4xl font-black mb-1 mt-4 ${tier.highlighted ? "text-royal-blue" : "text-white"}`}>
                {tier.bet}
              </div>
              <div className={`text-xs font-semibold mb-4 uppercase tracking-wider ${tier.highlighted ? "text-royal-blue/70" : "text-white/80"}`}>
                Bet Amount
              </div>
              
              {/* Divider line */}
              <div className={`h-0.5 w-12 mx-auto mb-4 rounded-full ${tier.highlighted ? "bg-royal-blue/30" : "bg-white/30"}`} />
              
              {/* Ticket count */}
              <div className="flex items-center justify-center gap-2 mb-1">
                <Ticket className={`w-6 h-6 ${tier.highlighted ? "text-royal-blue" : "text-neon-cyan"}`} />
                <span className={`text-3xl font-black ${tier.highlighted ? "text-royal-blue" : "text-white"}`}>
                  {tier.tickets}
                </span>
              </div>
              <div className={`text-xs font-semibold uppercase tracking-wider ${tier.highlighted ? "text-royal-blue/70" : "text-white/80"}`}>
                Tickets
              </div>

              {/* Sparkle decoration for highlighted */}
              {tier.highlighted && (
                <Sparkles className="absolute top-3 right-6 w-4 h-4 text-gold pulse-glow" />
              )}
            </div>
          ))}
        </div>

        {/* Info note */}
        <p className="text-center text-sm text-muted-foreground mt-8 bg-secondary px-6 py-3 rounded-full inline-block mx-auto w-full max-w-xl">
          All bets $5+ on World Cup 2026 matches automatically earn tickets
        </p>
      </div>
    </section>
  )
}
