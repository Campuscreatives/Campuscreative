import { lazy, Suspense, useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShoppingBag, Heart, Star, Search, Menu, X, ArrowRight, Minus, Plus, Check, ArrowUpRight, Package } from 'lucide-react'
import { PRODUCTS, CATEGORIES, TESTIMONIALS } from './data.js'

gsap.registerPlugin(ScrollTrigger)

const AurelleScene = lazy(() => import('./Scene.jsx'))

const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

const C = {
  bg: '#09090d',
  surface: '#111118',
  surfaceHover: '#16161f',
  border: '#2a2a3a',
  gold: '#c9a96e',
  goldLight: '#e8d5b7',
  goldDark: '#8b6914',
  text: '#f5f0e8',
  textMuted: '#a09880',
  textFaint: '#6b6050',
}

function ImgWithFallback({ src, alt, className, style, fallbackBg = `linear-gradient(135deg, #1a1a24, #0d0d14)` }) {
  const [err, setErr] = useState(false)
  if (err) return <div className={className} style={{ ...style, background: fallbackBg }} />
  return <img src={src} alt={alt} className={className} style={style} onError={() => setErr(true)} />
}

/* ---- Product card ---- */
function ProductCard({ product, onAddToCart, onWishlist, isWishlisted, onView }) {
  return (
    <div
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1"
      style={{ background: C.surface, border: `1px solid ${C.border}` }}
      onClick={() => onView(product)}
    >
      <div className="relative h-64 overflow-hidden">
        <ImgWithFallback
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(9,9,13,0.5) 0%, transparent 60%)' }} />

        {product.badge && (
          <div
            className="absolute top-3 left-3 z-10 rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider"
            style={{
              background: product.badge === 'Sale' ? '#8b1a1a' : `${C.gold}22`,
              color: product.badge === 'Sale' ? '#fca5a5' : C.gold,
              border: `1px solid ${product.badge === 'Sale' ? '#8b1a1a' : C.goldDark}`,
            }}
          >
            {product.badge}
          </div>
        )}

        <button
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-all"
          style={{
            background: isWishlisted ? `${C.gold}30` : 'rgba(0,0,0,0.5)',
            border: `1px solid ${isWishlisted ? C.gold : 'rgba(255,255,255,0.1)'}`,
          }}
          onClick={(e) => { e.stopPropagation(); onWishlist(product.id) }}
          aria-label="Add to wishlist"
        >
          <Heart className="h-3.5 w-3.5" style={{ color: isWishlisted ? C.gold : C.textMuted, fill: isWishlisted ? C.gold : 'none' }} />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 flex items-end justify-center bg-black/50 pb-4">
            <span className="rounded-full bg-black/70 px-3 py-1 text-xs text-white/60">Out of stock</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="mb-1 text-[0.6875rem] uppercase tracking-widest" style={{ color: C.textFaint }}>{product.subcategory}</p>
          <h3 className="font-serif text-base font-medium leading-snug" style={{ color: C.text }}>{product.name}</h3>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3" style={{ color: i < Math.floor(product.rating) ? C.gold : C.border, fill: i < Math.floor(product.rating) ? C.gold : 'none' }} />
            ))}
          </div>
          <span className="text-xs" style={{ color: C.textFaint }}>({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold" style={{ color: C.gold }}>{fmt(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm line-through" style={{ color: C.textFaint }}>{fmt(product.originalPrice)}</span>
          )}
        </div>

        <button
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-all"
          style={{
            background: product.inStock ? `${C.gold}18` : 'rgba(255,255,255,0.04)',
            border: `1px solid ${product.inStock ? C.goldDark : C.border}`,
            color: product.inStock ? C.goldLight : C.textFaint,
            cursor: product.inStock ? 'pointer' : 'not-allowed',
          }}
          onClick={(e) => { e.stopPropagation(); if (product.inStock) onAddToCart(product) }}
          disabled={!product.inStock}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          {product.inStock ? 'Add to Bag' : 'Notify Me'}
        </button>
      </div>
    </div>
  )
}

