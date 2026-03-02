import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product, CartItem } from '../types';

interface SupermarketContextType {
  products: Product[];
  cart: CartItem[];
  codingMode: boolean;
  toggleCodingMode: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  checkout: () => void;
  updateProduct: (updatedProduct: Product) => void;
  restockProduct: (productId: string, amount: number) => void;
  resetSimulation: () => void;
}

const initialProducts: Product[] = [
  {
    id: "6901234567890",
    name: "矿泉水",
    brand: "长白山泉",
    category: "饮料",
    purchasePrice: 0.8,
    sellingPrice: 2.0,
    stockQuantity: 500,
    shelfQuantity: 45,
    origin: "吉林",
    expiryDate: "2026-12-31",
    salesVolume: 1200
  },
  {
    id: "6901234567899",
    name: "矿泉水",
    brand: "阿尔卑斯",
    category: "饮料",
    purchasePrice: 1.5,
    sellingPrice: 4.0,
    stockQuantity: 300,
    shelfQuantity: 30,
    origin: "法国",
    expiryDate: "2027-01-15",
    salesVolume: 500
  },
  {
    id: "6901234567891",
    name: "薯片 (原味)",
    brand: "乐事",
    category: "零食",
    purchasePrice: 3.5,
    sellingPrice: 7.0,
    stockQuantity: 200,
    shelfQuantity: 15,
    origin: "上海",
    expiryDate: "2026-06-15",
    salesVolume: 850
  },
  {
    id: "6901234567888",
    name: "薯片 (番茄味)",
    brand: "可比克",
    category: "零食",
    purchasePrice: 3.0,
    sellingPrice: 6.5,
    stockQuantity: 180,
    shelfQuantity: 20,
    origin: "福建",
    expiryDate: "2026-05-20",
    salesVolume: 600
  },
  {
    id: "6901234567892",
    name: "笔记本",
    brand: "晨光",
    category: "文具",
    purchasePrice: 2.0,
    sellingPrice: 5.0,
    stockQuantity: 300,
    shelfQuantity: 50,
    origin: "上海",
    expiryDate: "长期有效",
    salesVolume: 400
  },
  {
    id: "6901234567877",
    name: "笔记本",
    brand: "得力",
    category: "文具",
    purchasePrice: 1.8,
    sellingPrice: 4.5,
    stockQuantity: 250,
    shelfQuantity: 40,
    origin: "浙江",
    expiryDate: "长期有效",
    salesVolume: 350
  },
  {
    id: "6901234567893",
    name: "巧克力",
    brand: "德芙",
    category: "零食",
    purchasePrice: 4.0,
    sellingPrice: 8.5,
    stockQuantity: 150,
    shelfQuantity: 20,
    origin: "北京",
    expiryDate: "2026-09-01",
    salesVolume: 600
  },
  {
    id: "6901234567894",
    name: "绿茶",
    brand: "康师傅",
    category: "饮料",
    purchasePrice: 2.5,
    sellingPrice: 4.5,
    stockQuantity: 400,
    shelfQuantity: 35,
    origin: "天津",
    expiryDate: "2026-10-20",
    salesVolume: 950
  },
  {
    id: "6901234567895",
    name: "铅笔套装",
    brand: "中华",
    category: "文具",
    purchasePrice: 5.0,
    sellingPrice: 12.0,
    stockQuantity: 100,
    shelfQuantity: 10,
    origin: "上海",
    expiryDate: "长期有效",
    salesVolume: 150
  }
];

const SupermarketContext = createContext<SupermarketContextType | undefined>(undefined);

export function SupermarketProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [codingMode, setCodingMode] = useState(true);

  const toggleCodingMode = () => {
    setCodingMode(prev => !prev);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const checkout = () => {
    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(c => c.id === p.id);
      if (cartItem) {
        return {
          ...p,
          shelfQuantity: Math.max(0, p.shelfQuantity - cartItem.quantity),
          salesVolume: p.salesVolume + cartItem.quantity
        };
      }
      return p;
    }));
    setCart([]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const restockProduct = (productId: string, amount: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const moveAmount = Math.min(p.stockQuantity, amount);
        return {
          ...p,
          stockQuantity: p.stockQuantity - moveAmount,
          shelfQuantity: p.shelfQuantity + moveAmount
        };
      }
      return p;
    }));
  };

  const resetSimulation = () => {
    setProducts(initialProducts);
    setCart([]);
  };

  return (
    <SupermarketContext.Provider value={{ 
      products, 
      cart, 
      codingMode,
      toggleCodingMode,
      addToCart, 
      removeFromCart, 
      checkout, 
      updateProduct, 
      restockProduct,
      resetSimulation
    }}>
      {children}
    </SupermarketContext.Provider>
  );
}

export function useSupermarket() {
  const context = useContext(SupermarketContext);
  if (context === undefined) {
    throw new Error('useSupermarket must be used within a SupermarketProvider');
  }
  return context;
}
