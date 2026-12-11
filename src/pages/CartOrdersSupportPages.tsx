import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { PaymentMethodOption } from '../types/domain';

const SHIPPING_OPTIONS = [
  { id: 'Standard Insured', label: 'Standard Insured Courier (3–5 Business Days)', cost: 18 },
  { id: 'Express Priority', label: 'Express Priority Courier (1–2 Business Days)', cost: 42 },
  { id: 'Fine Art Crated', label: 'Museum Art & Oversized Insured Freight', cost: 125 },
];

export function CartAndCheckoutPage() {
  const {
    user,
    loginWithGoogle,
    cart,
    cartSubtotal,
    cartHasAlcohol,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useApp();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [sameBilling, setSameBilling] = useState(true);
  const [billingAddress, setBillingAddress] = useState('');
  const [shippingPreference, setShippingPreference] = useState('Standard Insured');
  const [supportedMethods, setSupportedMethods] = useState<PaymentMethodOption[]>([
    'PayPal',
    'Cash App',
    'Chime',
    'International Wire Transfer',
    'Local Bank Transfer',
  ]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodOption>('PayPal');
  const [ageVerified21Plus, setAgeVerified21Plus] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderNumber: string;
    totalAmount: number;
    paymentMethod: string;
    instructions: string;
  } | null>(null);

  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
    if (user?.displayName && !customerName) setCustomerName(user.displayName);
  }, [user, email, customerName]);

  useEffect(() => {
    let active = true;
    async function loadMethods() {
      try {
        const res = await fetch(`/api/payments/methods?country=${encodeURIComponent(country)}`);
        if (!res.ok) return;
        const data = await res.json();
        if (active && Array.isArray(data.supportedMethods)) {
          setSupportedMethods(data.supportedMethods);
          if (!data.supportedMethods.includes(paymentMethod)) {
            setPaymentMethod(data.supportedMethods[0]);
          }
        }
      } catch {
        // fallback remains active
      }
    }
    void loadMethods();
    return () => {
      active = false;
    };
  }, [country, paymentMethod]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    const found = SHIPPING_OPTIONS.find((s) => s.id === shippingPreference);
    return found ? found.cost : 18;
  }, [cart.length, shippingPreference]);

  const taxAmount = useMemo(() => Number((cartSubtotal * 0.0825).toFixed(2)), [cartSubtotal]);
  const finalTotal = useMemo(
    () => Number((cartSubtotal + shippingCost + taxAmount).toFixed(2)),
    [cartSubtotal, shippingCost, taxAmount]
  );

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (cart.length === 0) {
      setErrorMsg('Your shopping bag is empty.');
      return;
    }
    if (!user || !user.emailVerified) {
      setErrorMsg('Please sign in with Google to generate your order and payment instructions.');
      return;
    }
    if (cartHasAlcohol && !ageVerified21Plus) {
      setErrorMsg('Please confirm 21+ legal drinking age for Three Hearts Rum items in your bag.');
      return;
    }

    setSubmitting(true);
    try {
      const orderNumber = `DS-ORD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      const payRes = await fetch('/api/payments/instructions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country,
          paymentMethod,
          amount: finalTotal,
          referenceCode: orderNumber,
          purpose: `Merchandise Order ${orderNumber}`,
        }),
      });
      const payData = await payRes.json();
      if (!payRes.ok) {
        throw new Error(payData.error || 'Unable to generate payment instructions.');
      }

      await addDoc(collection(db, 'orders'), {
        ownerUid: user.uid,
        orderNumber,
        customerName: customerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country: country.trim(),
        deliveryAddress: deliveryAddress.trim(),
        billingAddress: sameBilling ? deliveryAddress.trim() : billingAddress.trim(),
        shippingPreference,
        paymentMethod,
        paymentReference: '',
        paymentInstructions: payData.instructions,
        items: cart.map((item) => ({
          productId: item.productId,
          sku: item.sku,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          variant: item.variant || '',
        })),
        subtotal: Number(cartSubtotal.toFixed(2)),
        shippingCost,
        taxAmount,
        totalAmount: finalTotal,
        ageVerified21Plus: cartHasAlcohol ? ageVerified21Plus : true,
        status: 'Pending Payment',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      clearCart();
      setOrderConfirmation({
        orderNumber,
        totalAmount: finalTotal,
        paymentMethod,
        instructions: payData.instructions,
      });
    } catch (err) {
      if (err instanceof Error && err.message.includes('Missing or insufficient permissions')) {
        handleFirestoreError(err, OperationType.CREATE, 'orders');
      }
      setErrorMsg(err instanceof Error ? err.message : 'Unable to place order.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderConfirmation) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-[#C6A45C]">
            <CheckCircle2 className="h-7 w-7" />
            <span className="text-xs uppercase tracking-[0.2em]">Order Created · Pending Manual Verification</span>
          </div>
          <h1 className="font-serif text-4xl text-[#F5EFE6]">
            Order <span className="font-mono text-[#C6A45C]">{orderConfirmation.orderNumber}</span>
          </h1>
          <p className="text-sm text-[#D6CEC2]">
            Total Due: <strong className="font-mono text-[#F5EFE6]">${orderConfirmation.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</strong> via <strong>{orderConfirmation.paymentMethod}</strong>
          </p>
          <div className="border border-white/15 bg-[#0B0B0D] p-5 space-y-2 text-sm text-[#DFD7CA]">
            <p className="text-xs uppercase tracking-wider text-[#C6A45C]">Secure Payment Instructions</p>
            <p>{orderConfirmation.instructions}</p>
          </div>
          <p className="text-xs text-[#9C9488]">
            After completing your transfer, submit your transaction reference inside My Orders. Orders are never marked paid solely from screenshots; QV Management verifies settlement prior to dispatch.
          </p>
          <Link
            to="/orders"
            className="inline-block bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D]"
          >
            View Order &amp; Submit Payment Reference
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Shopping Bag &amp; Non-Card Checkout</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Shopping Cart &amp; Checkout
        </h1>
      </header>

      {cart.length === 0 ? (
        <div className="border border-white/10 bg-[#121216] p-12 text-center space-y-4">
          <h2 className="font-serif text-3xl text-[#F5EFE6]">Your Shopping Bag is Empty</h2>
          <p className="text-sm text-[#A8A095]">Explore Three Hearts Rum, Hollywood Vampires, Jewellery, and Fine Art Collections.</p>
          <Link
            to="/store"
            className="inline-block bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Explore Merchandise Store
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Bag Items */}
          <div className="lg:col-span-7 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variant || ''}`}
                className="border border-white/10 bg-[#121216] p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-28 object-cover bg-[#0B0B0D] shrink-0"
                />
                <div className="flex-1 space-y-1">
                  <p className="text-xs uppercase tracking-wider text-[#C6A45C]">{item.category}</p>
                  <h2 className="font-serif text-xl text-[#F5EFE6]">{item.name}</h2>
                  <p className="font-mono text-xs text-[#8D857A]">
                    {item.sku} {item.variant ? `· ${item.variant}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-white/15 bg-[#0B0B0D]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateCartQuantity(item.productId, item.variant, item.quantity - 1)}
                      className="px-2.5 py-2 text-[#BFB7AA] hover:text-[#F5EFE6]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center font-mono text-xs tabular-nums">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateCartQuantity(item.productId, item.variant, item.quantity + 1)}
                      className="px-2.5 py-2 text-[#BFB7AA] hover:text-[#F5EFE6]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="w-24 text-right font-mono text-sm text-[#F5EFE6] tabular-nums">
                    ${(item.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => removeFromCart(item.productId, item.variant)}
                    className="p-2 text-[#8D857A] hover:text-[#E57373]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="border border-white/10 bg-[#121216] p-5 space-y-2 text-sm">
              <div className="flex justify-between text-[#BFB7AA]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${cartSubtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-[#BFB7AA]">
                <span>Shipping ({shippingPreference})</span>
                <span className="font-mono tabular-nums">${shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#BFB7AA]">
                <span>Estimated Taxes (8.25%)</span>
                <span className="font-mono tabular-nums">${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-semibold text-[#F5EFE6]">
                <span>Final Total</span>
                <span className="font-mono text-[#C6A45C] tabular-nums">
                  ${finalTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                </span>
              </div>
            </div>
          </div>

          {/* Non-Card Checkout Form */}
          <form onSubmit={handlePlaceOrder} className="lg:col-span-5 border border-[#C6A45C]/30 bg-[#121216] p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-serif text-2xl text-[#F5EFE6]">Checkout Details</h2>
              {!user && (
                <button
                  type="button"
                  onClick={() => void loginWithGoogle()}
                  className="inline-flex items-center gap-1.5 bg-[#C6A45C] px-3 py-1.5 text-xs font-semibold text-[#0B0B0D]"
                >
                  <Lock className="h-3 w-3" />
                  <span>Sign in</span>
                </button>
              )}
            </div>

            {errorMsg && (
              <div className="border border-[#E57373]/50 bg-[#241215] p-3 text-xs flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[#E57373] shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-3">
              <input
                type="text"
                required
                placeholder="Customer Full Name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9C9488] mb-1">Country (Determines Payment Options)</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
                >
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="France">France</option>
                  <option value="Germany">Germany</option>
                  <option value="Australia">Australia</option>
                  <option value="Other International">Other International</option>
                </select>
              </div>
              <textarea
                rows={2}
                required
                placeholder="Delivery Street Address, City, Postal Code *"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
              <label className="flex items-center gap-2 text-xs text-[#C8C0B4]">
                <input
                  type="checkbox"
                  checked={sameBilling}
                  onChange={(e) => setSameBilling(e.target.checked)}
                  className="accent-[#C6A45C]"
                />
                <span>Billing address matches delivery address</span>
              </label>
              {!sameBilling && (
                <textarea
                  rows={2}
                  required
                  placeholder="Billing Address *"
                  value={billingAddress}
                  onChange={(e) => setBillingAddress(e.target.value)}
                  className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
                />
              )}

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9C9488] mb-1">Shipping Preference</label>
                <select
                  value={shippingPreference}
                  onChange={(e) => setShippingPreference(e.target.value)}
                  className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
                >
                  {SHIPPING_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label} (${opt.cost})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C6A45C] mb-1.5">
                  Payment Method (No Card Payments — Country Eligible)
                </label>
                <div className="space-y-2">
                  {supportedMethods.map((method) => (
                    <label
                      key={method}
                      className={`flex items-center justify-between border px-3.5 py-2.5 text-sm cursor-pointer ${
                        paymentMethod === method
                          ? 'border-[#C6A45C] bg-[#C6A45C]/15 text-[#F5EFE6]'
                          : 'border-white/15 bg-[#0B0B0D] text-[#BFB7AA]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === method}
                          onChange={() => setPaymentMethod(method)}
                          className="accent-[#C6A45C]"
                        />
                        <span>{method}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <p className="text-xs text-[#8D857A] mt-2 flex items-start gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C6A45C] shrink-0 mt-0.5" />
                  <span>We never ask for or store banking passwords or login credentials.</span>
                </p>
              </div>

              {cartHasAlcohol && (
                <label className="flex items-start gap-2.5 border border-[#C6A45C]/30 bg-[#0B0B0D] p-3 text-xs text-[#F5EFE6]">
                  <input
                    type="checkbox"
                    checked={ageVerified21Plus}
                    onChange={(e) => setAgeVerified21Plus(e.target.checked)}
                    className="mt-0.5 accent-[#C6A45C]"
                  />
                  <span>I verify that the recipient for Three Hearts Rum items is 21+ and eligible under local alcohol delivery laws.</span>
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#C6A45C] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] hover:bg-[#D5B777] disabled:opacity-50"
            >
              {submitting ? 'Generating Order & Reference...' : 'Place Order & Generate Instructions'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

interface OrderDoc {
  id: string;
  orderNumber: string;
  totalAmount: number;
  paymentMethod: string;
  paymentReference: string;
  paymentInstructions: string;
  status: string;
  items: { name: string; quantity: number; price: number }[];
}

interface BookingDoc {
  id: string;
  referenceCode: string;
  bookingType: string;
  eventCategory: string;
  preferredDate: string;
  totalPrice: number;
  status: string;
}

export function MyOrdersPage() {
  const { user, isAdmin, loginWithGoogle, logout, siteConfig } = useApp();
  const [orders, setOrders] = useState<OrderDoc[]>([]);
  const [bookings, setBookings] = useState<BookingDoc[]>([]);
  const [refInputs, setRefInputs] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Admin QV quick rate editor (prepares Part 2 QV Admin cleanly)
  const [adminHourlyRate, setAdminHourlyRate] = useState(String(siteConfig.meetAndGreetHourlyRate));

  useEffect(() => {
    if (!user) return;
    let active = true;
    async function loadData() {
      setLoading(true);
      try {
        const oq = isAdmin
          ? query(collection(db, 'orders'), limit(25))
          : query(collection(db, 'orders'), where('ownerUid', '==', user!.uid), limit(25));
        const oSnap = await getDocs(oq);
        if (active) {
          setOrders(oSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OrderDoc, 'id'>) })));
        }

        const bq = isAdmin
          ? query(collection(db, 'bookings'), limit(25))
          : query(collection(db, 'bookings'), where('ownerUid', '==', user!.uid), limit(25));
        const bSnap = await getDocs(bq);
        if (active) {
          setBookings(bSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BookingDoc, 'id'>) })));
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadData();
    return () => {
      active = false;
    };
  }, [user, isAdmin]);

  const submitPaymentRef = async (orderId: string) => {
    const refVal = (refInputs[orderId] || '').trim();
    if (refVal.length < 3) return;
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        paymentReference: refVal,
        status: 'Payment Submitted',
        updatedAt: serverTimestamp(),
      });
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, paymentReference: refVal, status: 'Payment Submitted' } : o
        )
      );
      setNotice('Payment transaction reference submitted for manual QV verification.');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  const handleAdminVerifyOrder = async (orderId: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: 'Verified & Processing',
        updatedAt: serverTimestamp(),
      });
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: 'Verified & Processing' } : o))
      );
      setNotice('Order verified by administrator.');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  const handleSaveHourlyRate = async () => {
    const rateNum = Number(adminHourlyRate);
    if (!Number.isFinite(rateNum) || rateNum < 1) return;
    try {
      await setDoc(
        doc(db, 'siteConfig', 'main'),
        {
          ...siteConfig,
          meetAndGreetHourlyRate: rateNum,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setNotice(`Hourly rate updated to $${rateNum}/hr in Firestore.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'siteConfig/main');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Account &amp; Tracking</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            My Orders &amp; Bookings
          </h1>
        </div>
        {user ? (
          <div className="flex items-center gap-4 text-xs">
            <span className="text-[#C8C0B4]">{user.email}</span>
            <button
              type="button"
              onClick={() => void logout()}
              className="border border-white/20 px-3.5 py-2 uppercase tracking-wider text-[#F5EFE6]"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => void loginWithGoogle()}
            className="bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Sign in with Google
          </button>
        )}
      </header>

      {notice && (
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-4 text-sm text-[#F5EFE6]">
          {notice}
        </div>
      )}

      {isAdmin && (
        <section className="border border-[#C6A45C]/40 bg-[#151310] p-6 space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#C6A45C]">QV Administrator Quick Controls</p>
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs text-[#DFD7CA]">Meet &amp; Greet Hourly Rate ($ USD):</label>
            <input
              type="number"
              min={1}
              value={adminHourlyRate}
              onChange={(e) => setAdminHourlyRate(e.target.value)}
              className="w-28 border border-white/20 bg-[#0B0B0D] px-3 py-1.5 font-mono text-sm text-[#F5EFE6]"
            />
            <button
              type="button"
              onClick={() => void handleSaveHourlyRate()}
              className="bg-[#C6A45C] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
            >
              Save Rate
            </button>
          </div>
        </section>
      )}

      {user && loading && <p className="text-sm text-[#9C9488]">Loading your orders and booking requests...</p>}

      {user && !loading && (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#F5EFE6]">Merchandise Orders</h2>
            {orders.length === 0 ? (
              <p className="text-sm text-[#9C9488]">No merchandise orders found yet.</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="border border-white/10 bg-[#121216] p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3">
                    <div>
                      <span className="font-mono text-sm text-[#C6A45C]">{order.orderNumber}</span>
                      <span className="mx-2 text-[#8D857A]">·</span>
                      <span className="text-sm font-medium text-[#F5EFE6]">{order.status}</span>
                    </div>
                    <span className="font-mono text-lg text-[#F5EFE6] tabular-nums">
                      ${order.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} ({order.paymentMethod})
                    </span>
                  </div>
                  <p className="text-xs text-[#C8C0B4]">{order.paymentInstructions}</p>
                  {order.status === 'Pending Payment' && (
                    <div className="flex flex-wrap gap-2">
                      <input
                        type="text"
                        placeholder="Enter sent transaction reference ID"
                        value={refInputs[order.id] || ''}
                        onChange={(e) => setRefInputs((p) => ({ ...p, [order.id]: e.target.value }))}
                        className="flex-1 min-w-[220px] border border-white/15 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F5EFE6]"
                      />
                      <button
                        type="button"
                        onClick={() => void submitPaymentRef(order.id)}
                        className="bg-[#C6A45C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
                      >
                        Submit Reference
                      </button>
                    </div>
                  )}
                  {isAdmin && order.status === 'Payment Submitted' && (
                    <button
                      type="button"
                      onClick={() => void handleAdminVerifyOrder(order.id)}
                      className="border border-[#C6A45C] px-4 py-2 text-xs uppercase tracking-wider text-[#C6A45C]"
                    >
                      Verify Settlement (Admin)
                    </button>
                  )}
                </div>
              ))
            )}
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#F5EFE6]">Meet &amp; Greet / Special Event Bookings</h2>
            {bookings.length === 0 ? (
              <p className="text-sm text-[#9C9488]">No event booking requests submitted yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {bookings.map((b) => (
                  <div key={b.id} className="border border-white/10 bg-[#121216] p-5 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-mono text-[#C6A45C]">{b.referenceCode}</span>
                      <span className="text-[#F5EFE6]">{b.status}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#F5EFE6]">{b.eventCategory}</h3>
                    <p className="text-xs text-[#9C9488]">
                      Preferred Date: {b.preferredDate} · Estimated Fee: ${b.totalPrice.toLocaleString('en-US')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function SupportForm({ defaultCategory, title }: { defaultCategory: string; title: string }) {
  const { user, loginWithGoogle } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [subject, setSubject] = useState('');
  const [orderOrBookingRef, setOrderOrBookingRef] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketRef, setTicketRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
    if (user?.displayName && !name) setName(user.displayName);
  }, [user, email, name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!user || !user.emailVerified) {
      setErrorMsg('Please sign in with Google to submit and track your support ticket.');
      return;
    }
    setSubmitting(true);
    try {
      const ref = `DS-SUP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      await addDoc(collection(db, 'supportTickets'), {
        ownerUid: user.uid,
        ticketRef: ref,
        name: name.trim(),
        email: email.trim(),
        category,
        subject: subject.trim(),
        message: message.trim(),
        orderOrBookingRef: orderOrBookingRef.trim(),
        status: 'Open',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTicketRef(ref);
    } catch (err) {
      if (err instanceof Error && err.message.includes('Missing or insufficient permissions')) {
        handleFirestoreError(err, OperationType.CREATE, 'supportTickets');
      }
      setErrorMsg(err instanceof Error ? err.message : 'Unable to create ticket.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <header className="border-b border-white/10 pb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Concierge &amp; Assistance</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">{title}</h1>
        <p className="text-sm text-[#C8C0B4]">
          Reach our desk for order tracking, manual payment verification, membership cancellation inquiries, or event booking coordination.
        </p>
      </header>

      {ticketRef ? (
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-8 space-y-3">
          <h2 className="font-serif text-3xl text-[#F5EFE6]">
            Inquiry Logged — <span className="font-mono text-[#C6A45C]">{ticketRef}</span>
          </h2>
          <p className="text-sm text-[#D6CEC2]">
            Your ticket has been saved to our queue. A representative will respond to {email}.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border border-white/10 bg-[#121216] p-7 space-y-4">
          {!user && (
            <div className="flex items-center justify-between border border-[#C6A45C]/30 bg-[#0B0B0D] p-4">
              <span className="text-xs text-[#DFD7CA]">Sign in with Google to submit and track tickets.</span>
              <button
                type="button"
                onClick={() => void loginWithGoogle()}
                className="bg-[#C6A45C] px-4 py-2 text-xs font-semibold text-[#0B0B0D]"
              >
                Sign in with Google
              </button>
            </div>
          )}

          {errorMsg && <p className="text-sm text-[#E57373]">{errorMsg}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            >
              <option value="Order & Payment Verification">Order &amp; Payment Verification</option>
              <option value="Fan Club & Cancellation">Fan Club &amp; Cancellation</option>
              <option value="Meet & Greet / Event Inquiry">Meet &amp; Greet / Event Inquiry</option>
              <option value="Fine Art Provenance">Fine Art Provenance</option>
              <option value="General Contact">General Contact</option>
            </select>
            <input
              type="text"
              placeholder="Order / Booking / App Reference (Optional)"
              value={orderOrBookingRef}
              onChange={(e) => setOrderOrBookingRef(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
          </div>
          <input
            type="text"
            required
            placeholder="Subject *"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
          />
          <textarea
            rows={4}
            required
            placeholder="How can our team assist you? *"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
          />
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D]"
          >
            {submitting ? 'Sending...' : 'Submit Inquiry'}
          </button>
        </form>
      )}
    </div>
  );
}

export function CustomerSupportPage() {
  return <SupportForm defaultCategory="Order & Payment Verification" title="Customer Support" />;
}

export function ContactPage() {
  return <SupportForm defaultCategory="General Contact" title="Contact Depp Society" />;
}