/* ---- Cart drawer ---- */
function CartDrawer({ open, onClose, cart, onRemove, onQty, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0)

  return (
    <>
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        style={{ background: 'rgba(0,0,0,0.6)' }}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col transition-transform duration-500 ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ background: '#0f0f18', borderLeft: `1px solid ${C.border}` }}
      >
        <div className="flex items-center justify-between border-b p-5" style={{ borderColor: C.border }}>
          <h2 className="font-serif text-lg" style={{ color: C.text }}>Your Bag ({cart.reduce((s, i) => s + i.qty, 0)})</h2>
          <button onClick={onClose} style={{ color: C.textMuted }}><X className="h-5 w-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3">
              <ShoppingBag className="h-10 w-10 opacity-20" style={{ color: C.textFaint }} />
              <p style={{ color: C.textFaint }}>Your bag is empty</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cart.map(({ product, qty, selectedSize, selectedColor }) => (
                <div key={`${product.id}-${selectedSize}`} className="flex gap-3 rounded-xl p-3" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                    <ImgWithFallback src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col gap-1">
                    <p className="text-sm font-medium leading-snug" style={{ color: C.text }}>{product.name}</p>
                    {selectedSize && <p className="text-xs" style={{ color: C.textFaint }}>Size: {selectedSize}</p>}
                    {selectedColor && <p className="text-xs" style={{ color: C.textFaint }}>Colour: {selectedColor}</p>}
                    <p className="text-sm font-semibold" style={{ color: C.gold }}>{fmt(product.price * qty)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button onClick={() => onQty(product.id, selectedSize, qty - 1)} className="flex h-6 w-6 items-center justify-center rounded" style={{ background: C.border, color: C.text }}><Minus className="h-3 w-3" /></button>
                      <span className="text-xs" style={{ color: C.text }}>{qty}</span>
                      <button onClick={() => onQty(product.id, selectedSize, qty + 1)} className="flex h-6 w-6 items-center justify-center rounded" style={{ background: C.border, color: C.text }}><Plus className="h-3 w-3" /></button>
                      <button onClick={() => onRemove(product.id, selectedSize)} className="ml-auto text-xs" style={{ color: C.textFaint }}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t p-5" style={{ borderColor: C.border }}>
            <div className="mb-4 flex items-center justify-between">
              <span style={{ color: C.textMuted }}>Subtotal</span>
              <span className="font-semibold" style={{ color: C.text }}>{fmt(total)}</span>
            </div>
            <button
              className="w-full rounded-xl py-3 text-sm font-bold transition-all hover:opacity-90"
              style={{ background: C.gold, color: '#0a0a0a' }}
              onClick={() => { onClose(); onCheckout() }}
            >
              Proceed to Checkout
            </button>
            <p className="mt-2 text-center text-xs" style={{ color: C.textFaint }}>Free shipping on orders above ₹10,000</p>
          </div>
        )}
      </aside>
    </>
  )
}

/* ---- Checkout modal ---- */
function CheckoutModal({ cart, onClose, onOrderPlaced }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required'
    if (!form.phone.match(/^\+?[0-9]{10,13}$/)) e.phone = 'Valid phone required'
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (!form.state.trim()) e.state = 'Required'
    if (!form.pincode.match(/^[0-9]{6}$/)) e.pincode = '6-digit pincode required'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const orderId = 'AUR-' + Date.now().toString(36).toUpperCase()
      onOrderPlaced({ orderId, form, total })
    }, 1500)
  }

  const field = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label className="mb-1 block text-xs font-medium" style={{ color: C.textFaint }}>{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: undefined })) }}
        placeholder={placeholder}
        className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
        style={{
          background: '#0f0f18',
          border: `1px solid ${errors[key] ? '#ef4444' : C.border}`,
          color: C.text,
        }}
      />
      {errors[key] && <p className="mt-0.5 text-xs" style={{ color: '#f87171' }}>{errors[key]}</p>}
    </div>
  )

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl"
        style={{ background: '#0f0f18', border: `1px solid ${C.border}`, maxHeight: '90vh' }}
      >
        <div className="flex items-center justify-between border-b p-5" style={{ borderColor: C.border }}>
          <div>
            <h2 className="font-serif text-xl font-bold" style={{ color: C.text }}>Checkout</h2>
            <p className="text-xs" style={{ color: C.textFaint }}>This is a demo — no real order will be placed</p>
          </div>
          <button onClick={onClose} style={{ color: C.textMuted }}><X className="h-5 w-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6 grid gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: C.textFaint }}>Delivery Information</h3>
            <div className="grid grid-cols-2 gap-3">
              {field('name', 'Full Name', 'text', 'Your full name')}
              {field('phone', 'Phone', 'tel', '+91 98765 43210')}
            </div>
            {field('email', 'Email Address', 'email', 'you@example.com')}
            {field('address', 'Delivery Address', 'text', 'Street address, apartment, etc.')}
            <div className="grid grid-cols-3 gap-3">
              {field('city', 'City', 'text', 'Mumbai')}
              {field('state', 'State', 'text', 'Maharashtra')}
              {field('pincode', 'Pincode', 'text', '400001')}
            </div>
          </div>

          {/* Order summary */}
          <div className="mb-6 rounded-xl p-4" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider" style={{ color: C.textFaint }}>Order Summary</h3>
            {cart.map(({ product, qty, selectedSize }) => (
              <div key={`${product.id}-${selectedSize}`} className="flex items-center justify-between py-1.5 text-sm">
                <span style={{ color: C.textMuted }}>{product.name} {selectedSize ? `(${selectedSize})` : ''} × {qty}</span>
                <span style={{ color: C.text }}>{fmt(product.price * qty)}</span>
              </div>
            ))}
            <div className="mt-3 flex items-center justify-between border-t pt-3 font-bold" style={{ borderColor: C.border }}>
              <span style={{ color: C.text }}>Total</span>
              <span style={{ color: C.gold }}>{fmt(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3.5 text-sm font-bold transition-all hover:opacity-90 disabled:opacity-60"
            style={{ background: C.gold, color: '#0a0a0a' }}
          >
            {loading ? 'Placing Order…' : `Place Demo Order · ${fmt(total)}`}
          </button>
        </form>
      </div>
    </>
  )
}

