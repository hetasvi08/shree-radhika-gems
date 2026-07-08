import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { FiBell, FiChevronDown, FiChevronRight, FiClock, FiHeart, FiLogOut, FiMenu, FiPackage, FiSearch, FiShoppingBag, FiUser, FiX } from 'react-icons/fi';
import type { RootState } from '../../store';
import { logout } from '../../features/auth/authSlice';
import { Button } from '../ui/Button';
import img1 from '../logo.png';
import { countryCurrencies, useCurrency } from '../../lib/currency';

const mainNav = [
  { label: 'Combo Deal', to: '/products?search=combo', menuKey: 'combo' },
  { label: 'Plain Watch', to: '/products?search=plain%20watch', menuKey: 'plainWatch' },
  { label: 'Diamond Watch', to: '/products?search=diamond%20watch', menuKey: 'diamondWatch' },
  { label: 'Custom Hip Hop Diamond jewelry', to: '/products?search=custom%20hip%20hop%20diamond%20jewelry', menuKey: 'hipHop' },
  { label: 'Sunglass', to: '/products?search=sunglass' },
  { label: 'Global tranding', to: '/products?search=global%20trading' },
  { label: 'Contact Us', to: '/contact' }
];

const navMenus = {
  combo: [
    [
      { label: 'Plain Watch + Ring', price: 24900, to: '/products?search=plain%20watch%20ring' },
      { label: 'Diamond + Half Iced', price: 66500, to: '/products?search=diamond%20half%20iced' },
      { label: 'Half Iced + Diamond Glasses', price: 66500, to: '/products?search=half%20iced%20diamond%20glasses' },
      { label: 'Diamond Watch + Bezel', price: 74900, to: '/products?search=diamond%20watch%20bezel' },
      { label: 'Baguette + Plain Watch', price: 166500, to: '/products?search=baguette%20plain%20watch' },
      { label: 'His & Her Plain Jane Set', price: 45900, to: '/products?search=his%20her%20plain%20jane' },
      { label: 'All Combo', to: '/products?search=combo' }
    ],
    [
      { label: 'Watch + Diamond Bezel', price: 41500, to: '/products?search=watch%20diamond%20bezel' },
      { label: 'Watch + Diamond Glasses', price: 49900, to: '/products?search=watch%20diamond%20glasses' },
      { label: 'Half Iced + Plain', price: 58200, to: '/products?search=half%20iced%20plain' },
      { label: 'Full Iced + Bezel', price: 83200, to: '/products?search=full%20iced%20bezel' },
      { label: 'Ivevar Watch + Plain', price: 166500, to: '/products?search=custom%20watch%20plain' },
      { label: 'Bezel Watch + Tennis', price: 83200, to: '/products?search=bezel%20watch%20tennis' }
    ]
  ],
  plainWatch: [
    [
      { label: 'Male Watch', heading: true },
      { label: 'Japan Watch', to: '/products?search=male%20japan%20watch' },
      { label: 'Swiss Watch', to: '/products?search=male%20swiss%20watch' },
      { label: 'View All Plain Watches ->', to: '/products?search=plain%20watch', strong: true }
    ],
    [
      { label: 'Female Watch', heading: true },
      { label: 'Japan Watch', to: '/products?search=female%20japan%20watch' },
      { label: 'Swiss Watch', to: '/products?search=female%20swiss%20watch' }
    ]
  ],
  diamondWatch: [
    [
      { label: 'Diamonds On bezels', to: '/products?search=diamonds%20on%20bezels' },
      { label: 'Half Iced out', to: '/products?search=half%20iced%20out' },
      { label: 'Iced out watch clean face', to: '/products?search=iced%20out%20watch%20clean%20face' },
      { label: 'Ivevar Custom Watch', to: '/products?search=custom%20watch' },
      { label: 'Top Selling Watch', to: '/products?search=top%20selling%20watch' }
    ],
    [
      { label: 'Half iced out watch clean face', to: '/products?search=half%20iced%20out%20watch%20clean%20face' },
      { label: 'Baguette Diamond Watch', to: '/products?search=baguette%20diamond%20watch' },
      { label: 'Full iced out watch', to: '/products?search=full%20iced%20out%20watch' },
      { label: 'G-shock Diamond watch', to: '/products?search=g-shock%20diamond%20watch' },
      { label: 'All Diamonds Watches', to: '/products?search=diamond%20watch' }
    ]
  ],
  hipHop: [
    [
      { label: 'Lab Grown Diamonds', heading: true },
      { label: 'Lab Grown Tennis chain', to: '/products?search=lab%20grown%20tennis%20chain' },
      { label: 'Lab Diamond Cuban Chains', to: '/products?search=lab%20diamond%20cuban%20chains' },
      { label: 'Lab Diamond Custom Pendent', to: '/products?search=lab%20diamond%20custom%20pendent' },
      { label: 'Lab Diamond Hiphop Ring', to: '/products?search=lab%20diamond%20hiphop%20ring' },
      { label: 'Lab Diamond Bracelets', to: '/products?search=lab%20diamond%20bracelets' },
      { label: 'Lab Diamond Custom Teeth Grillz', to: '/products?search=lab%20diamond%20custom%20teeth%20grillz' },
      { label: 'All Hip Hop Lab Grown Diamonds Jewelry', to: '/products?search=lab%20grown%20hip%20hop%20jewelry' }
    ],
    [
      { label: 'Moissanite Diamonds', heading: true },
      { label: 'Moissanite Tennis chain', to: '/products?search=moissanite%20tennis%20chain' },
      { label: 'Moissanite Cuban Chains', to: '/products?search=moissanite%20cuban%20chains' },
      { label: 'Moissanite Custom Pendent', to: '/products?search=moissanite%20custom%20pendent' },
      { label: 'Moissanite Hiphop Ring', to: '/products?search=moissanite%20hiphop%20ring' },
      { label: 'Moissanite Bracelets', to: '/products?search=moissanite%20bracelets' },
      { label: 'Moissanite Custom Teeth Grillz', to: '/products?search=moissanite%20custom%20teeth%20grillz' },
      { label: 'All Hip Hop Moissanite Jewelry', to: '/products?search=moissanite%20hip%20hop%20jewelry' }
    ]
  ]
} as const;

