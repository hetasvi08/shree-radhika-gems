import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  FaApple,
  FaCcAmex,
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
  FaFacebookF,
  FaGooglePay,
  FaGooglePlay,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaSnapchatGhost,
  FaTiktok,
  FaWhatsapp,
  FaYoutube
} from 'react-icons/fa';
import { SiX } from 'react-icons/si';
import { PublicNavbar } from './navigation/PublicNavbar';

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'The Founder', to: '/founder' },
  { label: "FAQ's", to: '/faqs' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Refund Policy', to: '/refund-policy' },
  { label: 'Shipping Policy', to: '/shipping-returns' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Developer Info', to: '/developer-info' }
];

const labGrownLinks = [
  { label: 'Baguette Diamond Watch.', to: '/products?search=baguette-diamond-watch' },
  { label: 'Diamonds On bezel.', to: '/products?search=diamonds-on-bezel' },
  { label: 'Full iced out watch.', to: '/products?search=full-iced-out-watch' },
  { label: 'G-shock Diamond watch.', to: '/products?search=g-shock-diamond-watch' },
  { label: 'Half iced out watch clean face.', to: '/products?search=half-iced-out-watch-clean-face' },
  { label: 'Half Iced Out Watch.', to: '/products?search=half-iced-out-watch' },
  { label: 'Iced out watch clean face.', to: '/products?search=iced-out-watch-clean-face' },
  { label: 'Ivevar Custom Watch.', to: '/products?search=custom-watch' },
  { label: 'Top Selling Watch.', to: '/products?search=top-selling-watch' },
  { label: 'All Lab Grown Diamond Watch.', to: '/products?search=lab-grown-diamond-watch' }
];

const moissaniteLinks = [
  { label: 'Baguette Diamond Watch', to: '/products?search=baguette-diamond-watch' },
  { label: 'Diamonds On bezels', to: '/products?search=diamonds-on-bezels' },
  { label: 'G-shock Diamond watch', to: '/products?search=g-shock-diamond-watch' },
  { label: 'Half iced out watch clean face', to: '/products?search=half-iced-out-watch-clean-face' },
  { label: 'Iced out watch clean face', to: '/products?search=iced-out-watch-clean-face' },
  { label: 'Ivevar Custom Watch', to: '/products?search=custom-watch' },
  { label: 'Top Selling Watch', to: '/products?search=top-selling-watch' },
  { label: 'All Moissanite Diamonds Watches', to: '/products?search=moissanite-diamond-watch' }
];

const resourceLinks = [
  { label: 'The Blog', to: '/blog' },
  { label: 'Find Your Ring Size', to: '/ring-size' },
  { label: 'Jewelry Care', to: '/jewelry-care' },
  { label: 'Order Process', to: '/order-process' },
  { label: 'Diamond Size Chart', to: '/diamond-size-chart' },
  { label: 'Moissanite vs Diamond Size Chart', to: '/moissanite-diamond-size-chart' },
  { label: 'Moissanite vs Lab Grown', to: '/moissanite-lab-grown' },
  { label: 'Diamond vs Diamond', to: '/diamond-vs-diamond' }
];

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com', icon: FaFacebookF, className: 'bg-[#4267B2]' },
  { label: 'WhatsApp', href: 'https://wa.me/919999999999', icon: FaWhatsapp, className: 'bg-[#25D366]' },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: FaYoutube, className: 'bg-[#FF0000]' },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: FaInstagram, className: 'bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5]' },
  { label: 'Pinterest', href: 'https://www.pinterest.com', icon: FaPinterestP, className: 'bg-[#E60023]' },
  { label: 'X', href: 'https://x.com', icon: SiX, className: 'bg-[#111111]' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: FaLinkedinIn, className: 'bg-[#0A66C2]' },
  { label: 'Snapchat', href: 'https://www.snapchat.com', icon: FaSnapchatGhost, className: 'bg-[#FFFC00] text-black' },
  { label: 'TikTok', href: 'https://www.tiktok.com', icon: FaTiktok, className: 'bg-[#111111]' }
];

