import React, { createContext, useContext, useState } from 'react';
import { PRODUCT_DATA } from '../data/product';

export interface ShippingInfo {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  stateProvince?: string;
  notes?: string;
}

export interface PlacedOrder {
  orderId: string;
  createdAt: string;
  productName: string;
  colorName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  shippingInfo: ShippingInfo;
  paymentMethod: 'Cash on Delivery';
  estimatedDelivery: string;
}

interface OrderContextType {
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  selectedColor: string;
  setSelectedColor: (colorId: string) => void;
  quantity: number;
  setQuantity: (qty: number) => void;
  placedOrder: PlacedOrder | null;
  confirmOrder: (info: ShippingInfo) => PlacedOrder;
  resetOrder: () => void;
  getActivePrice: () => { unitPrice: number; subtotal: number; total: number; discount: number };
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState('black');
  const [quantity, setQuantity] = useState(1);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const getActivePrice = () => {
    const bundle = PRODUCT_DATA.bundles.find((b) => b.qty === quantity);
    const unitPrice = bundle ? bundle.pricePerUnit : PRODUCT_DATA.discountedPrice;
    const subtotal = PRODUCT_DATA.regularPrice * quantity;
    const total = unitPrice * quantity;
    const discount = subtotal - total;

    return {
      unitPrice,
      subtotal,
      total,
      discount,
    };
  };

  const confirmOrder = (shippingInfo: ShippingInfo): PlacedOrder => {
    const pricing = getActivePrice();
    const colorObj = PRODUCT_DATA.colors.find((c) => c.id === selectedColor) || PRODUCT_DATA.colors[0];

    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const newOrder: PlacedOrder = {
      orderId: `PK-COD-${randomDigits}`,
      createdAt: new Date().toLocaleDateString('en-PK', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      productName: PRODUCT_DATA.name,
      colorName: colorObj.name,
      quantity,
      unitPrice: pricing.unitPrice,
      subtotal: pricing.subtotal,
      discountAmount: pricing.discount,
      totalAmount: pricing.total,
      shippingInfo,
      paymentMethod: 'Cash on Delivery',
      estimatedDelivery: '2 - 3 Working Days (Free Express Pakistan)',
    };

    setPlacedOrder(newOrder);
    setIsModalOpen(false);
    return newOrder;
  };

  const resetOrder = () => {
    setPlacedOrder(null);
    setQuantity(1);
  };

  return (
    <OrderContext.Provider
      value={{
        isModalOpen,
        openModal,
        closeModal,
        selectedColor,
        setSelectedColor,
        quantity,
        setQuantity,
        placedOrder,
        confirmOrder,
        resetOrder,
        getActivePrice,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};
