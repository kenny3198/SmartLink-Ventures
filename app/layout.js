import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { CartProvider } from './context/CartContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  title: 'Smart-Link Nigeria | Laptops, Smartphones & Original Tech Accessories',
  description:
    'Shop authentic MacBooks, HP & Dell laptops, iPhones, Samsung Galaxy phones, Anker chargers, power banks, and cases in Nigeria with 1-Year Warranty and fast delivery.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans bg-slate-50 text-slate-900">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}