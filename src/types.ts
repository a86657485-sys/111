export interface Product {
  id: string; // The "Code" (Barcode)
  name: string;
  brand: string; // New field
  category: string;
  purchasePrice: number;
  sellingPrice: number;
  stockQuantity: number; // Warehouse stock
  shelfQuantity: number; // On shelf
  origin: string;
  expiryDate: string;
  salesVolume: number; // For researcher
}

export interface CartItem extends Product {
  quantity: number;
}

export type Role = 'manager' | 'customer' | 'researcher' | null;
