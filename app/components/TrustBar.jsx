import { Truck, ShieldCheck, Lock, RotateCcw } from 'lucide-react';

const trustItems = [
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'Free shipping on orders above ₦50,000',
  },
  {
    icon: ShieldCheck,
    title: '1-Year Warranty',
    description: 'Genuine manufacturer & store warranty',
  },
  {
    icon: Lock,
    title: 'Secure Payment',
    description: 'Paystack, Bank Transfer & Pay on Delivery',
  },
  {
    icon: RotateCcw,
    title: '7-Day Return',
    description: 'Hassle-free exchange & refund guarantee',
  },
];

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {trustItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-blue/30 transition"
              >
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
                  <IconComponent className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-navy-900 text-sm sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}