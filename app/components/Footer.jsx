import Link from 'next/link';
import {
  Zap,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import {
  FaInstagram,
  FaXTwitter,
  FaFacebookF,
  FaYoutube,
} from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: About */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-brand-blue flex items-center justify-center">
                <Zap className="h-5 w-5 text-white fill-white" />
              </div>
              <span className="font-heading text-xl font-extrabold text-white">
                Smart<span className="text-brand-orange">Link</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Nigeria&apos;s trusted destination for authentic laptops, factory
              unlocked smartphones, and original fast-charging accessories.
              Tested, verified, and backed by a 1-Year Warranty.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="h-9 w-9 rounded-lg bg-slate-800 hover:bg-brand-blue text-white flex items-center justify-center transition"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="h-9 w-9 rounded-lg bg-slate-800 hover:bg-brand-blue text-white flex items-center justify-center transition"
              >
                <FaXTwitter className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="h-9 w-9 rounded-lg bg-slate-800 hover:bg-brand-blue text-white flex items-center justify-center transition"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="h-9 w-9 rounded-lg bg-slate-800 hover:bg-brand-blue text-white flex items-center justify-center transition"
              >
                <FaYoutube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-white text-base mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#categories"
                  className="hover:text-brand-orange transition"
                >
                  Shop by Category
                </a>
              </li>
              <li>
                <a
                  href="#featured-products"
                  className="hover:text-brand-orange transition"
                >
                  Featured Gadgets
                </a>
              </li>
              <li>
                <a
                  href="#deal-of-the-day"
                  className="hover:text-brand-orange transition"
                >
                  Deal of the Day
                </a>
              </li>
              <li>
                <a
                  href="#why-choose-us"
                  className="hover:text-brand-orange transition"
                >
                  1-Year Warranty Policy
                </a>
              </li>
              <li>
                <a
                  href="#why-choose-us"
                  className="hover:text-brand-orange transition"
                >
                  Laptop &amp; Phone Swap
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="font-heading font-bold text-white text-base mb-4">
              Store &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-orange shrink-0 mt-1" />
                <span>
                  Gidan Kwanu, Minna Niger State
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-blue shrink-0" />
                <span>+234 7060457692</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-blue shrink-0" />
                <span>support@Smart-Link.ng</span>
              </li>
              <li className="text-xs text-slate-500 pt-1">
                Mon – Sat: 8:30 AM – 6:30 PM (WAT)
              </li>
            </ul>
          </div>

          {/* Column 4: Payment Methods */}
          <div>
            <h3 className="font-heading font-bold text-white text-base mb-4">
              Accepted Payments
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              256-bit SSL encrypted checkout powered by trusted Nigerian
              payment gateways.
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-white">
              <div className="flex items-center gap-2 rounded-lg bg-slate-800/90 border border-slate-700 px-3 py-2">
                <CreditCard className="h-4 w-4 text-sky-400" />
                Paystack
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-800/90 border border-slate-700 px-3 py-2">
                <CreditCard className="h-4 w-4 text-amber-400" />
                Flutterwave
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-800/90 border border-slate-700 px-3 py-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Bank Transfer
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-800/90 border border-slate-700 px-3 py-2">
                <ShieldCheck className="h-4 w-4 text-brand-orange" />
                Lagos POD
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Smart-Link Nigeria Technologies Ltd. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-slate-300 transition">
              Privacy Policy
            </a>
            <a href="#top" className="hover:text-slate-300 transition">
              Terms of Service
            </a>
            <a href="#top" className="hover:text-slate-300 transition">
              Return Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}