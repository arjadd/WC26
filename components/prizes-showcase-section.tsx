"use client"

import { DollarSign, Trophy, Gift } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const grandPrizes = [
  {
    name: "HUAWEI WATCH FIT 4",
    winners: "1 Winner",
    image: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/97/9608814/2.jpg?2567",
    value: "$150",
    rank: 1,
  },
  {
    name: "Bluetooth Speakers F6 Konfulon",
    winners: "3 Winners",
    image: "https://snapdeal.pk/cdn/shop/files/1-14.jpg?v=1740225775",
    value: "$60 each",
    rank: 2,
  },
  {
    name: "Power Bank 10000mAh Konfulon",
    winners: "5 Winners",
    image: "https://konfulononline.com/image/catalog/Konfulon%20Joko/A18/A18%20all.jpg",
    value: "$30 each",
    rank: 3,
  },
  {
    name: "$5 Grab Gift Cards",
    winners: "10 Winners",
    image: "https://avatars.githubusercontent.com/u/17284363?s=280&v=4",
    value: "$5 each",
    rank: 4,
  },
]

const weeklyPrizes = [
  { type: "Freebet", amounts: ["$5", "$2", "$1"], winners: "Multiple Winners", icon: Gift },
  { type: "Bonus Money", amounts: ["$5", "$2", "$1"], winners: "Multiple Winners", icon: DollarSign },
]

export function PrizesShowcaseSection() {
  return (
    <section id="prizes" className="py-20 px-4 md:px-8 bg-secondary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-royal-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold text-foreground px-4 py-2 rounded-full mb-4">
            <Trophy className="w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-wide">Amazing Prizes</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-royal-blue">Win Big Rewards</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Weekly lucky draws plus an exciting <span className="text-royal-blue font-semibold">Grand Finale</span> at the end of the tournament!
          </p>
        </div>

        <Tabs defaultValue="grand" className="w-full">
          <TabsList className="w-full max-w-md mx-auto grid grid-cols-2 bg-white h-16 mb-10 p-1.5 rounded-2xl shadow-xl border border-border">
            <TabsTrigger 
              value="grand" 
              className="text-sm font-bold rounded-xl data-[state=active]:bg-royal-blue data-[state=active]:text-white data-[state=active]:shadow-lg transition-all h-full"
            >
              Grand Finale Prizes
            </TabsTrigger>
            <TabsTrigger 
              value="weekly" 
              className="text-sm font-bold rounded-xl data-[state=active]:bg-royal-blue data-[state=active]:text-white data-[state=active]:shadow-lg transition-all h-full"
            >
              Weekly Lucky Draw
            </TabsTrigger>
          </TabsList>

          <TabsContent value="grand" className="mt-0">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {grandPrizes.map((prize) => (
                <div
                  key={prize.name}
                  className="bg-white border-2 border-border rounded-3xl overflow-hidden prize-card shadow-lg"
                >
                  {/* Product image with gradient overlay */}
                  <div className="relative h-52 bg-gradient-to-br from-sky-blue/20 to-royal-blue/10 overflow-hidden">
                    <Image
                      src={prize.image}
                      alt={prize.name}
                      fill
                      className="object-cover"
                    />
                    {/* Rank badge */}
                    <div className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center font-black text-white shadow-lg ${
                      prize.rank === 1 ? "bg-gold" : prize.rank === 2 ? "bg-slate-400" : prize.rank === 3 ? "bg-amber-700" : "bg-royal-blue"
                    }`}>
                      #{prize.rank}
                    </div>
                    {/* Value badge */}
                    <div className="absolute top-3 right-3 bg-neon-cyan text-foreground text-xs font-black px-3 py-1.5 rounded-full shadow-lg">
                      {prize.value}
                    </div>
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-bold text-foreground mb-3 text-base leading-tight">{prize.name}</h3>
                    <span className="inline-flex items-center gap-1 bg-royal-blue/10 text-royal-blue text-sm font-bold px-4 py-2 rounded-full">
                      <Trophy className="w-4 h-4" />
                      {prize.winners}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="mt-0">
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {weeklyPrizes.map((prize) => (
                <div
                  key={prize.type}
                  className="bg-white border-2 border-border rounded-3xl p-8 prize-card shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-sky-blue to-royal-blue rounded-2xl flex items-center justify-center shadow-lg">
                      <prize.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-xl">{prize.type}</h3>
                      <p className="text-sm text-muted-foreground font-medium">{prize.winners}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {prize.amounts.map((amount) => (
                      <span
                        key={amount}
                        className="bg-neon-cyan/20 text-foreground text-base font-bold px-5 py-2.5 rounded-xl border border-neon-cyan/40"
                      >
                        {amount}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            className="btn-neon text-lg h-16 px-12 rounded-2xl"
          >
            Start Earning Tickets Now
          </Button>
        </div>
      </div>
    </section>
  )
}
