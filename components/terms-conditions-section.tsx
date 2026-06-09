"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"

const termsItems = [
  {
    question: "How are weekly tickets drawn?",
    answer:
      "Weekly tickets are drawn randomly at the end of each week during the campaign period. Winners will be announced on our official social media channels and contacted directly via registered email and phone.",
  },
  {
    question: "What happens to my tickets after weekly draws?",
    answer:
      "All tickets collected throughout the tournament will automatically enter the Grand Final Lucky Draw on July 19th, 2026. Your chances accumulate over time - the more you bet, the better your odds!",
  },
  {
    question: "How do I qualify for the promotion?",
    answer:
      "To qualify, you must be a registered 1XBET user in Cambodia and place bets of at least $5 USD on any World Cup 2026 matches during the campaign period (11 June - 19 July 2026).",
  },
  {
    question: "Are there any restrictions?",
    answer:
      "General promotional terms and conditions apply. This promotion is available only to eligible participants in Cambodia aged 18+. Location restrictions may apply. One entry per user per bet.",
  },
  {
    question: "How will I receive my prize?",
    answer:
      "Winners will be contacted via their registered email and phone number within 48 hours. Physical prizes (Watch, Speakers, Power Banks) will be delivered to your registered address. Digital prizes (freebets, bonus money, gift cards) will be credited to your 1XBET account instantly.",
  },
]

export function TermsConditionsSection() {
  return (
    <section id="terms" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-royal-blue/10 text-royal-blue px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-wide">FAQ</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-royal-blue">Terms & Conditions</h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about the WC 2026 Lucky Draw promotion.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border-2 border-border p-3 md:p-4">
          <Accordion type="single" collapsible className="w-full">
            {termsItems.map((item, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="border-b border-border last:border-b-0 px-2 md:px-4"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-royal-blue hover:no-underline py-6 font-semibold text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-sm leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
