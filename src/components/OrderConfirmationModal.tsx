import React from 'react';
import {
  CheckCircle,
  Truck,
  Banknote,
  Package,
  Printer,
  ShoppingBag,
  MapPin,
  Phone,
  User,
  ShieldCheck
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';

export const OrderConfirmationModal: React.FC = () => {
  const { placedOrder, resetOrder } = useOrder();

  if (!placedOrder) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-6">
        
        <div className="p-6 bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border-b border-slate-800 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
            <CheckCircle className="w-9 h-9" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            🇵🇰 Pakistan COD Order Confirmed!
          </span>
          <h2 className="text-2xl font-black text-white">Shukriya! Your Order is Placed</h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto">
            Your parcel is being packed for express courier dispatch. Please keep cash ready upon rider arrival.
          </p>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-slate-200">
          
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Order Tracking ID</span>
              <p className="text-xl font-mono font-extrabold text-cyan-400">{placedOrder.orderId}</p>
            </div>
            <div className="text-right">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Order Date</span>
              <p className="text-xs font-semibold text-white">{placedOrder.createdAt}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-cyan-300 uppercase tracking-wider">Pakistan Delivery Timeline</span>
              <p className="text-sm font-extrabold text-white">{placedOrder.estimatedDelivery}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center gap-2">
              <Package className="w-4 h-4 text-cyan-400" />
              Order Item Summary
            </h3>
            
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-sm font-bold text-white">
                <span>{placedOrder.productName} ({placedOrder.colorName})</span>
                <span className="font-mono text-cyan-400">Qty: {placedOrder.quantity}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <span>Payment Mode:</span>
                <span className="font-semibold text-emerald-400 flex items-center gap-1">
                  <Banknote className="w-3.5 h-3.5" />
                  {placedOrder.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-400">
                <span>Total Cash Due on Delivery:</span>
                <span className="text-base font-extrabold text-cyan-400 font-mono">
                  Rs. {placedOrder.totalAmount.toLocaleString()} PKR
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              Delivery Shipping Address
            </h3>
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs text-slate-300">
              <p className="flex items-center gap-2 font-bold text-white">
                <User className="w-3.5 h-3.5 text-cyan-400" /> {placedOrder.shippingInfo.fullName}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400" /> {placedOrder.shippingInfo.phone}
              </p>
              <p className="flex items-start gap-2 pt-1 border-t border-slate-800/80">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{placedOrder.shippingInfo.address}, {placedOrder.shippingInfo.city}, Pakistan</span>
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handlePrint}
              className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice / Receipt</span>
            </button>

            <button
              onClick={resetOrder}
              className="flex-1 glow-button py-3 px-4 rounded-xl text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Back to Store</span>
            </button>
          </div>

          <div className="text-center pt-2">
            <span className="text-[11px] text-slate-500 inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              Order confirmation SMS dispatched to {placedOrder.shippingInfo.phone}.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
