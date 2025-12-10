
import React from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, toggleCart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { t, language } = useLanguage();

  const handleWhatsAppCheckout = () => {
    const phoneNumber = "212528223344"; // Demo number
    let message = `${t.cart.messageGreeting}\n\n`;
    
    items.forEach(item => {
      let productName = item.product.name;
      if (language === 'ar') productName = item.product.nameAr || item.product.name;
      else if (language === 'fr') productName = item.product.nameFr;
      else if (language === 'tm') productName = item.product.nameTm || item.product.name;
      
      message += `• ${item.quantity}x ${productName} (${item.product.price})\n`;
    });
    
    message += `\n${t.cart.messageTotal}: ${cartTotal} DH\n`;
    message += t.cart.messageConfirm;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className={`relative z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={toggleCart}
      />
      
      {/* Drawer */}
      <div 
        className={`fixed inset-y-0 z-50 w-full md:w-[450px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          language === 'ar' 
            ? (isOpen ? 'translate-x-0 left-0' : '-translate-x-full left-0') 
            : (isOpen ? 'translate-x-0 right-0' : 'translate-x-full right-0')
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-tafarnout-base rtl:flex-row-reverse">
          <div className="flex items-center gap-3 rtl:flex-row-reverse">
            <ShoppingBag className="text-tafarnout-primary" />
            <h2 className="font-serif text-2xl text-tafarnout-dark">{t.cart.title}</h2>
          </div>
          <button onClick={toggleCart} className="p-2 hover:bg-stone-100 rounded-full transition-colors cursor-pointer">
            <X size={24} className="text-stone-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-stone-400">
              <ShoppingBag size={64} className="mb-4 opacity-20" />
              <p className="text-lg">{t.cart.empty}</p>
              <button onClick={toggleCart} className="mt-4 text-tafarnout-primary font-medium hover:underline cursor-pointer">
                {t.cart.continue}
              </button>
            </div>
          ) : (
            items.map(item => {
               let displayName = item.product.name;
               if (language === 'ar') displayName = item.product.nameAr || item.product.name;
               else if (language === 'fr') displayName = item.product.nameFr;
               else if (language === 'tm') displayName = item.product.nameTm || item.product.name;

               return (
                <div key={item.product.id} className="flex gap-4 bg-white rtl:flex-row-reverse">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-stone-100">
                    <img src={item.product.image} alt={displayName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 rtl:text-right">
                    <div className="flex justify-between items-start rtl:flex-row-reverse">
                      <h3 className="font-serif text-lg text-tafarnout-dark leading-tight">{displayName}</h3>
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-stone-400 hover:text-red-500 transition-colors p-1"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <p className="text-tafarnout-primary text-sm font-medium mb-3">{item.product.price}</p>
                    
                    <div className="flex items-center gap-3 rtl:flex-row-reverse">
                      <div className="flex items-center border border-stone-200 rounded-full">
                        <button 
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="p-1.5 hover:bg-stone-100 rounded-full text-stone-500 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="p-1.5 hover:bg-stone-100 rounded-full text-stone-500 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-stone-100 bg-stone-50">
            <div className="flex justify-between items-center mb-6 rtl:flex-row-reverse">
              <span className="text-stone-600">{t.cart.subtotal}</span>
              <span className="font-serif text-2xl text-tafarnout-dark font-bold">{cartTotal} DH</span>
            </div>
            <button 
              onClick={handleWhatsAppCheckout}
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-medium transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2 rtl:flex-row-reverse"
            >
              <span>{t.cart.orderWhatsApp}</span>
              <span className="rtl:rotate-180"><ArrowRight size={18} /></span>
            </button>
            <p className="text-center text-xs text-stone-400 mt-4">
              {t.cart.redirectNotice}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};