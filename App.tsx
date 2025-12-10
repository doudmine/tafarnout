
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, ChevronLeft, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Wheat, Heart, Users, Coffee, ZoomIn, X as XIcon, Send as SendIcon, ArrowLeft, ArrowRight, Info, Star, ShoppingBag, Globe, ChevronDown, Check, Gamepad2 } from 'lucide-react';
import { ChatWidget } from './components/ChatWidget';
import { CartProvider, useCart } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { MENU_ITEMS } from './data';
import { Product, PageType } from './types';
import { BakeryGame } from './components/BakeryGame';

// --- Navigation ---

interface NavbarProps {
  onNavigate: (page: PageType) => void;
  currentPage: PageType;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  
  const [mobileLangMenuOpen, setMobileLangMenuOpen] = useState(false);
  const mobileLangMenuRef = useRef<HTMLDivElement>(null);
  
  const { toggleCart, cartCount } = useCart();
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close language menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
      if (mobileLangMenuRef.current && !mobileLangMenuRef.current.contains(event.target as Node)) {
        setMobileLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (page: PageType, sectionId?: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    if (sectionId && page === 'home') {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'ar', label: 'العربية' },
    { code: 'tm', label: 'ⵜⴰⵎⴰⵣⵉⵖⵜ' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled || mobileMenuOpen || currentPage !== 'home'
          ? 'bg-tafarnout-dark/95 backdrop-blur-md py-4 shadow-md'
          : 'bg-tafarnout-dark/80 backdrop-blur-md py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between text-white">
        <button onClick={() => handleNavClick('home')} className="flex items-center gap-3 group">
           <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-tafarnout-dark transition-colors">
              <span className="font-serif text-xl font-bold">T</span>
           </div>
           <span className="font-serif text-2xl font-semibold tracking-wide">
             {language === 'tm' ? 'ⵜⴰⴼⴰⵔⵏⵓⵜ' : 'Tafarnout'}
           </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => handleNavClick('about')} className={`text-sm uppercase tracking-widest hover:text-tafarnout-secondary transition-colors ${currentPage === 'about' ? 'text-tafarnout-secondary font-bold' : 'text-white'}`}>
            {t.navbar.about}
          </button>
          <button onClick={() => handleNavClick('menu')} className={`text-sm uppercase tracking-widest hover:text-tafarnout-secondary transition-colors ${['menu', 'product-details'].includes(currentPage) ? 'text-tafarnout-secondary font-bold' : 'text-white'}`}>
            {t.navbar.menu}
          </button>
          <button onClick={() => handleNavClick('gallery')} className={`text-sm uppercase tracking-widest hover:text-tafarnout-secondary transition-colors ${currentPage === 'gallery' ? 'text-tafarnout-secondary font-bold' : 'text-white'}`}>
            {t.navbar.gallery}
          </button>
          <button onClick={() => handleNavClick('game')} className={`text-sm uppercase tracking-widest hover:text-tafarnout-secondary transition-colors flex items-center gap-1 ${currentPage === 'game' ? 'text-tafarnout-secondary font-bold' : 'text-white'}`}>
            <Gamepad2 size={14} /> {t.navbar.game}
          </button>
          <button onClick={() => handleNavClick('contact')} className={`text-sm uppercase tracking-widest hover:text-tafarnout-secondary transition-colors ${currentPage === 'contact' ? 'text-tafarnout-secondary font-bold' : 'text-white'}`}>
            {t.navbar.contact}
          </button>
          
          <div className="h-4 w-px bg-white/30"></div>
          
          {/* Language Dropdown */}
          <div className="relative" ref={langMenuRef}>
            <button 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-2 text-sm font-bold text-white hover:text-tafarnout-secondary transition-colors"
            >
               <Globe size={18} />
               <span className="uppercase">{language === 'tm' ? 'ⵜⵎ' : language}</span>
               <ChevronDown size={14} className={`transition-transform duration-300 ${langMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {langMenuOpen && (
                <div className="absolute top-full right-0 mt-4 w-40 bg-white rounded-2xl shadow-xl py-2 border border-stone-100 overflow-hidden text-stone-800 animate-fade-in-up origin-top-right ring-1 ring-black ring-opacity-5">
                   {languages.map((lang) => (
                     <button
                       key={lang.code}
                       onClick={() => {
                         setLanguage(lang.code as any);
                         setLangMenuOpen(false);
                       }}
                       className={`w-full text-left px-4 py-3 text-sm hover:bg-stone-50 flex items-center justify-between transition-colors ${language === lang.code ? 'text-tafarnout-primary font-bold bg-stone-50' : 'text-stone-600'}`}
                     >
                        <span className={lang.code === 'tm' ? 'font-tifinagh' : 'font-sans'}>{lang.label}</span>
                        {language === lang.code && <Check size={16} className="text-tafarnout-secondary" />}
                     </button>
                   ))}
                </div>
            )}
          </div>

          <button 
            onClick={toggleCart}
            className="bg-tafarnout-secondary text-tafarnout-dark px-6 py-2 rounded-full font-medium text-sm hover:bg-white transition-all duration-300 flex items-center gap-2 relative"
          >
            <span>{t.navbar.placeOrder}</span>
            {cartCount > 0 && (
              <span className={`absolute -top-2 w-6 h-6 bg-tafarnout-accent text-white text-xs rounded-full flex items-center justify-center border-2 border-tafarnout-dark ${language === 'ar' ? '-left-2' : '-right-2'}`}>
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          {/* Mobile Language Dropdown */}
          <div className="relative" ref={mobileLangMenuRef}>
             <button 
               onClick={() => setMobileLangMenuOpen(!mobileLangMenuOpen)}
               className="flex items-center gap-1 text-white hover:text-tafarnout-secondary transition-colors"
             >
                <Globe size={22} />
                <span className="text-xs font-bold uppercase">{language === 'tm' ? 'ⵜⵎ' : language}</span>
                <ChevronDown size={12} className={`transition-transform duration-300 ${mobileLangMenuOpen ? 'rotate-180' : ''}`} />
             </button>

             {mobileLangMenuOpen && (
                 <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-40 bg-white rounded-xl shadow-xl py-2 border border-stone-100 overflow-hidden text-stone-800 animate-fade-in-up z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as any);
                          setMobileLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-stone-50 flex items-center justify-between transition-colors ${language === lang.code ? 'text-tafarnout-primary font-bold bg-stone-50' : 'text-stone-600'}`}
                      >
                         <span className={lang.code === 'tm' ? 'font-tifinagh' : 'font-sans'}>{lang.label}</span>
                         {language === lang.code && <Check size={16} className="text-tafarnout-secondary" />}
                      </button>
                    ))}
                 </div>
             )}
          </div>
          
          <button onClick={toggleCart} className="relative">
            <ShoppingBag size={24} className="text-white" />
            {cartCount > 0 && (
               <span className={`absolute -top-2 w-5 h-5 bg-tafarnout-accent text-white text-[10px] rounded-full flex items-center justify-center border-2 border-tafarnout-dark ${language === 'ar' ? '-left-2' : '-right-2'}`}>
                 {cartCount}
               </span>
             )}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-tafarnout-dark absolute top-full left-0 right-0 py-8 px-6 border-t border-white/10 shadow-xl h-screen overflow-y-auto">
          <div className="flex flex-col gap-6">
            <button onClick={() => handleNavClick('home')} className="text-lg font-serif text-white hover:text-tafarnout-secondary text-start rtl:text-right">{t.navbar.home}</button>
            <button onClick={() => handleNavClick('about')} className="text-lg font-serif text-white hover:text-tafarnout-secondary text-start rtl:text-right">{t.navbar.about}</button>
            <button onClick={() => handleNavClick('menu')} className="text-lg font-serif text-white hover:text-tafarnout-secondary text-start rtl:text-right">{t.navbar.menu}</button>
            <button onClick={() => handleNavClick('gallery')} className="text-lg font-serif text-white hover:text-tafarnout-secondary text-start rtl:text-right">{t.navbar.gallery}</button>
            <button onClick={() => handleNavClick('game')} className="text-lg font-serif text-white hover:text-tafarnout-secondary text-start rtl:text-right flex items-center gap-2"><Gamepad2 size={18} /> {t.navbar.game}</button>
            <button onClick={() => handleNavClick('contact')} className="text-lg font-serif text-white hover:text-tafarnout-secondary text-start rtl:text-right">{t.navbar.contact}</button>
            <button onClick={toggleCart} className="bg-tafarnout-secondary text-tafarnout-dark w-full py-3 rounded-full font-medium mt-4 flex justify-center items-center gap-2">
              <ShoppingBag size={18} />
              <span>{t.navbar.viewBasket} ({cartCount})</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Components for Home Page ---