const paymentMethods = [
  { label: 'PayPal', icon: FaCcPaypal },
  { label: 'VISA', icon: FaCcVisa },
  { label: 'Mastercard', icon: FaCcMastercard },
  { label: 'AMEX', icon: FaCcAmex },
  { label: 'Shop Pay' },
  { label: 'G Pay', icon: FaGooglePay },
  { label: 'bread pay' },
  { label: 'Apple Pay', icon: FaApple }
];

const FooterColumn = ({ title, links }: { title: string; links: Array<{ label: string; to: string }> }) => (
  <div>
    <h2 className="text-xl font-semibold leading-tight text-white">{title}</h2>
    <div className="mt-4 space-y-3">
      {links.map((link) => (
        <Link key={`${title}-${link.label}`} to={link.to} className="block text-[17px] leading-6 text-neutral-400 transition hover:text-white hover:underline">
          {link.label}
        </Link>
      ))}
    </div>
  </div>
);

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-white text-ink flex flex-col">
      <div className="flex-1 flex flex-col min-h-screen">
        <PublicNavbar />

        <main className="bg-white flex-1">{children}</main>

        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-3 py-2.5 text-xs font-semibold text-white shadow-luxury transition hover:bg-emerald-600 sm:bottom-5 sm:right-5 sm:px-4 sm:py-3 sm:text-sm"
        >
          WhatsApp
        </a>

        <footer className="bg-black text-white">
          <div className="mx-auto max-w-[1680px] px-6 py-8 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr_1fr_1.15fr_1.65fr]">
              <FooterColumn title="Shree Radhika Gems" links={companyLinks} />
              <FooterColumn title="Lab Grown Diamonds" links={labGrownLinks} />
              <FooterColumn title="Moissanite" links={moissaniteLinks} />
              <FooterColumn title="Resources/Education" links={resourceLinks} />

              <div className="lg:pl-4">
                <h2 className="text-xl font-semibold text-white">Follow Us</h2>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={link.label}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-white ring-2 ring-white/80 transition hover:scale-105 ${link.className}`}
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>

                <h2 className="mt-10 text-xl font-semibold text-white">Download Our App</h2>
                <div className="mt-5 space-y-4">
                  <a
                    href="https://play.google.com/store"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-w-[180px] items-center gap-3 rounded-md border border-white/70 px-4 py-2 text-left transition hover:border-white hover:bg-white/10"
                  >
                    <FaGooglePlay className="h-8 w-8 text-[#34A853]" />
                    <span>
                      <span className="block text-[10px] uppercase leading-none text-white/80">Get it on</span>
                      <span className="block text-xl font-semibold leading-tight">Google Play</span>
                    </span>
                  </a>
                  <a
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-w-[180px] items-center gap-3 rounded-md border border-white/70 px-4 py-2 text-left transition hover:border-white hover:bg-white/10"
                  >
                    <FaApple className="h-8 w-8" />
                    <span>
                      <span className="block text-[10px] leading-none text-white/80">Download on the</span>
                      <span className="block text-xl font-semibold leading-tight">App Store</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="relative mt-16 flex items-center justify-center">
              <div className="flex flex-wrap justify-center gap-2">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <Link
                      key={method.label}
                      to="/payment-options"
                      className="inline-flex h-9 min-w-[58px] items-center justify-center rounded bg-white px-2 text-xs font-bold text-slate-900 transition hover:-translate-y-0.5 hover:bg-neutral-200"
                      aria-label={method.label}
                    >
                      {Icon ? <Icon className="h-7 w-9" /> : method.label}
                    </Link>
                  );
                })}
              </div>
              <a href="#" className="absolute right-0 hidden text-4xl leading-none text-white/90 transition hover:text-white lg:block" aria-label="Back to top">
                ^
              </a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};
