import { Facebook, Send, Instagram, Youtube, CreditCard, Wallet, QrCode, Smartphone, Banknote, ShieldCheck } from "lucide-react"

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/xbetcambodia" },
  { icon: Send, label: "Telegram", href: "https://t.me/tele1xbetKhmer" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/1xkhbet" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@1XBET-KHME" },
]

const paymentMethods = [
  { icon: CreditCard, name: "ABA Bank" },
  { icon: Banknote, name: "ACLEDA Bank" },
  { icon: QrCode, name: "KHQR" },
  { icon: Smartphone, name: "TrueMoney" },
  { icon: Wallet, name: "PiPay" },
]

export function Footer() {
  return (
    <footer className="section-royal">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-14">
        {/* Social Media */}
        <div className="flex flex-col items-center mb-12">
          <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wide">Follow Us</h3>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-14 h-14 bg-white/15 hover:bg-white/30 border-2 border-white/25 rounded-2xl flex items-center justify-center transition-all hover:scale-110 hover:-translate-y-1"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6 text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-12">
          <h3 className="text-base font-bold text-white text-center mb-5 uppercase tracking-wide">
            Fast & Secure Cambodian Payment Methods
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {paymentMethods.map((method) => (
              <div
                key={method.name}
                className="flex items-center gap-2.5 bg-white/15 border-2 border-white/25 rounded-2xl px-5 py-3"
              >
                <method.icon className="w-5 h-5 text-neon-cyan" />
                <span className="text-sm text-white font-semibold">{method.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Responsible Gambling */}
        <div className="text-center border-t border-white/20 pt-10">
          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-3xl p-6 max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-neon-cyan" />
              <span className="font-bold text-white text-sm uppercase tracking-wide">Play Responsibly</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Gambling should be entertaining. Bet only what you can afford to lose. If you feel you have a gambling problem, please seek help. 
              This promotion is for users 18+ only in Cambodia.
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="bg-white text-royal-blue font-black text-2xl px-6 py-3 rounded-xl shadow-lg">
              1XBET
            </div>
          </div>
          
          <p className="text-sm text-white/60">
            © 2026 1XBET Cambodia. All rights reserved. Terms and conditions apply.
          </p>
        </div>
      </div>
    </footer>
  )
}
