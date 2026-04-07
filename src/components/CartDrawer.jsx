import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';

export function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    subtotal,
    updateQuantity,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-[60] bg-black/45"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-black/15 bg-[#f7f5f1] p-5 text-main dark:border-white/20 dark:bg-[#111010] dark:text-white md:p-6"
          >
            <div className="mb-5 flex items-center justify-between border-b border-black/10 pb-4 dark:border-white/15">
              <h2 className="font-display text-4xl font-semibold">Your Cart</h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="btn-micro rounded-full border border-black/20 p-2 dark:border-white/30"
              >
                <X size={16} />
              </button>
            </div>

            <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto pr-1">
              {cartItems.length === 0 && (
                <p className="text-sm text-muted">Your cart is empty.</p>
              )}

              {cartItems.map((item) => (
                <div key={item.id} className="grid grid-cols-[68px_1fr] gap-3 border-b border-black/10 pb-4 dark:border-white/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-20 w-16 object-cover"
                  />

                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">{formatINR(item.price)}</p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="btn-micro rounded-full border border-black/20 p-1 dark:border-white/30"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="btn-micro rounded-full border border-black/20 p-1 dark:border-white/30"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="btn-micro p-1 text-muted hover:text-main dark:hover:text-white"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-black/10 pt-4 dark:border-white/15">
              <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em]">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <button type="button" className="btn-micro btn-primary w-full justify-center">
                Proceed to Checkout
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