const suggestedSearches = ['Ruby', 'Emerald', 'Blue Sapphire', 'Yellow Sapphire', 'Pearl', 'Coral', 'Hessonite', "Cat's Eye", 'Certificate Check', 'Wholesale gemstones'];
const recentSearches = ['Ruby stones', 'Certified emerald', 'Blue sapphire price'];
const popularSearches = ['Yellow sapphire', 'Hessonite', "Cat's eye"];
const cartPreviewLimit = 3;

const dropdownMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
  transition: { duration: 0.2 }
};

export const PublicNavbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const wishlistCount = useSelector((state: RootState) => state.wishlist.items.length);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { selectedCountry, setCountryCode, formatPrice } = useCurrency();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [megaOpen, setMegaOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement | null>(null);
  const megaRef = useRef<HTMLDivElement | null>(null);
  const userRef = useRef<HTMLDivElement | null>(null);
  const cartRef = useRef<HTMLDivElement | null>(null);

  const cartCount = useMemo(() => cartItems.reduce((total, item) => total + item.quantity, 0), [cartItems]);
  const cartSubtotal = useMemo(() => cartItems.reduce((total, item) => total + item.price * item.quantity, 0), [cartItems]);
  const filteredSuggestions = useMemo(() => {
    const value = searchValue.trim().toLowerCase();
    return suggestedSearches.filter((item) => !value || item.toLowerCase().includes(value)).slice(0, 6);
  }, [searchValue]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
      if (megaRef.current && !megaRef.current.contains(target)) setMegaOpen(false);
      if (userRef.current && !userRef.current.contains(target)) setUserOpen(false);
      if (cartRef.current && !cartRef.current.contains(target)) setCartOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
        setMegaOpen(false);
        setUserOpen(false);
        setCartOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setUserOpen(false);
    setMobileOpen(false);
  };

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const query = searchValue.trim();
    navigate(query ? `/products?search=${encodeURIComponent(query)}` : '/products');
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const selectSearchSuggestion = (value: string) => {
    setSearchValue(value);
    navigate(`/products?search=${encodeURIComponent(value)}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) => `group relative inline-flex items-center py-2 text-sm font-medium transition duration-300 ${isActive ? 'text-gold-700' : 'text-[#374151] hover:text-gold-700'}`;

  const renderMegaMenu = (mobile = false) => (
    <div className={mobile ? 'space-y-5' : 'grid grid-cols-[1fr_1fr_1fr_0.95fr] gap-6 p-6'}>
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-500">Natural Stones</div>
        <div className="mt-4 space-y-2">
          {naturalStones.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMobile} className="group flex items-center justify-between rounded-2xl px-3 py-2 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700">
              <span>{item.label}</span>
              <FiChevronRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-500">Other Stones</div>
        <div className="mt-4 space-y-2">
          {otherStones.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMobile} className="group flex items-center justify-between rounded-2xl px-3 py-2 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700">
              <span>{item.label}</span>
              <FiChevronRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-500">Quick Links</div>
        <div className="mt-4 space-y-2">
          {quickLinks.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMobile} className="group flex items-center justify-between rounded-2xl px-3 py-2 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700">
              <span>{item.label}</span>
              <FiChevronRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>

      <Link to="/products" onClick={closeMobile} className="group overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-luxury">
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80" alt="Featured gemstone" className="h-44 w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">Featured Product</div>
        </div>
        <div className="p-4">
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-500">Editor’s Pick</div>
          <h3 className="mt-2 font-display text-2xl font-semibold text-ink">Certified Burmese Ruby</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Premium visual presentation for collectors and international buyers.</p>
        </div>
      </Link>
    </div>
  );

  const renderUserMenu = () => (
    <div className="space-y-1 p-2">
      {user ? (
        <>
          <Link to="/profile" onClick={() => setUserOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700"><FiUser className="h-4 w-4" /> My Profile</Link>
          <Link to="/my-orders" onClick={() => setUserOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700"><FiPackage className="h-4 w-4" /> My Orders</Link>
          <Link to="/wishlist" onClick={() => setUserOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700"><FiHeart className="h-4 w-4" /> Wishlist</Link>
          <Link to="/certificate-verification" onClick={() => setUserOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700"><FiClock className="h-4 w-4" /> Certificates</Link>
          <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm text-red-600 transition hover:bg-red-50"><FiLogOut className="h-4 w-4" /> Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" onClick={() => setUserOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700">Login</Link>
          <Link to="/register" onClick={() => setUserOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700">Register</Link>
        </>
      )}
    </div>
  );

  const renderCartPreview = () => (
    <div className="w-[22rem] p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-500">Cart Preview</div>
          <h3 className="mt-1 font-semibold text-ink">{cartCount} item{cartCount !== 1 ? 's' : ''}</h3>
        </div>
        <div className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-ink">{formatPrice(cartSubtotal)}</div>
      </div>

      <div className="mt-4 space-y-3">
        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-ivory p-4 text-sm text-slate-500">Your cart is empty.</div>
        ) : (
          cartItems.slice(0, cartPreviewLimit).map((item) => (
            <div key={item.id} className="flex gap-3 rounded-2xl border border-border bg-white p-3 shadow-sm">
              <img src={item.image} alt={item.title} className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{item.title}</p>
                <p className="text-xs text-slate-500">Qty {item.quantity}</p>
                <p className="text-sm font-medium text-ink">{formatPrice(item.price * item.quantity)}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={() => { setCartOpen(false); navigate('/cart'); }}>View Cart</Button>
        <Button className="flex-1" onClick={() => { setCartOpen(false); navigate('/checkout'); }}>Checkout</Button>
      </div>
    </div>
  );

  const mobileMenu = (
    <AnimatePresence>
      {mobileOpen && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-black/35 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="fixed inset-y-0 left-0 z-[60] w-[90vw] max-w-md overflow-y-auto border-r border-border bg-white shadow-2xl lg:hidden" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <div className="font-display text-xl font-semibold text-ink">Shree Radhika Gems</div>
                <p className="text-xs text-slate-500">Premium gemstone house</p>
              </div>
              <button type="button" onClick={() => setMobileOpen(false)} className="rounded-full p-2 text-slate-500 transition hover:bg-ivory hover:text-ink" aria-label="Close navigation menu">
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 rounded-full border border-border bg-ivory px-4 py-3">
                <FiSearch className="h-4 w-4 text-slate-400" />
                <input value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search gemstones" className="w-full bg-transparent text-sm text-ink outline-none" />
              </form>

              <div className="grid grid-cols-2 gap-3">
                <Link to="/wishlist" onClick={closeMobile} className="rounded-2xl border border-border bg-ivory px-4 py-3 text-center text-sm font-medium text-ink">Wishlist</Link>
                <Link to="/cart" onClick={closeMobile} className="rounded-2xl border border-border bg-ivory px-4 py-3 text-center text-sm font-medium text-ink">Cart</Link>
              </div>

              {user && (
                <div className="rounded-[1.5rem] border border-border bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                      <FiUser className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-ink">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-2">
                    <Link to="/profile" onClick={closeMobile} className="rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory">My Profile</Link>
                    <Link to="/my-orders" onClick={closeMobile} className="rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory">My Orders</Link>
                    <Link to="/certificate-verification" onClick={closeMobile} className="rounded-2xl px-4 py-3 text-sm text-[#374151] transition hover:bg-ivory">Certificates</Link>
                    <button type="button" onClick={handleLogout} className="rounded-2xl px-4 py-3 text-left text-sm text-red-600 transition hover:bg-red-50">Logout</button>
                  </div>
                </div>
              )}

              <nav className="space-y-2" aria-label="Mobile navigation">
                {mainNav.map((item) => (
                  <div key={item.to}>
                    {item.megaMenu ? (
                      <div className="rounded-[1.5rem] border border-border bg-ivory p-4">
                        <div className="mb-2 text-sm font-semibold text-ink">{item.label}</div>
                        {renderMegaMenu(true)}
                      </div>
                    ) : (
                      <NavLink to={item.to} onClick={closeMobile} className="flex items-center justify-between rounded-[1.25rem] border border-border px-4 py-3 text-sm font-medium text-[#374151] transition hover:bg-ivory hover:text-gold-700">
                        {item.label}
                        <FiChevronRight className="h-4 w-4" />
                      </NavLink>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <header className={`sticky top-0 z-50 border-b border-border transition-all duration-300 ${scrolled ? 'bg-white/92 shadow-[0_10px_30px_rgba(17,24,39,0.08)] backdrop-blur-xl' : 'bg-white'}`}>
      <div className="bg-ink px-4 py-1 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        Complimentary certificate check and secure insured delivery on every order
      </div>

      <div className="bg-[#F2EEE7]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button type="button" onClick={() => setMobileOpen(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-ink shadow-sm transition hover:scale-105 hover:bg-ivory lg:hidden" aria-label="Open navigation menu" aria-expanded={mobileOpen}>
            <FiMenu className="h-5 w-5" />
          </button>

          <div className="hidden text-sm leading-5 text-ink lg:block">
            <div>
              <a href="tel:+919265051773" className="italic transition hover:text-gold-700">(+91) 92650-51773</a>
              <span className="mx-2 text-slate-400">|</span>
              <Link to="/consultation" className="italic underline-offset-4 transition hover:text-gold-700 hover:underline">Virtual Appointment</Link>
            </div>
            <div className="text-[13px] text-slate-700">Worldwide Delivery | Free Shipping | 30-Day Easy Returns</div>
          </div>

          <Link to="/" className="group flex min-w-0 justify-center">
            <div className="flex items-center gap-3">
              <img src={img1} alt="Shree Radhika Gems" className="h-12 w-12 object-contain transition duration-300 group-hover:scale-105" />
              <div className="min-w-0 text-center">
                <div className="font-display text-2xl font-semibold uppercase tracking-[0.2em] text-ink sm:text-3xl">
                  Shree <span className="text-gold-500">Radhika</span>
                </div>
                <div className="hidden text-xs italic tracking-wide text-slate-700 sm:block">Certified To Shine</div>
              </div>
            </div>
          </Link>

          <div className="ml-auto flex items-center justify-end gap-2 sm:gap-3">
            <label className="hidden h-11 items-center gap-2 rounded-md bg-white px-3 text-sm font-medium text-ink shadow-sm ring-1 ring-border transition hover:ring-gold-300 lg:inline-flex" aria-label="Country and currency selector">
              <span className="flex h-6 min-w-8 items-center justify-center rounded-sm bg-ivory px-1 text-xs font-bold text-gold-700 ring-1 ring-border">
                {selectedCountry.countryCode}
              </span>
              <select
                value={selectedCountry.countryCode}
                onChange={(event) => setCountryCode(event.target.value)}
                className="max-w-[7.5rem] bg-transparent text-sm font-medium text-ink outline-none"
              >
                {countryCurrencies.map((item) => (
                  <option key={item.countryCode} value={item.countryCode}>
                    {item.currency} - {item.country}
                  </option>
                ))}
              </select>
            </label>

            <Link to="/consultation" className="hidden h-12 w-12 items-center justify-center rounded-full bg-white text-gold-700 shadow-sm ring-1 ring-border transition hover:scale-105 hover:ring-gold-300 sm:inline-flex" aria-label="Virtual appointment">
              <FiClock className="h-5 w-5" />
            </Link>

            <div className="relative hidden md:block" ref={searchRef}>
              <button type="button" onClick={() => setSearchOpen((value) => !value)} className="group flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-sm ring-1 ring-border transition duration-300 hover:scale-105 hover:ring-gold-300" aria-haspopup="dialog" aria-expanded={searchOpen} aria-label="Open search">
                <FiSearch className="h-5 w-5 transition group-hover:text-gold-700" />
              </button>

              <AnimatePresence>
                {searchOpen && (
                  <motion.div {...dropdownMotion} className="absolute right-0 top-full z-50 mt-3 w-[26rem] overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-luxury">
                    <form onSubmit={handleSearchSubmit} className="border-b border-border p-4">
                      <label className="flex items-center gap-3 rounded-full border border-border bg-ivory px-4 py-3">
                        <FiSearch className="h-4 w-4 text-slate-400" />
                        <input autoFocus value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search gemstones, origins, or certificates" className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-400" />
                      </label>
                    </form>
                    <div className="max-h-72 overflow-y-auto p-4">
                      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-500">Recent Searches</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {recentSearches.map((item) => (
                          <button key={item} type="button" onClick={() => selectSearchSuggestion(item)} className="rounded-full border border-border bg-ivory px-3 py-2 text-xs font-medium text-ink transition hover:border-gold-300 hover:text-gold-700">
                            {item}
                          </button>
                        ))}
                      </div>

                      <div className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-gold-500">Popular Searches</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {popularSearches.map((item) => (
                          <button key={item} type="button" onClick={() => selectSearchSuggestion(item)} className="rounded-full border border-border bg-white px-3 py-2 text-xs font-medium text-ink transition hover:border-gold-300 hover:bg-ivory hover:text-gold-700">
                            {item}
                          </button>
                        ))}
                      </div>

                      {filteredSuggestions.length > 0 && (
                        <div className="mt-5 space-y-2">
                          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-500">Suggestions</div>
                          {filteredSuggestions.map((item) => (
                            <button key={item} type="button" onClick={() => selectSearchSuggestion(item)} className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm text-[#374151] transition hover:bg-ivory hover:text-gold-700">
                              <span>{item}</span>
                              <FiChevronRight className="h-4 w-4" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative" ref={cartRef}>
              <button type="button" onClick={() => setCartOpen((value) => !value)} className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-sm ring-1 ring-border transition duration-300 hover:scale-105 hover:text-gold-700 hover:ring-gold-300" aria-haspopup="dialog" aria-expanded={cartOpen} aria-label="Open cart preview">
                <FiShoppingBag className="h-5 w-5 transition group-hover:scale-110" />
                {cartCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-ink px-1.5 py-0.5 text-xs font-semibold text-white">{cartCount}</span>}
              </button>

              <AnimatePresence>
                {cartOpen && (
                  <motion.div {...dropdownMotion} className="absolute right-0 top-full z-50 mt-3 rounded-[1.75rem] border border-border bg-white shadow-luxury">
                    {renderCartPreview()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative hidden sm:block">
              <Link to="/wishlist" className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-sm ring-1 ring-border transition duration-300 hover:scale-105 hover:text-gold-700 hover:ring-gold-300" aria-label="Wishlist">
                <FiHeart className="h-5 w-5" />
                {wishlistCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-gold-500 px-1.5 py-0.5 text-xs font-semibold text-white">{wishlistCount}</span>}
              </Link>
            </div>

            <div className="relative" ref={userRef}>
              <button type="button" onClick={() => setUserOpen((value) => !value)} className="group inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-sm ring-1 ring-border transition duration-300 hover:scale-105 hover:text-gold-700 hover:ring-gold-300" aria-haspopup="menu" aria-expanded={userOpen} aria-label="Open user menu">
                <FiUser className="h-5 w-5" />
              </button>

              <AnimatePresence>
                {userOpen && (
                  <motion.div {...dropdownMotion} className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-luxury">
                    {renderUserMenu()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <nav className="hidden bg-white lg:block" aria-label="Primary navigation">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-8">
          {mainNav.map((item) => {
            if (item.megaMenu) {
              return (
                <div key={item.label} className="relative" ref={megaRef} onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                  <button type="button" onClick={() => setMegaOpen((value) => !value)} className="group inline-flex h-11 items-center gap-2 whitespace-nowrap text-lg font-medium text-ink transition hover:text-gold-700" aria-haspopup="menu" aria-expanded={megaOpen}>
                    {item.label}
                    <FiChevronDown className={`h-4 w-4 transition ${megaOpen ? 'rotate-180 text-gold-700' : 'text-slate-500'}`} />
                  </button>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div {...dropdownMotion} className="absolute left-1/2 top-full z-50 mt-0 w-[56rem] -translate-x-1/2 rounded-b-[2rem] border border-border bg-white p-4 shadow-luxury">
                        {renderMegaMenu()}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `inline-flex h-11 items-center whitespace-nowrap text-lg font-medium transition ${isActive ? 'text-gold-700' : 'text-ink hover:text-gold-700'}`}>
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {mobileMenu}
    </header>
  );
};