const Hero = ({ onNavigate }: { onNavigate: (page: PageType) => void }) => {
  const { t, language } = useLanguage();
  return (
    <header className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2672&auto=format&fit=crop"
          alt="Bakery Interior"
          className="w-full h-full object-cover brightness-[0.65]"
        />
      </div>
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-start rtl:items-start pt-20">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6 opacity-0 animate-fade-in-up rtl:text-right w-full">
          {t.hero.titleLine1} <br />
          <span className="text-tafarnout-secondary">{t.hero.titleLine2}</span>
        </h1>
        <p className={`text-white/90 text-lg md:text-xl max-w-xl font-light mb-10 opacity-0 animate-fade-in-up [animation-delay:300ms] rtl:text-right rtl:ml-auto rtl:mr-0`}>
          {t.hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up [animation-delay:600ms] rtl:mr-0">
          <button onClick={() => onNavigate('menu')} className="bg-tafarnout-secondary text-tafarnout-dark px-8 py-3 rounded-full font-medium hover:bg-white transition-all duration-300">
            {t.hero.viewMenu}
          </button>
          <button onClick={() => onNavigate('about')} className="border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-tafarnout-dark transition-all duration-300">
            {t.hero.aboutUs}
          </button>
        </div>
      </div>
    </header>
  );
};

const Featured = ({ onNavigate }: { onNavigate: (page: PageType, id?: number) => void }) => {
  const { t, language } = useLanguage();
  const products = MENU_ITEMS.slice(0, 3);

  return (
    <section id="menu-preview" className="py-24 bg-tafarnout-base">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12 rtl:flex-row-reverse">
          <div className="rtl:text-right">
            <h2 className="font-serif text-4xl md:text-5xl text-tafarnout-dark mb-4">{t.featured.title}</h2>
            <p className="text-stone-600 max-w-md">{t.featured.subtitle}</p>
          </div>
          <button onClick={() => onNavigate('menu')} className="hidden md:block px-6 py-2 rounded-full border border-stone-300 text-tafarnout-dark hover:bg-tafarnout-primary hover:text-white hover:border-tafarnout-primary transition-all">
            {t.featured.viewFullMenu}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => {
            let name = product.name;
            let desc = product.description;

            if (language === 'ar') {
                name = product.nameAr || name;
                desc = product.descriptionAr || desc;
            } else if (language === 'fr') {
                name = product.nameFr;
                desc = product.descriptionFr;
            } else if (language === 'tm') {
                name = product.nameTm || name;
                desc = product.descriptionTm || desc;
            }
            
            return (
              <div key={product.id} onClick={() => onNavigate('product-details', product.id)} className="group cursor-pointer rtl:text-right">
                <div className="h-[400px] rounded-3xl overflow-hidden mb-6 relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
                  <img
                    src={product.image}
                    alt={name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <h3 className="font-serif text-2xl text-tafarnout-dark mb-2">{name}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-8 text-center md:hidden">
           <button onClick={() => onNavigate('menu')} className="px-8 py-3 rounded-full border border-stone-300 text-tafarnout-dark hover:bg-tafarnout-primary hover:text-white transition-all">
            {t.featured.viewFullMenu}
          </button>
        </div>
      </div>
    </section>
  );
};

const SpecialOffer = ({ onNavigate }: { onNavigate: (page: PageType) => void }) => {
  const { t, language } = useLanguage();
  return (
    <section className="py-12 bg-tafarnout-base">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-[3rem] overflow-hidden shadow-xl">
          <div className="bg-[#FDF0D5] p-12 md:p-20 flex flex-col justify-center relative overflow-hidden rtl:text-right">
            <div className={`absolute -top-20 w-64 h-64 border-[40px] border-tafarnout-primary/20 rounded-full ${language === 'ar' ? '-right-20' : '-left-20'}`} />
            <h2 className="font-serif text-4xl md:text-5xl text-tafarnout-dark mb-6 relative z-10">
              {t.specialOffer.titleLine1} <br /> {t.specialOffer.titleLine2}
            </h2>
            <p className="text-stone-600 mb-10 leading-relaxed relative z-10">
              {t.specialOffer.description}
            </p>
            <button 
              onClick={() => onNavigate('contact')}
              className="w-fit bg-tafarnout-primary text-white px-8 py-3 rounded-full hover:bg-tafarnout-accent transition-colors relative z-10"
            >
              {t.specialOffer.button}
            </button>
          </div>
          <div className="relative h-[500px] lg:h-auto">
            <img
              src="https://images.unsplash.com/photo-1562777717-dc6984f65a63?q=80&w=1000&auto=format&fit=crop"
              alt="Special Red Velvet Cake"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const GalleryPreview = ({ onNavigate }: { onNavigate: (page: PageType) => void }) => {
  const { t, language } = useLanguage();
  return (
    <section id="gallery-preview" className="py-24 bg-tafarnout-base">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-8 rtl:flex-row-reverse">
           <div className="rtl:text-right">
             <h2 className="font-serif text-4xl text-tafarnout-dark mb-3">{t.galleryPreview.title}</h2>
             <p className="text-stone-500">{t.galleryPreview.subtitle}</p>
           </div>
           <button onClick={() => onNavigate('gallery')} className="hidden md:flex items-center gap-2 text-tafarnout-primary font-medium hover:text-tafarnout-dark transition-colors rtl:flex-row-reverse">
             {t.galleryPreview.viewFull} <span className="rtl:rotate-180"><ChevronRight size={16} /></span>
           </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-auto md:h-[600px]">
           <div onClick={() => onNavigate('gallery')} className="col-span-2 row-span-2 rounded-3xl overflow-hidden relative group cursor-pointer">
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all z-10" />
             <img src="https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?q=80&w=800&auto=format&fit=crop" alt="Baker kneading" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           </div>
           <div onClick={() => onNavigate('gallery')} className="col-span-1 row-span-1 rounded-3xl overflow-hidden relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all z-10" />
              <img src="https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=800&auto=format&fit=crop" alt="Pastries" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           </div>
           <div onClick={() => onNavigate('gallery')} className="col-span-1 row-span-1 rounded-3xl overflow-hidden relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all z-10" />
              <img src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop" alt="Donuts" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           </div>
           <div onClick={() => onNavigate('gallery')} className="col-span-1 row-span-1 rounded-3xl overflow-hidden relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all z-10" />
              <img src="https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=800&auto=format&fit=crop" alt="Croissant Detail" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           </div>
           <div onClick={() => onNavigate('gallery')} className="col-span-1 row-span-1 rounded-3xl overflow-hidden relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all z-10" />
              <img src="https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=800&auto=format&fit=crop" alt="Bread shelf" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           </div>
        </div>
        <div className="mt-6 text-center md:hidden">
           <button onClick={() => onNavigate('gallery')} className="px-6 py-2 rounded-full border border-tafarnout-primary text-tafarnout-primary font-medium">
             {t.galleryPreview.viewFull}
           </button>
        </div>
      </div>
    </section>
  );
};

const AboutTeaser = ({ onNavigate }: { onNavigate: (page: PageType) => void }) => {
  const { t, language } = useLanguage();
  return (
    <section id="about-preview" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <div className="rounded-3xl overflow-hidden h-[600px]">
               <img src="https://images.unsplash.com/photo-1556217477-d325251ece38?q=80&w=800&auto=format&fit=crop" alt="The Baker" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
             </div>
             <div className={`absolute -top-10 text-tafarnout-primary ${language === 'ar' ? '-left-10' : '-right-10'}`}>
                <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="50" cy="50" r="40" />
                  <path d="M50 25 Q65 25 65 50 Q65 75 50 75 Q35 75 35 50 Q35 25 50 25" />
                  <path d="M25 50 Q25 35 50 35 Q75 35 75 50 Q75 65 50 65 Q25 65 25 50" />
                </svg>
             </div>
          </div>
          <div className="rtl:text-right">
            <h2 className="font-serif text-4xl md:text-5xl text-tafarnout-dark mb-6">{t.aboutTeaser.title}</h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              {t.aboutTeaser.description}
            </p>
            <button onClick={() => onNavigate('about')} className="flex items-center gap-2 px-6 py-3 rounded-full border border-stone-300 text-tafarnout-dark hover:border-tafarnout-primary hover:text-tafarnout-primary transition-all rtl:flex-row-reverse">
              <span>{t.aboutTeaser.button}</span>
              <span className="rtl:rotate-180"><ChevronRight size={16} /></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = ({ onNavigate }: { onNavigate: (page: PageType) => void }) => {
  const { t, language } = useLanguage();
  return (
    <section className="py-24 bg-tafarnout-base">
      <div className="container mx-auto px-6">
        <div className="bg-tafarnout-cream rounded-[3rem] p-12 md:p-24 relative overflow-hidden rtl:text-right">
           <div className={`absolute bottom-0 h-full w-1/2 opacity-20 pointer-events-none ${language === 'ar' ? 'left-0 transform scale-x-[-1]' : 'right-0'}`}>
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full text-tafarnout-primary fill-current">
                <path d="M40.5,-67.3C54.6,-61.7,69.6,-55.6,78.9,-45.2C88.2,-34.8,91.8,-20.1,90.3,-6.1C88.8,7.9,82.2,21.2,72.7,31.6C63.2,42,50.8,49.5,38.9,57.8C27,66.1,15.6,75.2,3,77C-9.6,78.7,-23.5,73.1,-36.5,65.8C-49.5,58.5,-61.7,49.5,-69.8,37.8C-77.9,26.1,-81.9,11.7,-79.4,-1.5C-76.9,-14.7,-67.9,-26.7,-58,-36.9C-48.1,-47.1,-37.3,-55.5,-25.6,-62.5C-13.9,-69.5,-1.3,-75.1,11,-73.2L23.3,-71.3" transform="translate(100 100)" />
              </svg>
           </div>
           <div className="relative z-10 max-w-2xl rtl:ml-auto">
             <h2 className="font-serif text-4xl text-tafarnout-dark mb-6">{t.cta.title}</h2>
             <p className="text-stone-600 mb-8 text-lg">
               {t.cta.description}
             </p>
             <button 
               onClick={() => onNavigate('menu')}
               className="bg-tafarnout-primary text-white px-8 py-3 rounded-full hover:bg-tafarnout-dark transition-colors shadow-lg hover:shadow-xl"
             >
               {t.cta.button}
             </button>
           </div>
        </div>
      </div>
    </section>
  );
};

// --- Product Details Page Component ---

interface ProductDetailsProps {
    productId: number | null;
    onNavigate: (page: PageType, id?: number) => void;
}

const ProductDetailsPage: React.FC<ProductDetailsProps> = ({ productId, onNavigate }) => {
    const { addToCart } = useCart();
    const { t, language } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [productId]);

    const product = MENU_ITEMS.find(item => item.id === productId);
    const relatedProducts = MENU_ITEMS.filter(item => item.category === product?.category && item.id !== product?.id).slice(0, 3);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-tafarnout-base">
                <div className="text-center">
                    <p className="text-xl text-tafarnout-dark mb-4">{t.productDetails.notFound}</p>
                    <button onClick={() => onNavigate('menu')} className="text-tafarnout-primary hover:underline">{t.productDetails.backToMenu}</button>
                </div>
            </div>
        );
    }

    // Language handling helper
    const getLangField = (field: string, prod: any) => {
      if (language === 'ar') return prod[field + 'Ar'] || prod[field];
      if (language === 'fr') return prod[field + 'Fr'] || prod[field];
      if (language === 'tm') return prod[field + 'Tm'] || prod[field];
      return prod[field];
    };

    const name = getLangField('name', product);
    const longDesc = getLangField('longDescription', product);
    const category = getLangField('category', product);
    const pairing = getLangField('pairing', product);

    // Arrays
    const ingredients = language === 'ar' ? (product.ingredientsAr || product.ingredients) : language === 'fr' ? product.ingredientsFr : language === 'tm' ? (product.ingredientsTm || product.ingredients) : product.ingredients;
    const allergens = language === 'ar' ? (product.allergensAr || product.allergens) : language === 'fr' ? product.allergensFr : language === 'tm' ? (product.allergensTm || product.allergens) : product.allergens;


    return (
        <div className="min-h-screen bg-tafarnout-base">
            {/* Consistent Hero Style */}
            <div className="bg-tafarnout-dark text-white pt-32 pb-20 relative overflow-hidden">
                 <div className="absolute inset-0 opacity-20">
                    <img src={product.image} alt={name} className="w-full h-full object-cover blur-sm" />
                 </div>
                 <div className="relative z-10 container mx-auto px-6 rtl:text-right">
                    <button onClick={() => onNavigate('menu')} className="flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors rtl:flex-row-reverse">
                        <span className="rtl:rotate-180"><ArrowLeft size={18} /></span> {t.productDetails.backToMenu}
                    </button>
                    <h1 className="font-serif text-4xl md:text-6xl animate-fade-in-up">{name}</h1>
                 </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-16">
                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-stone-100 grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Column */}
                    <div className="h-[400px] lg:h-[600px] rounded-3xl overflow-hidden relative group">
                        <img src={product.image} alt={name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                    </div>

                    {/* Details Column */}
                    <div className="flex flex-col justify-center rtl:text-right">
                        <div className="flex items-center justify-between mb-6 rtl:flex-row-reverse">
                            <span className="inline-block px-4 py-1 bg-tafarnout-cream text-tafarnout-accent font-bold rounded-full text-sm uppercase tracking-wider">
                                {category}
                            </span>
                            <span className="font-serif text-3xl text-tafarnout-dark">{product.price}</span>
                        </div>

                        <h2 className="font-serif text-3xl text-tafarnout-dark mb-6">{t.productDetails.tasteAndTexture}</h2>
                        <p className="text-stone-600 text-lg leading-relaxed mb-8">
                            {longDesc}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                            <div>
                                <h3 className="flex items-center gap-2 font-bold text-tafarnout-dark mb-3 rtl:flex-row-reverse">
                                    <Wheat size={18} className="text-tafarnout-primary" /> {t.productDetails.ingredients}
                                </h3>
                                <ul className="text-sm text-stone-500 space-y-1 list-disc list-inside rtl:text-right">
                                    {ingredients?.map((ing, idx) => (
                                        <li key={idx}>{ing}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="flex items-center gap-2 font-bold text-tafarnout-dark mb-3 rtl:flex-row-reverse">
                                    <Info size={18} className="text-tafarnout-primary" /> {t.productDetails.details}
                                </h3>
                                <div className="text-sm text-stone-500 space-y-2">
                                    <p><span className="font-medium text-stone-700">{t.productDetails.allergens}:</span> {allergens?.join(', ')}</p>
                                    <p><span className="font-medium text-stone-700">{t.productDetails.calories}:</span> {product.calories}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-tafarnout-base p-6 rounded-2xl mb-10 border border-tafarnout-secondary/20">
                             <h3 className="flex items-center gap-2 font-bold text-tafarnout-dark mb-2 rtl:flex-row-reverse">
                                <Star size={18} className="text-tafarnout-secondary fill-tafarnout-secondary" /> {t.productDetails.pairingTip}
                             </h3>
                             <p className="text-stone-600 italic text-sm">"{pairing}"</p>
                        </div>

                        <button 
                          onClick={() => addToCart(product)}
                          className="w-full bg-tafarnout-primary text-white py-4 rounded-full font-medium hover:bg-tafarnout-accent transition-colors shadow-lg hover:shadow-xl text-lg flex items-center justify-center gap-2"
                        >
                           <ShoppingBag size={20} />
                           <span>{t.productDetails.orderItem}</span>
                        </button>
                    </div>
                </div>

                {/* Related Items */}
                {relatedProducts.length > 0 && (
                    <div className="mt-24">
                        <h2 className="font-serif text-3xl text-tafarnout-dark mb-8 text-center">{t.productDetails.related}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedProducts.map((item) => {
                                const relName = getLangField('name', item);
                                return (
                                <div key={item.id} onClick={() => onNavigate('product-details', item.id)} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group border border-stone-100 cursor-pointer rtl:text-right">
                                    <div className="h-64 overflow-hidden relative">
                                        <img src={item.image} alt={relName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    </div>
                                    <div className="p-6 text-center">
                                        <h3 className="font-serif text-xl text-tafarnout-dark mb-1">{relName}</h3>
                                        <p className="text-tafarnout-primary font-medium">{item.price}</p>
                                    </div>
                                </div>
                            )})}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


// --- Menu Page Component ---
const MenuPage = ({ onNavigate }: { onNavigate: (page: PageType, id?: number) => void }) => {
  const { t, language } = useLanguage();
  const [activeCategoryKey, setActiveCategoryKey] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { key: 'all', label: t.menu.categories.all },
    { key: 'Traditional Bread', label: t.menu.categories.traditionalBread },
    { key: 'Viennoiserie', label: t.menu.categories.viennoiserie },
    { key: 'Moroccan Sweets', label: t.menu.categories.moroccanSweets },
    { key: 'Patisserie', label: t.menu.categories.patisserie },
    { key: 'Drinks', label: t.menu.categories.drinks },
  ];

  const filteredItems = activeCategoryKey === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategoryKey);

  return (
    <div className="min-h-screen bg-tafarnout-base">
       {/* Hero */}
       <div className="bg-tafarnout-dark text-white pt-32 pb-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
              <img src="https://images.unsplash.com/photo-1556217477-d325251ece38?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover grayscale" alt="Menu Background" />
          </div>
          <div className="relative z-10 container mx-auto px-6">
            <h1 className="font-serif text-5xl md:text-6xl mb-4 animate-fade-in-up">{t.menu.title}</h1>
            <p className="text-white/80 max-w-xl mx-auto text-lg animate-fade-in-up [animation-delay:200ms]">
              {t.menu.subtitle}
            </p>
          </div>
       </div>

       {/* Filters */}
       <div className="bg-white/95 backdrop-blur-sm border-b border-stone-100 sticky top-[72px] z-30 w-full transition-all duration-300">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 px-6 py-4 w-max md:w-full md:justify-center">
               {categories.map(cat => (
                 <button
                   key={cat.key}
                   onClick={() => setActiveCategoryKey(cat.key)}
                   className={`text-sm md:text-base font-medium px-5 py-2.5 rounded-full transition-all whitespace-nowrap flex-none ${
                     activeCategoryKey === cat.key
                       ? 'bg-tafarnout-primary text-white shadow-md transform scale-105'
                       : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                   }`}
                 >
                   {cat.label}
                 </button>
               ))}
            </div>
          </div>
       </div>

       {/* Grid */}
       <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map(item => {
              let name = item.name;
              let desc = item.description;
              let category = item.category;

              if (language === 'ar') {
                  name = item.nameAr || name;
                  desc = item.descriptionAr || desc;
                  category = item.categoryAr || category;
              } else if (language === 'fr') {
                  name = item.nameFr;
                  desc = item.descriptionFr;
                  category = item.categoryFr;
              } else if (language === 'tm') {
                  name = item.nameTm || name;
                  desc = item.descriptionTm || desc;
                  category = item.categoryTm || category;
              }

              return (
              <div 
                key={item.id} 
                onClick={() => onNavigate('product-details', item.id)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group border border-stone-100 cursor-pointer rtl:text-right"
              >
                 <div className="h-56 overflow-hidden relative">
                   <img src={item.image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className={`absolute top-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-tafarnout-primary shadow-sm ${language === 'ar' ? 'left-4' : 'right-4'}`}>
                      {item.price}
                   </div>
                 </div>
                 <div className="p-6">
                   <div className="flex justify-between items-start mb-2 rtl:flex-row-reverse">
                      <h3 className="font-serif text-xl text-tafarnout-dark group-hover:text-tafarnout-primary transition-colors">{name}</h3>
                   </div>
                   <p className="text-stone-500 text-sm mb-4 line-clamp-2">{desc}</p>
                   <div className="flex justify-between items-center mt-4 border-t border-stone-100 pt-4 rtl:flex-row-reverse">
                      <span className="text-xs font-medium text-tafarnout-secondary uppercase tracking-wide">{category}</span>
                      <button className="bg-tafarnout-dark text-white p-2 rounded-full hover:bg-tafarnout-primary transition-colors">
                         <span className="rtl:rotate-180"><ChevronRight size={16} /></span>
                      </button>
                   </div>
                 </div>
              </div>
            )})}
          </div>

          {filteredItems.length === 0 && (
             <div className="text-center py-20">
                <Coffee size={48} className="mx-auto text-stone-300 mb-4" />
                <p className="text-stone-500">{t.menu.noItems}</p>
             </div>
          )}
       </div>
    </div>
  );
};

// --- Gallery Page Component ---

const GalleryPage = () => {
  const { t, language } = useLanguage();
  const [activeFilterKey, setActiveFilterKey] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filters = [
      { key: 'all', label: t.gallery.filters.all },
      { key: 'Interior', label: t.gallery.filters.interior },
      { key: 'Breads', label: t.gallery.filters.breads },
      { key: 'Pastries', label: t.gallery.filters.pastries },
      { key: 'Moments', label: t.gallery.filters.moments }
  ];

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?q=80&w=800&auto=format&fit=crop", category: "Moments", alt: "Baker Kneading" },
    { src: "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=800&auto=format&fit=crop", category: "Pastries", alt: "Strawberry Cake" },
    { src: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop", category: "Pastries", alt: "Donuts" },
    { src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop", category: "Interior", alt: "Bakery Interior" },
    { src: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=800&auto=format&fit=crop", category: "Pastries", alt: "Croissant Layers" },
    { src: "https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=800&auto=format&fit=crop", category: "Breads", alt: "Bread shelf" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop", category: "Interior", alt: "Shop Front" },
    { src: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=800&auto=format&fit=crop", category: "Breads", alt: "Tafarnout Bread" },
    { src: "https://images.unsplash.com/photo-1583332130317-330100341395?q=80&w=800&auto=format&fit=crop", category: "Moments", alt: "Serving Customers" },
    { src: "https://images.unsplash.com/photo-1551529834-525807d6b4f3?q=80&w=800&auto=format&fit=crop", category: "Pastries", alt: "Chocolate Tart" },
  ];

  const displayImages = activeFilterKey === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilterKey);

  return (
    <div className="min-h-screen bg-tafarnout-base">
      {/* Header */}
      <div className="bg-tafarnout-dark text-white pt-32 pb-20 text-center relative overflow-hidden">
         <div className="absolute inset-0 opacity-20">
             <img src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=2000&auto=format&fit=crop" alt="Gallery Background" className="w-full h-full object-cover grayscale" />
         </div>
         <div className="relative z-10 container mx-auto px-6">
            <h1 className="font-serif text-5xl md:text-6xl mb-4 animate-fade-in-up">{t.gallery.title}</h1>
            <p className="text-white/80 max-w-xl mx-auto text-lg animate-fade-in-up [animation-delay:200ms]">
               {t.gallery.subtitle}
            </p>
         </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-6 py-12">
         <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map(filter => (
               <button
                 key={filter.key}
                 onClick={() => setActiveFilterKey(filter.key)}
                 className={`px-6 py-2 rounded-full transition-all duration-300 text-sm tracking-widest uppercase ${
                    activeFilterKey === filter.key
                    ? 'bg-tafarnout-secondary text-tafarnout-dark font-bold' 
                    : 'border border-tafarnout-secondary/30 text-tafarnout-dark hover:bg-tafarnout-secondary/10'
                 }`}
               >
                 {filter.label}
               </button>
            ))}
         </div>

         {/* Masonry Grid */}
         <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {displayImages.map((img, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedImage(img.src)}
                className="break-inside-avoid rounded-2xl overflow-hidden relative group cursor-zoom-in shadow-md hover:shadow-xl transition-all duration-300"
              >
                 <img src={img.src} alt={img.alt} className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-80" size={32} />
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
           <button 
             className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
             onClick={() => setSelectedImage(null)}
           >
             <XIcon size={40} />
           </button>
           <div className="max-w-5xl max-h-[90vh] rounded-lg overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <img src={selectedImage} alt="Gallery Full View" className="w-full h-full object-contain max-h-[90vh]" />
           </div>
        </div>
      )}
    </div>
  );
};

// --- Contact Page Component ---
const ContactPage = () => {
  const { t, language } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you shortly.");
  };

  return (
    <div className="min-h-screen bg-tafarnout-base">
        {/* Header */}
        <div className="bg-tafarnout-dark text-white pt-32 pb-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
               <img 
                 src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2000&auto=format&fit=crop" 
                 alt="Contact Background" 
                 className="w-full h-full object-cover grayscale" 
               />
            </div>
            <div className="relative z-10 container mx-auto px-6">
                <h1 className="font-serif text-5xl md:text-6xl mb-4 animate-fade-in-up">{t.contact.title}</h1>
                <p className="text-white/80 max-w-xl mx-auto text-lg animate-fade-in-up [animation-delay:200ms]">
                    {t.contact.subtitle}
                </p>
            </div>
        </div>

        <div className="container mx-auto px-6 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Info & Map */}
                <div className="space-y-8">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-tafarnout-secondary/20 rtl:text-right">
                        <h2 className="font-serif text-2xl text-tafarnout-dark mb-6">{t.contact.infoTitle}</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4 rtl:flex-row-reverse">
                                <MapPin className="text-tafarnout-primary mt-1" size={20} />
                                <div>
                                    <p className="font-medium text-tafarnout-dark">{t.contact.addressLabel}</p>
                                    <p className="text-stone-600">123 Buttercream Blvd (Hassan II), Agadir, Morocco</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 rtl:flex-row-reverse">
                                <Phone className="text-tafarnout-primary mt-1" size={20} />
                                <div>
                                    <p className="font-medium text-tafarnout-dark">{t.contact.phoneLabel}</p>
                                    <p className="text-stone-600">+212 5 28 22 33 44</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 rtl:flex-row-reverse">
                                <Clock className="text-tafarnout-primary mt-1" size={20} />
                                <div>
                                    <p className="font-medium text-tafarnout-dark">{t.contact.hoursLabel}</p>
                                    <p className="text-stone-600">Mon-Sun | 7:00 AM - 9:00 PM</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 rtl:flex-row-reverse">
                                <Mail className="text-tafarnout-primary mt-1" size={20} />
                                <div>
                                    <p className="font-medium text-tafarnout-dark">{t.contact.emailLabel}</p>
                                    <p className="text-stone-600">hello@tafarnout-agadir.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Google Map Embed */}
                    <div className="h-64 bg-stone-200 rounded-3xl overflow-hidden relative group">
                        <iframe
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          loading="lazy"
                          allowFullScreen
                          src="https://maps.google.com/maps?q=Boulevard+Hassan+II,+Agadir&t=&z=15&ie=UTF8&iwloc=&output=embed"
                          className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute inset-0 pointer-events-none flex items-end justify-end p-4">
                            <a 
                              href="https://www.google.com/maps/search/?api=1&query=Boulevard+Hassan+II,+Agadir"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pointer-events-auto bg-white text-tafarnout-dark px-6 py-2 rounded-full shadow-lg font-medium hover:bg-tafarnout-primary hover:text-white transition-colors flex items-center gap-2"
                            >
                                <MapPin size={18} />
                                {t.contact.viewMap}
                            </a>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-tafarnout-secondary/20 rtl:text-right">
                    <h2 className="font-serif text-3xl text-tafarnout-dark mb-2">{t.contact.formTitle}</h2>
                    <p className="text-stone-500 mb-8">{t.contact.formSubtitle}</p>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-tafarnout-dark">{t.contact.firstName}</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-tafarnout-primary/50 transition-all" placeholder="Jane" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-tafarnout-dark">{t.contact.lastName}</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-tafarnout-primary/50 transition-all" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-tafarnout-dark">{t.contact.emailAddr}</label>
                            <input type="email" required className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-tafarnout-primary/50 transition-all" placeholder="jane@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-tafarnout-dark">{t.contact.subject}</label>
                            <div className="relative">
                                <select className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-tafarnout-primary/50 transition-all appearance-none">
                                    <option>{t.contact.subjects.general}</option>
                                    <option>{t.contact.subjects.cake}</option>
                                    <option>{t.contact.subjects.catering}</option>
                                    <option>{t.contact.subjects.feedback}</option>
                                </select>
                                <div className={`absolute top-1/2 -translate-y-1/2 pointer-events-none text-stone-500 ${language === 'ar' ? 'left-4' : 'right-4'}`}>
                                    <ChevronRight className="rotate-90" size={16} />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-tafarnout-dark">{t.contact.message}</label>
                            <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-tafarnout-primary/50 transition-all resize-none" placeholder="..."></textarea>
                        </div>
                        <button type="submit" className="w-full bg-tafarnout-primary text-white font-medium py-4 rounded-xl hover:bg-tafarnout-accent transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2 rtl:flex-row-reverse">
                            <span className="rtl:rotate-180"><SendIcon size={18} /></span>
                            <span>{t.contact.sendBtn}</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

// --- About Page Component ---

const AboutPage = () => {
  const { t, language } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-tafarnout-base min-h-screen">
      {/* About Hero - Consistent Style */}
      <div className="bg-tafarnout-dark text-white pt-32 pb-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
             <img 
               src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2000&auto=format&fit=crop" 
               alt="Baker Kneading Dough" 
               className="w-full h-full object-cover grayscale"
             />
          </div>
          <div className="relative z-10 container mx-auto px-6">
            <h1 className="font-serif text-5xl md:text-6xl mb-4 animate-fade-in-up">{t.about.title}</h1>
            <p className="text-white/80 max-w-xl mx-auto text-lg animate-fade-in-up [animation-delay:200ms]">
              {t.about.subtitle}
            </p>
          </div>
      </div>

      {/* Heritage Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center rtl:text-right">
            <div>
              <span className="text-tafarnout-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Name</span>
              <h2 className="font-serif text-4xl text-tafarnout-dark mb-6">{t.about.heritageTitle}</h2>
              <p className="text-stone-600 leading-relaxed mb-6 text-lg">
                {t.about.heritageP1}
              </p>
              <p className="text-stone-600 leading-relaxed mb-6 text-lg">
                {t.about.heritageP2}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop" className="rounded-2xl mt-12" alt="Oven" />
               <img src="https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?q=80&w=800&auto=format&fit=crop" className="rounded-2xl" alt="Bread" />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section className="py-24 bg-tafarnout-base">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl text-tafarnout-dark mb-4">{t.about.philosophyTitle}</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">{t.about.philosophySubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 rtl:text-right">
            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-tafarnout-secondary/20">
              <div className="w-14 h-14 bg-tafarnout-cream rounded-full flex items-center justify-center mb-6 text-tafarnout-primary">
                <Wheat size={28} />
              </div>
              <h3 className="font-serif text-2xl text-tafarnout-dark mb-3">{t.about.card1Title}</h3>
              <p className="text-stone-600">
                {t.about.card1Text}
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-tafarnout-secondary/20">
               <div className="w-14 h-14 bg-tafarnout-cream rounded-full flex items-center justify-center mb-6 text-tafarnout-primary">
                <Heart size={28} />
              </div>
              <h3 className="font-serif text-2xl text-tafarnout-dark mb-3">{t.about.card2Title}</h3>
              <p className="text-stone-600">
                {t.about.card2Text}
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-tafarnout-secondary/20">
               <div className="w-14 h-14 bg-tafarnout-cream rounded-full flex items-center justify-center mb-6 text-tafarnout-primary">
                <Users size={28} />
              </div>
              <h3 className="font-serif text-2xl text-tafarnout-dark mb-3">{t.about.card3Title}</h3>
              <p className="text-stone-600">
                {t.about.card3Text}
              </p>
            </div>
          </div>
        </div>
      </section>

       {/* Team Section */}
       <section className="py-24 bg-white overflow-hidden">
         <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-12 items-center rtl:flex-row-reverse rtl:text-right">
               <div className="w-full md:w-1/2">
                  <div className="relative">
                    <img src="https://images.unsplash.com/photo-1583332130317-330100341395?q=80&w=1000&auto=format&fit=crop" alt="Amina Baker" className="rounded-3xl w-full h-[600px] object-cover" />
                    <div className={`absolute bottom-6 bg-white p-4 rounded-xl shadow-lg max-w-xs ${language === 'ar' ? 'right-6' : 'left-6'}`}>
                       <p className="font-serif text-lg font-bold text-tafarnout-dark">Amina El Fassi</p>
                       <p className="text-xs text-stone-500">{t.about.founderRole}</p>
                    </div>
                  </div>
               </div>
               <div className="w-full md:w-1/2">
                  <h2 className="font-serif text-4xl md:text-5xl text-tafarnout-dark mb-6">{t.about.meetTitle}</h2>
                  <p className="text-stone-600 text-lg mb-6 leading-relaxed">
                     {t.about.meetP1}
                  </p>
                  <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                     {t.about.meetP2}
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                     <div>
                        <span className="block text-3xl font-serif text-tafarnout-secondary font-bold mb-1">15+</span>
                        <span className="text-sm text-stone-500 uppercase tracking-wide">{t.about.yearsBaking}</span>
                     </div>
                     <div>
                        <span className="block text-3xl font-serif text-tafarnout-secondary font-bold mb-1">200+</span>
                        <span className="text-sm text-stone-500 uppercase tracking-wide">{t.about.dailyLoaves}</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
       </section>
    </div>
  );
};

// --- Footer ---

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  return (
    <footer id="contact" className="bg-tafarnout-base pb-12 pt-12 border-t border-tafarnout-secondary/20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
           <div className="rounded-3xl overflow-hidden h-80 md:h-full bg-stone-200 relative group rtl:order-last">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop" alt="Bakery Shop Front" className="w-full h-full object-cover" />
              <div className={`absolute bottom-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg ${language === 'ar' ? 'right-4' : 'left-4'}`}>
                <p className="font-serif text-tafarnout-dark font-bold">{t.footer.visitShop}</p>
                <p className="text-xs text-stone-600">123 Blvd Hassan II, Agadir</p>
              </div>
           </div>

           <div className="bg-[#FDF0D5] rounded-3xl p-12 flex flex-col justify-center rtl:text-right">
              <h2 className="font-serif text-3xl text-tafarnout-dark mb-8">{t.footer.visitTitle}</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 rtl:flex-row-reverse">
                  <MapPin className="text-tafarnout-primary mt-1" size={20} />
                  <div>
                    <p className="font-medium text-tafarnout-dark">{t.contact.addressLabel}</p>
                    <p className="text-stone-600">123 Buttercream Blvd (Hassan II), Agadir, Morocco</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rtl:flex-row-reverse">
                  <Phone className="text-tafarnout-primary mt-1" size={20} />
                  <div>
                    <p className="font-medium text-tafarnout-dark">{t.contact.phoneLabel}</p>
                    <p className="text-stone-600">+212 5 28 22 33 44</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rtl:flex-row-reverse">
                  <Clock className="text-tafarnout-primary mt-1" size={20} />
                  <div>
                    <p className="font-medium text-tafarnout-dark">{t.contact.hoursLabel}</p>
                    <p className="text-stone-600">Mon-Sun | 7:00 AM - 9:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rtl:flex-row-reverse">
                   <Mail className="text-tafarnout-primary mt-1" size={20} />
                   <div>
                      <p className="font-medium text-tafarnout-dark">{t.contact.emailLabel}</p>
                      <p className="text-stone-600">hello@tafarnout-agadir.com</p>
                   </div>
                </div>
              </div>
           </div>
        </div>

        <div className="bg-[#FAE1DD] rounded-3xl p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 border-2 border-tafarnout-primary rounded-full flex items-center justify-center text-tafarnout-primary font-bold font-serif text-xl">
               T
             </div>
             <div className="flex flex-col rtl:text-right">
               <span className="font-serif text-xl font-bold text-tafarnout-dark">
                 {language === 'tm' ? 'ⵜⴰⴼⴰⵔⵏⵓⵜ' : 'Tafarnout'}
               </span>
               <span className="text-xs text-tafarnout-accent">Bakes</span>
             </div>
          </div>

          <div className="flex gap-6 text-tafarnout-dark text-sm font-medium rtl:flex-row-reverse">
            <button onClick={() => onNavigate('about')} className="hover:text-tafarnout-primary">{t.navbar.about}</button>
            <button onClick={() => onNavigate('menu')} className="hover:text-tafarnout-primary">{t.navbar.menu}</button>
            <button onClick={() => onNavigate('gallery')} className="hover:text-tafarnout-primary">{t.navbar.gallery}</button>
            <button onClick={() => onNavigate('game')} className="hover:text-tafarnout-primary">{t.navbar.game}</button>
            <button onClick={() => onNavigate('contact')} className="hover:text-tafarnout-primary">{t.navbar.contact}</button>
          </div>
          
          <div className="text-xs text-stone-500 text-center md:text-right">
            <p>Copyright © 2025 Tafarnout Bakes. {t.footer.rights}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Container ---

const HomePage = ({ onNavigate }: { onNavigate: (page: PageType, id?: number) => void }) => (
  <>
    <Hero onNavigate={onNavigate} />
    <Featured onNavigate={onNavigate} />
    <SpecialOffer onNavigate={onNavigate} />
    <GalleryPreview onNavigate={onNavigate} />
    <AboutTeaser onNavigate={onNavigate} />
    <CTA onNavigate={onNavigate} />
  </>
);

export default function App() {
  const [view, setView] = useState<PageType>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  
  const navigateTo = (page: PageType, productId?: number) => {
    setView(page);
    if (productId !== undefined) {
        setSelectedProductId(productId);
    }
  };

  return (
    <LanguageProvider>
      <CartProvider>
        <AppContent view={view} navigateTo={navigateTo} selectedProductId={selectedProductId} />
      </CartProvider>
    </LanguageProvider>
  );
}

// New component to handle language context within the App structure
const AppContent = ({ view, navigateTo, selectedProductId }: { view: PageType, navigateTo: (page: PageType, id?: number) => void, selectedProductId: number | null }) => {
  const { language } = useLanguage();
  
  const renderView = () => {
    switch (view) {
      case 'home': return <HomePage onNavigate={navigateTo} />;
      case 'about': return <AboutPage />;
      case 'menu': return <MenuPage onNavigate={navigateTo} />;
      case 'gallery': return <GalleryPage />;
      case 'contact': return <ContactPage />;
      case 'game': return <BakeryGame />;
      case 'product-details': return <ProductDetailsPage productId={selectedProductId} onNavigate={navigateTo} />;
      default: return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <div 
      dir={language === 'ar' ? 'rtl' : 'ltr'} 
      className={`min-h-screen font-sans selection:bg-tafarnout-primary selection:text-white ${
        language === 'ar' ? 'font-arabic' : language === 'tm' ? 'font-tifinagh' : ''
      }`}
    >
      <Navbar onNavigate={navigateTo} currentPage={view} />
      <main>
        {renderView()}
      </main>
      <Footer onNavigate={navigateTo} />
      <ChatWidget />
      <CartDrawer />
    </div>
  );
};
