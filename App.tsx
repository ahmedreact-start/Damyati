
import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, 
  Star, 
  Clock, 
  MapPin, 
  Phone, 
  Check, 
  ArrowRight, 
  ChefHat, 
  Users, 
  Flame,
  Instagram,
  Menu as MenuIcon,
  X,
  Plus,
  ArrowUpRight,
  Sparkles,
  Zap,
  TrendingUp,
  Award,
  ShieldCheck,
  Search,
  Utensils,
  MessageSquare
} from 'lucide-react';
import { MenuAssistant } from './components/MenuAssistant';
import { MENU_ITEMS, TESTIMONIALS } from './constants';
import { MenuItem } from './types';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [showUpsell, setShowUpsell] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const reveals = document.querySelectorAll('.reveal-on-scroll');
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['All', 'Grills', 'Starters', 'Sandwiches', 'Platters'];
  const filteredMenu = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleAddToCart = (item: MenuItem) => {
    setCart([...cart, item]);
    if (item.category === 'Grills' && !cart.some(i => i.category === 'Starters')) {
      setShowUpsell(true);
    }
  };

  return (
    <div className="bg-[#050505] text-white selection:bg-gold-500/30 selection:text-gold-200">
      {/* 1. Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-xl md:text-2xl font-bold gold-gradient flex items-center gap-2">
            <Utensils className="text-gold-500 w-6 h-6 md:w-8 md:h-8" />
            <span className="tracking-tighter">AL DAMYATI & ISKANDARON</span>
          </div>
          
          <div className="hidden lg:flex gap-10 items-center text-[10px] font-bold tracking-[0.2em]">
            <a href="#menu" className="hover:text-gold-400 transition-colors uppercase">The Menu</a>
            <a href="#tradition" className="hover:text-gold-400 transition-colors uppercase">Heritage</a>
            <a href="#reviews" className="hover:text-gold-400 transition-colors uppercase">Critics</a>
            <a href="#faq" className="hover:text-gold-400 transition-colors uppercase">Help</a>
            <button className="gold-button px-8 py-3 rounded-full text-white font-black hover:scale-105 transition-transform uppercase">
              Order Online
            </button>
          </div>

          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
            <MenuIcon size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black/98 flex flex-col items-center justify-center p-8 backdrop-blur-2xl">
          <button className="absolute top-8 right-8 text-neutral-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
            <X size={36} />
          </button>
          <div className="flex flex-col gap-10 text-center text-3xl font-light tracking-widest font-playfair">
            <a href="#menu" onClick={() => setMobileMenuOpen(false)}>THE MENU</a>
            <a href="#tradition" onClick={() => setMobileMenuOpen(false)}>HERITAGE</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>CRITICS</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>HELP</a>
            <button className="gold-button px-10 py-5 rounded-full text-lg font-black mt-4">ORDER ONLINE</button>
          </div>
        </div>
      )}

      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover brightness-[0.35] scale-105 animate-slow-zoom"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 glass rounded-full mb-8 border-gold-500/20 animate-bounce-slow">
            <Sparkles size={14} className="text-gold-400" />
            <span className="text-gold-400 text-[10px] font-black tracking-[0.3em] uppercase">Voted #1 Grills in Karama</span>
          </div>
          <h1 className="text-5xl md:text-[7rem] font-bold mb-8 leading-[1.1] tracking-tighter">
            Where <span className="gold-gradient italic">Legend</span><br />
            Meats Modernity.
          </h1>
          <p className="text-base md:text-xl text-neutral-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed px-4">
            Dubai's most iconic Egyptian grill house, reimagined for the 2026 palate. 
            Experience the sizzle of Iskandaron.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#menu" className="gold-button px-12 py-5 rounded-full font-black flex items-center justify-center gap-3 group">
              VIEW THE MENU <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
            </a>
            <button className="glass px-12 py-5 rounded-full font-bold hover:bg-white/10 transition-all">
              BOOK A TABLE
            </button>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <ArrowRight className="rotate-90" />
        </div>
      </section>

      {/* 2. Problem Section */}
      <section className="py-32 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="reveal-on-scroll">
              <h2 className="text-4xl md:text-6xl font-bold mb-10 leading-tight">
                Authenticity shouldn't be a <span className="text-neutral-700">gamble</span>.
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-red-500 shrink-0">
                    <X size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">Flavorless Mass-Production</h4>
                    <p className="text-neutral-500 text-sm leading-relaxed">Too many spots trade soul for speed, resulting in dry meats and bland dips.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-red-500 shrink-0">
                    <Search size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">Invisible Heritage</h4>
                    <p className="text-neutral-500 text-sm leading-relaxed">Hidden gems deserve modern platforms. Finding real food shouldn't be this hard.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal-on-scroll delay-200">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-gold-600/20 to-neutral-900 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative glass p-4 rounded-[2.5rem]">
                  <img src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=1200" className="rounded-[2rem] w-full" alt="Problem Vis" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 4. Key Features / Menu Grid */}
      <section id="menu" className="py-32 bg-black">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 reveal-on-scroll">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-4">Chef's <span className="gold-gradient italic">Manifesto</span></h2>
              <p className="text-neutral-500 max-w-md">Our signature collections, curated for the modern foodie.</p>
            </div>
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-4 max-w-full">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-all whitespace-nowrap ${
                    activeCategory === cat ? 'gold-button text-white' : 'glass text-neutral-500 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 reveal-on-scroll">
            {filteredMenu.map(item => (
              <div key={item.id} className="group relative glass rounded-[2rem] overflow-hidden p-3 border border-white/5 hover:border-gold-500/20 transition-all duration-500">
                <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  {item.popular && (
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black text-gold-400 border border-gold-500/20 uppercase tracking-widest">
                      Legendary
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="text-gold-400 font-bold">AED {item.price}</span>
                  </div>
                  <p className="text-neutral-500 text-xs font-light mb-6 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <button 
                    onClick={() => handleAddToCart(item)}
                    className="w-full py-3 glass rounded-xl text-[10px] font-black tracking-widest uppercase hover:bg-gold-500 hover:text-white transition-all flex items-center justify-center gap-2 group-btn"
                  >
                    Add to Feast <Plus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* 3. Solution Section */}
      <section id="tradition" className="py-32 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80" 
            alt="Traditional grilling" 
            className="w-full h-full object-cover opacity-80"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="container mx-auto px-6 text-center reveal-on-scroll relative z-10">
          <h2 className="text-4xl md:text-7xl font-bold mb-8">The <span className="gold-gradient italic underline decoration-gold-500/30 underline-offset-8">Iskandaron</span> Experience</h2>
          <p className="text-neutral-400 max-w-3xl mx-auto mb-16 text-lg font-light leading-relaxed">
            We've bridged the gap between 1980s heritage and 2026 technology. Every dish is a story, 
            every interaction is personalized by AI, and every bite is guaranteed perfection.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-10 glass rounded-[2.5rem] hover:bg-white/5 transition-all group">
              <Zap size={32} className="text-gold-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4">AI Smart Menu</h3>
              <p className="text-neutral-500 text-sm">Personalized recommendations based on your cravings.</p>
            </div>
            <div className="p-10 glass rounded-[2.5rem] hover:bg-white/5 transition-all group">
              <Flame size={32} className="text-gold-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4">Charcoal Mastered</h3>
              <p className="text-neutral-500 text-sm">40 years of perfecting the traditional grill flame.</p>
            </div>
            <div className="p-10 glass rounded-[2.5rem] hover:bg-white/5 transition-all group">
              <TrendingUp size={32} className="text-gold-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4">Dynamic Value</h3>
              <p className="text-neutral-500 text-sm">Massive portions that respect your time and wallet.</p>
            </div>
            <div className="p-10 glass rounded-[2.5rem] hover:bg-white/5 transition-all group">
              <ShieldCheck size={32} className="text-gold-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4">Quality Vault</h3>
              <p className="text-neutral-500 text-sm">Strict sourcing from premium local halal farms.</p>
            </div>
          </div>
        </div>
      </section>


      {/* 5. AI Assistant Highlight (Visual Section) */}
      <section className="py-32 bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="glass rounded-[3rem] p-12 md:p-24 flex flex-col lg:flex-row gap-16 items-center overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
            <div className="flex-1 reveal-on-scroll">
              <div className="flex items-center gap-3 text-gold-500 mb-6">
                <Sparkles size={20} />
                <span className="text-[10px] font-black tracking-[0.3em] uppercase">Hyper-Personalized Dining</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Meet <span className="gold-gradient italic">Chef Iskandaron</span></h2>
              <p className="text-neutral-400 text-lg mb-10 font-light leading-relaxed">
                Not sure what to order? Our proprietary AI assistant knows our kitchen better than anyone. 
                Ask for pairings, portion advice, or the secret story behind our 40-year-old spice blend.
              </p>
              {/* Fix: Changed invalid property 'bottom' to 'top' and replaced 'MessageIcon' with 'MessageSquare' */}
              <button onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })} className="glass px-10 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-white/5 transition-all">
                CHAT WITH THE CHEF <MessageSquare size={18} />
              </button>
            </div>
            <div className="flex-1 w-full reveal-on-scroll delay-200">
              <div className="glass border-gold-500/20 rounded-[2rem] p-6 shadow-2xl space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-500"><ChefHat size={14} /></div>
                  <div className="glass p-4 rounded-2xl rounded-tl-none text-xs text-neutral-300">"Marhaba! Looking for the best lamb chops in Karama?"</div>
                </div>
                <div className="flex gap-4 justify-end">
                  <div className="bg-gold-600 p-4 rounded-2xl rounded-tr-none text-xs text-white">"Yes! What do you recommend for a group of 4?"</div>
                  <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400"><Users size={14} /></div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-500"><ChefHat size={14} /></div>
                  <div className="glass p-4 rounded-2xl rounded-tl-none text-xs text-neutral-300">"The Royal Mixed Grill is a masterpiece. Pairs perfectly with our truffle hummus."</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Social Proof */}
      <section id="reviews" className="py-32 bg-black">
        <div className="container mx-auto px-6 reveal-on-scroll">
          <div className="text-center mb-20">
            <p className="text-gold-500 text-[10px] font-black tracking-[0.4em] uppercase mb-4">The Critics Agree</p>
            <h2 className="text-4xl md:text-6xl font-bold">Unfiltered <span className="gold-gradient italic">Praise</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(review => (
              <div key={review.id} className="p-10 glass rounded-[2.5rem] relative hover:bg-white/5 transition-all">
                <div className="flex gap-1 text-gold-500 mb-8">
                  {Array.from({length: review.rating}).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-neutral-300 text-lg italic mb-10 font-light leading-relaxed">"{review.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.image} className="w-14 h-14 rounded-full object-cover grayscale" alt={review.name} />
                  <div>
                    <h4 className="font-bold text-white uppercase text-xs tracking-widest">{review.name}</h4>
                    <p className="text-[10px] text-neutral-600 font-bold uppercase">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" 
            alt="Culinary experience" 
            className="w-full h-full object-cover opacity-80"
          />
          {/* Lighter overlay gradient */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="container mx-auto px-6 reveal-on-scroll relative z-10">
          <div className="text-center mb-20">
             <h2 className="text-4xl md:text-6xl font-bold">Simple. <span className="gold-gradient italic">Feastful.</span></h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Explore", desc: "Browse our 2026 digital menu.", icon: <Search /> },
              { step: "02", title: "Consult", desc: "Chat with Chef Iskandaron AI.", icon: <ChefHat /> },
              { step: "03", title: "Order", desc: "Secure checkout or reservation.", icon: <Zap /> },
              { step: "04", title: "Feast", desc: "Enjoy legendary Dubai flavors.", icon: <Utensils /> }
            ].map((s, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 glass rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-gold-500/20 transition-all border border-gold-500/10 text-gold-500">
                  {s.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{s.title}</h4>
                <p className="text-neutral-500 text-sm font-light">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Benefits Over Competitors */}
      <section className="py-32 bg-black/50">
        <div className="container mx-auto px-6 reveal-on-scroll">
          <div className="max-w-4xl mx-auto glass rounded-[3rem] overflow-hidden border-gold-500/10">
            <div className="grid grid-cols-3 bg-white/5 border-b border-white/5 p-8 text-center text-[10px] font-black tracking-[0.2em] uppercase">
              <div className="text-left">Benefit</div>
              <div className="text-gold-500">Iskandaron</div>
              <div className="text-neutral-600">Others</div>
            </div>
            {[
              { b: "Spice Authenticity", i: "Secret Heirloom", o: "Generic Mix" },
              { b: "Grill Method", i: "Natural Charcoal", o: "Gas/Electric" },
              { b: "Tech Experience", i: "Personalized AI", o: "Paper Menus" },
              { b: "Value-to-Portion", i: "Exceptional", o: "Inconsistent" }
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-3 p-8 text-center border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                <div className="text-left font-bold text-sm">{row.b}</div>
                <div className="text-gold-400 font-bold flex items-center justify-center gap-2">
                  <Check size={14} /> {row.i}
                </div>
                <div className="text-neutral-600 text-sm">{row.o}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80" 
            alt="Restaurant ambiance" 
            className="w-full h-full object-cover opacity-80"
          />
          {/* Overlay gradient for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center reveal-on-scroll relative z-10">
          <h2 className="text-5xl md:text-8xl font-bold mb-10 leading-tight">Your <span className="gold-gradient italic">Throne</span> Awaits.</h2>
          <p className="text-neutral-400 max-w-xl mx-auto mb-16 text-lg font-light leading-relaxed">
            Join the thousand-strong community of Dubai foodies who call Al Damyati & Iskandaron home.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="gold-button px-16 py-6 rounded-full text-xl font-black shadow-[0_20px_50px_rgba(212,175,55,0.3)]">
              ORDER DELIVERY NOW
            </button>
            <button className="glass px-16 py-6 rounded-full text-xl font-bold hover:bg-white/10 transition-all">
              BOOK A TABLE
            </button>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gold-500/10 rounded-full blur-[150px] z-[1]"></div>
      </section>

      {/* 10. Trust Builders Section */}
      <section className="py-20 border-y border-white/5 bg-[#030303]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-4xl font-bold gold-gradient mb-2">1980</p>
              <p className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Heritage Established</p>
            </div>
            <div>
              <p className="text-4xl font-bold gold-gradient mb-2">1M+</p>
              <p className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Lamb Chops Grilled</p>
            </div>
            <div>
              <p className="text-4xl font-bold gold-gradient mb-2">4.8⭐</p>
              <p className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Average Sentiment</p>
            </div>
            <div>
              <div className="flex justify-center mb-2"><Award className="text-gold-500" size={32} /></div>
              <p className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Dubai Gem Award</p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ Section */}
      <section id="faq" className="py-32 bg-dark">
        <div className="container mx-auto px-6 max-w-3xl reveal-on-scroll">
          <h2 className="text-4xl font-bold text-center mb-20">Queries & <span className="gold-gradient italic">Answers</span></h2>
          <div className="space-y-6">
            {[
              { q: 'Where are your ingredients sourced?', a: 'We source our lamb exclusively from premium local farms and import our dry spices directly from heritage spice markets in Cairo and Beirut.' },
              { q: 'Is the AI recommendation accurate?', a: 'Chef Iskandaron is trained on our 40-year menu data and thousands of customer reviews to provide incredibly accurate pairings tailored to your taste profile.' },
              { q: 'Do you offer catering for events?', a: 'Yes! We bring the full Iskandaron grill setup to your location. Contact us for our Royal Event packages.' },
              { q: 'Is valet parking available?', a: 'We offer complimentary valet for our dine-in guests at our Karama location.' }
            ].map((faq, i) => (
              <div key={i} className="glass rounded-[2rem] overflow-hidden group border border-white/5 hover:border-gold-500/30 transition-all">
                <details className="group">
                  <summary className="flex items-center justify-between p-8 cursor-pointer list-none">
                    <span className="font-bold text-lg">{faq.q}</span>
                    <Plus className="group-open:rotate-45 transition-transform text-gold-500" />
                  </summary>
                  <div className="px-8 pb-8 text-neutral-500 font-light leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-[#020202] pt-32 pb-16 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="text-3xl font-bold gold-gradient flex items-center gap-3 mb-8">
                <Utensils /> AL DAMYATI & ISKANDARON
              </div>
              <p className="text-neutral-600 max-w-sm font-light leading-relaxed mb-8">
                The legend of Karama, reborn for a new era of culinary excellence. Authentic Egyptian and Middle Eastern grills, since 1980.
              </p>
              <div className="flex gap-6">
                <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center text-neutral-500 hover:text-gold-500 hover:border-gold-500/50 transition-all"><Instagram size={20} /></a>
                <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center text-neutral-500 hover:text-gold-500 hover:border-gold-500/50 transition-all"><Phone size={20} /></a>
                <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center text-neutral-500 hover:text-gold-500 hover:border-gold-500/50 transition-all"><MapPin size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-[0.3em] mb-8 text-neutral-400">Navigation</h4>
              <ul className="space-y-4 text-neutral-600 text-sm font-bold uppercase tracking-widest">
                <li><a href="#menu" className="hover:text-gold-500 transition-colors">The Menu</a></li>
                <li><a href="#tradition" className="hover:text-gold-500 transition-colors">Heritage</a></li>
                <li><a href="#reviews" className="hover:text-gold-500 transition-colors">Reviews</a></li>
                <li><a href="#faq" className="hover:text-gold-500 transition-colors">F.A.Q</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-[0.3em] mb-8 text-neutral-400">Visit Us</h4>
              <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                12B Street, Karama Shopping Complex, Dubai, UAE
              </p>
              <p className="text-gold-500 text-sm font-bold">+971 4 335 5252</p>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:row justify-between items-center gap-8">
            <p className="text-[10px] text-neutral-700 font-black tracking-[0.4em] uppercase">
              © {new Date().getFullYear()} AL DAMYATI & ISKANDARON RESTAURANT. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-10 text-[10px] font-black text-neutral-700 tracking-[0.2em] uppercase">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Health & Safety</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Upsell Logic Visualization (Modal Overlay) */}
      {showUpsell && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
          <div className="glass max-w-lg w-full rounded-[3rem] p-12 text-center relative border border-gold-500/20 shadow-[0_0_100px_rgba(212,175,55,0.15)] animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500 mx-auto mb-8">
              <ChefHat size={40} />
            </div>
            <h3 className="text-3xl font-bold mb-4">Chef's Suggestion</h3>
            <p className="text-neutral-400 mb-10 leading-relaxed font-light">
              You've chosen a heavy grill. Our <span className="text-gold-400 font-bold italic">Truffle-Infused Hummus</span> is the perfect light pairing to balance the charcoal flavors.
            </p>
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => {
                  setCart([...cart, MENU_ITEMS.find(i => i.id === '2')!]);
                  setShowUpsell(false);
                }}
                className="gold-button py-5 rounded-2xl font-black text-white"
              >
                ADD HUMMUS (+AED 28)
              </button>
              <button 
                onClick={() => setShowUpsell(false)}
                className="py-3 text-neutral-600 hover:text-white transition-all text-xs font-bold uppercase tracking-widest"
              >
                No thanks, just the grill
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Elements */}
      <MenuAssistant />
      
      {/* Sticky Cart Button */}
      {cart.length > 0 && (
        <div className="fixed bottom-8 left-8 z-40 group">
          <div className="glass px-8 py-5 rounded-[2rem] flex items-center gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-gold-500/20 hover:border-gold-500/50 transition-all animate-in slide-in-from-left-20 duration-500">
            <div className="relative">
               <div className="w-12 h-12 bg-gold-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                 {cart.length}
               </div>
               <div className="absolute -top-2 -right-2 w-5 h-5 bg-white text-black text-[10px] font-black rounded-full flex items-center justify-center animate-pulse">
                  !
               </div>
            </div>
            <div>
              <p className="text-[10px] text-neutral-500 font-black uppercase tracking-widest mb-1">Your Feast</p>
              <p className="text-xl font-bold text-white">AED {cart.reduce((s, i) => s + i.price, 0)}</p>
            </div>
            <button className="gold-button px-8 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase text-white flex items-center gap-2">
              Checkout <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
