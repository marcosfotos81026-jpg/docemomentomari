
export type OrderSource = 'Balcão' | 'iFood' | 'WhatsApp' | 'Retirada';
export type ItemCategory = 'Base' | 'Sabor' | 'Adicional' | 'Embalagem';

export interface RawMaterial {
  id: string;
  name: string;
  unit: 'kg' | 'un' | 'L' | 'g';
  costPerUnit: number;
  currentStock: number;
  minStock: number;
}

export interface ProductOption {
  id: string;
  name: string;
  category: ItemCategory;
  isPaid: boolean;
  extraPrice: number;
  rawMaterialId?: string;
  qtyToDeduct: number;
}

export interface CupSize {
  id: string;
  name: string;
  basePrice: number;
  maxFlavors: number;
  maxFreeToppings: number;
}

export interface Recipe {
  id: string;
  name: string;
  cupSizeId: string;
  packagingCost: number;
  selectedOptions: ProductOption[];
  totalProductionCost: number;
  suggestedSalePrice: number;
  timestamp: Date;
}

export interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  type: 'receita' | 'despesa';
  source: OrderSource | 'Geral';
  isPaid: boolean;
}

export interface Sale {
  id: string;
  timestamp: Date;
  source: OrderSource;
  items: SaleItem[];
  total: number;
  cost: number;
}

export interface SaleItem {
  cupSize: CupSize;
  flavors: ProductOption[];
  toppings: ProductOption[];
  totalPrice: number;
}

export interface PricingConfig {
  ifoodFee: number;
  cardFee: number;
  taxFee: number; // DAS / Simples Nacional
  desiredProfitMargin: number;
  monthlyFixedCosts: number;
  averageMonthlySales: number;
}