/* ---- Order confirmation ---- */
function OrderConfirmation({ data, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="w-full max-w-md rounded-2xl p-8 text-center" style={{ background: '#0f0f18', border: `1px solid ${C.gold}` }}>
        <div className="mb-5 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: `${C.gold}20`, border: `2px solid ${C.gold}` }}>
            <Package className="h-8 w-8" style={{ color: C.gold }} />
          </div>
        </div>
        <h2 className="mb-1 font-serif text-2xl font-bold" style={{ color: C.text }}>Order Placed!</h2>
        <p className="mb-5 text-sm" style={{ color: C.textMuted }}>Thank you, {data.form.name}. Your demo order has been received.</p>

        <div className="mb-6 rounded-xl p-4 text-left text-sm" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
          <div className="flex justify-between py-1.5"><span style={{ color: C.textFaint }}>Order ID</span><span className="font-mono font-semibold" style={{ color: C.gold }}>{data.orderId}</span></div>
          <div className="flex justify-between py-1.5"><span style={{ color: C.textFaint }}>Delivery to</span><span style={{ color: C.text }}>{data.form.city}, {data.form.state}</span></div>
          <div className="flex justify-between py-1.5"><span style={{ color: C.textFaint }}>Order Total</span><span className="font-semibold" style={{ color: C.text }}>₹{data.total.toLocaleString('en-IN')}</span></div>
          <div className="flex justify-between py-1.5"><span style={{ color: C.textFaint }}>Est. Delivery</span><span style={{ color: C.text }}>5–7 business days</span></div>
        </div>

        <p className="mb-4 text-xs" style={{ color: C.textFaint }}>This is a frontend demo. No real payment or shipment was processed.</p>
        <button onClick={onClose} className="w-full rounded-xl py-2.5 text-sm font-semibold hover:opacity-90" style={{ background: C.gold, color: '#0a0a0a' }}>
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

/* ---- Product modal ---- */
function ProductModal({ product, onClose, onAddToCart, onWishlist, isWishlisted }) {
  const [size, setSize] = useState(product?.sizes?.[0])
  const [color, setColor] = useState(product?.colors?.[0])
  const [added, setAdded] = useState(false)

  if (!product) return null

  function handleAdd() {
    onAddToCart(product, size, color)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl"
        style={{ background: '#0f0f18', border: `1px solid ${C.border}`, maxHeight: '90vh' }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-10 rounded-full p-1.5" style={{ background: C.border, color: C.textMuted }}>
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-tl-2xl rounded-bl-2xl md:h-auto">
            <ImgWithFallback
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)' }} />
          </div>

          <div className="flex flex-col gap-5 p-7">
            <div>
              <p className="mb-1 text-xs uppercase tracking-widest" style={{ color: C.textFaint }}>{product.subcategory}</p>
              <h2 className="font-serif text-2xl font-medium leading-snug" style={{ color: C.text }}>{product.name}</h2>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5" style={{ color: C.gold, fill: C.gold }} />
                  ))}
                </div>
                <span className="text-sm" style={{ color: C.textFaint }}>{product.rating} ({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold" style={{ color: C.gold }}>{fmt(product.price)}</span>
              {product.originalPrice && <span className="text-sm line-through" style={{ color: C.textFaint }}>{fmt(product.originalPrice)}</span>}
            </div>

            <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{product.description}</p>

            {product.sizes && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: C.textFaint }}>Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button key={s} onClick={() => setSize(s)}
                      className="rounded-lg px-3 py-1.5 text-sm transition-all"
                      style={{ background: size === s ? `${C.gold}22` : 'transparent', border: `1px solid ${size === s ? C.gold : C.border}`, color: size === s ? C.goldLight : C.textMuted }}
                    >{s}</button>
                  ))}
                </div>
              </div>
            )}

            {product.colors && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: C.textFaint }}>Colour: <span style={{ color: C.text }}>{color}</span></p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(col => (
                    <button key={col} onClick={() => setColor(col)}
                      className="rounded-lg px-3 py-1.5 text-sm transition-all"
                      style={{ background: color === col ? `${C.gold}22` : 'transparent', border: `1px solid ${color === col ? C.gold : C.border}`, color: color === col ? C.goldLight : C.textMuted }}
                    >{col}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                disabled={!product.inStock}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all"
                style={{ background: added ? '#1a4a2e' : C.gold, color: added ? '#4ade80' : '#0a0a0a' }}
              >
                {added ? <><Check className="h-4 w-4" /> Added!</> : <><ShoppingBag className="h-4 w-4" /> Add to Bag</>}
              </button>
              <button
                onClick={() => onWishlist(product.id)}
                className="flex h-12 w-12 items-center justify-center rounded-xl transition-all"
                style={{ background: isWishlisted ? `${C.gold}20` : 'transparent', border: `1px solid ${isWishlisted ? C.gold : C.border}` }}
              >
                <Heart className="h-5 w-5" style={{ color: isWishlisted ? C.gold : C.textMuted, fill: isWishlisted ? C.gold : 'none' }} />
              </button>
            </div>

            <div className="rounded-xl p-4 text-sm" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
              <ul className="flex flex-col gap-1.5">
                {product.features.map(f => (
                  <li key={f} className="flex items-center gap-2" style={{ color: C.textMuted }}>
                    <span style={{ color: C.gold }}>✦</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---- Main component ---- */
export default function AurelleDemo() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aurelle-cart') || '[]') } catch { return [] }
  })
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aurelle-wishlist') || '[]') } catch { return [] }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderConfirmation, setOrderConfirmation] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [viewProduct, setViewProduct] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('aurelle-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('aurelle-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const filtered = PRODUCTS.filter(p =>
    (activeCategory === 'All' || p.category === activeCategory) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()))
  )

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.aurelle-hero-eyebrow', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' })
      gsap.from('.aurelle-hero-title', { opacity: 0, y: 50, duration: 1.1, delay: 0.15, ease: 'power3.out' })
      gsap.from('.aurelle-hero-sub', { opacity: 0, y: 30, duration: 0.9, delay: 0.3, ease: 'power3.out' })
      gsap.from('.aurelle-hero-cta', { opacity: 0, y: 20, duration: 0.8, delay: 0.5, ease: 'power3.out' })
      gsap.utils.toArray('.aurelle-section').forEach((el) => {
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const addToCart = useCallback((product, size, color) => {
    setCart(prev => {
      const key = `${product.id}-${size || ''}`
      const idx = prev.findIndex(i => `${i.product.id}-${i.selectedSize || ''}` === key)
      if (idx >= 0) return prev.map((i, j) => j === idx ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { product, qty: 1, selectedSize: size || product.sizes?.[0], selectedColor: color || product.colors?.[0] }]
    })
  }, [])

  const removeFromCart = useCallback((id, size) => {
    setCart(prev => prev.filter(i => !(i.product.id === id && (i.selectedSize || '') === (size || ''))))
  }, [])

  const updateQty = useCallback((id, size, qty) => {
    if (qty <= 0) return removeFromCart(id, size)
    setCart(prev => prev.map(i => (i.product.id === id && (i.selectedSize || '') === (size || '')) ? { ...i, qty } : i))
  }, [removeFromCart])

  const toggleWishlist = useCallback((id) => setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]), [])

  function handleOrderPlaced(data) {
    setCheckoutOpen(false)
    setCart([])
    setOrderConfirmation(data)
  }

  return (
    <div className="aurelle-root min-h-screen" style={{ background: C.bg, color: C.text, fontFamily: 'Georgia, serif' }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 md:px-10"
           style={{ background: 'rgba(9,9,13,0.85)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.border}` }}>
        <span className="text-xl font-bold tracking-[0.25em]" style={{ color: C.gold }}>AURELLE</span>

        <div className="hidden items-center gap-8 md:flex">
          {['Collections', 'Jewellery', 'Fragrance', 'About'].map(item => (
            <button key={item} onClick={() => setActiveCategory(item === 'Collections' ? 'All' : item)}
              className="text-sm tracking-wider transition-colors hover:opacity-100"
              style={{ color: C.textMuted, fontFamily: 'Georgia, serif' }}>{item}</button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => { if (wishlist.length > 0) {} }} className="relative flex h-9 w-9 items-center justify-center rounded-xl transition-all"
            style={{ background: wishlist.length > 0 ? `${C.gold}18` : 'transparent', border: `1px solid ${wishlist.length > 0 ? C.goldDark : C.border}` }}>
            <Heart className="h-4 w-4" style={{ color: wishlist.length > 0 ? C.gold : C.textFaint, fill: wishlist.length > 0 ? C.gold : 'none' }} />
            {wishlist.length > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold" style={{ background: C.gold, color: '#0a0a0a' }}>{wishlist.length}</span>}
          </button>
          <button onClick={() => setCartOpen(true)} className="relative flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm transition-all hover:opacity-80"
            style={{ background: `${C.gold}18`, border: `1px solid ${C.goldDark}`, color: C.goldLight }}>
            <ShoppingBag className="h-4 w-4" />
            <span>Bag</span>
            {cartCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold"
                style={{ background: C.gold, color: '#0a0a0a' }}>{cartCount}</span>
            )}
          </button>
          <button className="md:hidden" style={{ color: C.textMuted }} onClick={() => setMobileMenu(m => !m)}>
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileMenu && (
        <div className="fixed inset-x-0 top-[65px] z-20 p-4 md:hidden" style={{ background: '#0f0f18', borderBottom: `1px solid ${C.border}` }}>
          {['All', 'Jewellery', 'Clothing', 'Fragrance', 'Accessories'].map(cat => (
            <button key={cat} className="block w-full py-3 text-left text-sm"
              style={{ color: C.textMuted, borderBottom: `1px solid ${C.border}` }}
              onClick={() => { setActiveCategory(cat); setMobileMenu(false) }}>{cat}</button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center pt-16">
        <div className="absolute inset-0">
          <Suspense fallback={<div style={{ background: C.bg, height: '100%' }} />}>
            <AurelleScene />
          </Suspense>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(9,9,13,0.9) 40%, rgba(9,9,13,0.3))' }} />
        </div>

        <div className="relative z-10 max-w-2xl px-8 py-24 md:px-16">
          <p className="aurelle-hero-eyebrow mb-4 text-[0.6875rem] uppercase tracking-[0.25em]" style={{ color: C.gold }}>
            New Collection — 2025
          </p>
          <h1 className="aurelle-hero-title mb-6 text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl" style={{ color: C.text }}>
            Where Elegance<br />
            <span style={{ color: C.gold }}>Meets Desire</span>
          </h1>
          <p className="aurelle-hero-sub mb-8 max-w-md text-lg leading-relaxed" style={{ color: C.textMuted }}>
            Handcrafted luxury for those who seek the extraordinary. Jewellery, fashion and fragrance — each piece a work of art.
          </p>
          <div className="aurelle-hero-cta flex flex-wrap gap-4">
            <button
              onClick={() => document.getElementById('aurelle-products')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: C.gold, color: '#0a0a0a' }}
            >
              Explore Collection <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setActiveCategory('Jewellery')}
              className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all"
              style={{ background: 'transparent', border: `1px solid ${C.border}`, color: C.textMuted }}
            >
              View Jewellery
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[0.625rem] uppercase tracking-[0.2em]" style={{ color: C.textMuted }}>Scroll</span>
          <div className="h-8 w-px" style={{ background: C.border }} />
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="aurelle-section py-10 text-center" style={{ borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
        <div className="flex flex-wrap items-center justify-center gap-10 px-8">
          {['Handcrafted in Paris', 'Lifetime Warranty', 'Free Returns', 'Complimentary Engraving', 'Secure Checkout'].map(item => (
            <span key={item} className="flex items-center gap-2 text-sm" style={{ color: C.textFaint }}>
              <span style={{ color: C.gold }}>✦</span> {item}
            </span>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="aurelle-products" className="aurelle-section px-6 py-20 md:px-10 lg:px-16">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mb-1 text-3xl font-bold tracking-tight" style={{ color: C.text }}>
              {activeCategory === 'All' ? 'All Collections' : activeCategory}
            </h2>
            <p className="text-sm" style={{ color: C.textFaint }}>{filtered.length} pieces</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl px-4 py-2.5" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
              <Search className="h-4 w-4" style={{ color: C.textFaint }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search pieces..."
                className="bg-transparent text-sm outline-none"
                style={{ color: C.text, width: '160px' }}
              />
              {search && <button onClick={() => setSearch('')} style={{ color: C.textFaint }}><X className="h-3.5 w-3.5" /></button>}
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className="rounded-lg px-3 py-1.5 text-sm transition-all"
                  style={{
                    background: activeCategory === cat ? `${C.gold}18` : 'transparent',
                    border: `1px solid ${activeCategory === cat ? C.goldDark : C.border}`,
                    color: activeCategory === cat ? C.goldLight : C.textMuted,
                  }}
                >{cat}</button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center" style={{ color: C.textFaint }}>No pieces found. <button onClick={() => { setSearch(''); setActiveCategory('All') }} style={{ color: C.gold }}>Clear filters</button></div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onWishlist={toggleWishlist}
                isWishlisted={wishlist.includes(product.id)}
                onView={setViewProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* TESTIMONIALS */}
      <section className="aurelle-section px-6 py-20 md:px-10" style={{ background: C.surface }}>
        <div className="mb-12 text-center">
          <p className="mb-3 text-[0.6875rem] uppercase tracking-[0.2em]" style={{ color: C.gold }}>From Our Clients</p>
          <h2 className="text-3xl font-bold" style={{ color: C.text }}>Words of Elegance</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="rounded-2xl p-6" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
              <div className="mb-4 flex">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" style={{ color: C.gold, fill: C.gold }} />
                ))}
              </div>
              <p className="mb-4 text-sm italic leading-relaxed" style={{ color: C.textMuted }}>"{t.text}"</p>
              <div>
                <p className="text-sm font-semibold" style={{ color: C.text }}>{t.name}</p>
                <p className="text-xs" style={{ color: C.textFaint }}>{t.location} · {t.product}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="aurelle-section px-6 py-16 text-center md:px-10"
        style={{ background: `linear-gradient(135deg, #1a1408, #0a0a0f)`, borderTop: `1px solid ${C.border}` }}>
        <div className="inline-block mb-6 h-12 w-12 rounded-full text-3xl" style={{ background: `${C.gold}20`, lineHeight: '48px' }}>✦</div>
        <h2 className="mb-3 text-2xl font-bold" style={{ color: C.text }}>Want a website like this?</h2>
        <p className="mb-6 text-sm" style={{ color: C.textMuted }}>CampusCreatives builds premium e-commerce experiences for luxury brands.</p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all hover:opacity-90"
          style={{ background: C.gold, color: '#0a0a0a' }}
        >
          Let's build yours with CampusCreatives <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      <footer className="px-8 py-10 text-center" style={{ borderTop: `1px solid ${C.border}` }}>
        <span className="text-lg font-bold tracking-[0.25em]" style={{ color: C.gold }}>AURELLE</span>
        <p className="mt-2 text-xs" style={{ color: C.textFaint }}>
          This is a demo website built by{' '}
          <Link to="/" className="underline underline-offset-2 hover:opacity-80" style={{ color: C.textMuted }}>CampusCreatives</Link>.
          No real products, orders or payments are processed.
        </p>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onQty={updateQty}
        onCheckout={() => setCheckoutOpen(true)}
      />

      {viewProduct && (
        <ProductModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
          onAddToCart={(p, s, c) => { addToCart(p, s, c); setCartOpen(true); setViewProduct(null) }}
          onWishlist={toggleWishlist}
          isWishlisted={wishlist.includes(viewProduct?.id)}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={handleOrderPlaced}
        />
      )}

      {orderConfirmation && (
        <OrderConfirmation data={orderConfirmation} onClose={() => setOrderConfirmation(null)} />
      )}
    </div>
  )
}
