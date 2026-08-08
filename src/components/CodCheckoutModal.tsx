import React, { useState } from 'react';
import {
  X,
  Banknote,
  Truck,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  Lock,
  ChevronRight,
  MapPin
} from 'lucide-react';
import { useOrder, type ShippingInfo } from '../context/OrderContext';
import { PRODUCT_DATA } from '../data/product';

const MAJOR_CITIES_PAKISTAN = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Peshawar',
  'Faisalabad',
  'Multan',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Sukkur',
  'Other City'
];

export const CodCheckoutModal: React.FC = () => {
  const {
    isModalOpen,
    closeModal,
    selectedColor,
    setSelectedColor,
    quantity,
    setQuantity,
    confirmOrder,
    getActivePrice,
  } = useOrder();

  const [formData, setFormData] = useState<ShippingInfo>({
    fullName: '',
    phone: '',
    address: '',
    city: 'Lahore',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isModalOpen) return null;

  const activePricing = getActivePrice();
  const activeColorObj = PRODUCT_DATA.colors.find((c) => c.id === selectedColor) || PRODUCT_DATA.colors[0];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required for order delivery';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required for courier delivery SMS';
    } else if (formData.phone.trim().length < 10) {
      newErrors.phone = 'Please enter a valid Pakistani mobile number (e.g. 0300-1234567)';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Complete delivery street address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      confirmOrder(formData);
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-6">
        
        <div className="p-5 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                Cash on Delivery (Pakistan)
              </h2>
              <p className="text-xs text-slate-400">Pay cash at your doorstep when package arrives</p>
            </div>
          </div>

          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-4">
            <div className="flex gap-4 items-center">
              <img
                src={activeColorObj.image}
                alt={PRODUCT_DATA.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-slate-700"
              />
              <div className="flex-1 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  {PRODUCT_DATA.badge}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                  {PRODUCT_DATA.name}
                </h3>
                <p className="text-xs text-slate-400">
                  Color: <span className="text-white font-semibold">{activeColorObj.name}</span>
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="text-xs uppercase font-bold text-slate-400">Select Quantity / Bundle:</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {PRODUCT_DATA.bundles.map((bundle) => (
                  <button
                    key={bundle.qty}
                    type="button"
                    onClick={() => setQuantity(bundle.qty)}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      quantity === bundle.qty
                        ? 'bg-cyan-500/10 border-cyan-500 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold">{bundle.label}</span>
                      {bundle.bestValue && (
                        <span className="text-[9px] font-extrabold bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded">
                          BEST VALUE
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-extrabold text-white">
                      Rs. {(bundle.pricePerUnit * bundle.qty).toLocaleString()}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="text-xs uppercase font-bold text-slate-400">Select Color Variant (2 Colors Available):</label>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_DATA.colors.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedColor(c.id)}
                    className={`px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                      selectedColor === c.id
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/20'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-700" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm uppercase font-bold tracking-wider text-slate-300 flex items-center gap-2">
              <Truck className="w-4 h-4 text-cyan-400" />
              Pakistan Shipping Address
            </h3>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                Full Name <span className="text-cyan-400">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="e.g. Muhammad Ali"
                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  errors.fullName ? 'border-rose-500' : 'border-slate-800'
                }`}
              />
              {errors.fullName && (
                <p className="text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.fullName}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                Mobile Number (For Courier Call & SMS) <span className="text-cyan-400">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="e.g. 0300-1234567"
                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  errors.phone ? 'border-rose-500' : 'border-slate-800'
                }`}
              />
              {errors.phone && (
                <p className="text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.phone}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                Delivery Address (House/Plot #, Street, Sector/Block, Area) <span className="text-cyan-400">*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="e.g. House #45, Block C, Gulberg III"
                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  errors.address ? 'border-rose-500' : 'border-slate-800'
                }`}
              />
              {errors.address && (
                <p className="text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.address}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                City <span className="text-cyan-400">*</span>
              </label>
              <div className="relative">
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none"
                >
                  {MAJOR_CITIES_PAKISTAN.map((city) => (
                    <option key={city} value={city} className="bg-slate-900 text-white">
                      {city}
                    </option>
                  ))}
                </select>
                <MapPin className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Banknote className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="flex items-center gap-2 font-extrabold text-emerald-400">
                <span>Payment Method: Cash on Delivery (Pakistan)</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <p className="text-slate-300 mt-0.5">
                Pay cash directly to the TCS / Leopard / Trax courier rider upon delivery at your doorstep.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Item Subtotal ({quantity}x):</span>
              <span className="font-mono">Rs. {activePricing.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>Promo / Bundle Savings:</span>
              <span className="font-mono">-Rs. {activePricing.discount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Express Shipping (Pakistan):</span>
              <span className="text-emerald-400 font-extrabold uppercase">FREE</span>
            </div>
            <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline text-sm font-extrabold text-white">
              <span>Total Amount Due on Delivery:</span>
              <span className="text-xl text-cyan-400 font-mono">Rs. {activePricing.total.toLocaleString()} PKR</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="glow-button w-full py-4 rounded-xl text-white font-extrabold text-base flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="animate-pulse">Processing COD Order...</span>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Confirm COD Order (Rs. {activePricing.total.toLocaleString()} PKR)</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>

          <p className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1">
            <Lock className="w-3 h-3 text-cyan-400" />
            Protected by 7-Day Free Checking & Replacement Warranty
          </p>

        </form>

      </div>
    </div>
  );
};
