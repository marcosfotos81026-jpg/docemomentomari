
import { RawMaterial, CupSize, ProductOption, PricingConfig } from './types';

export const INITIAL_RAW_MATERIALS: RawMaterial[] = [
  { id: '1', name: 'Sorvete Baunilha 10L', unit: 'L', costPerUnit: 15.00, currentStock: 8, minStock: 2 },
  { id: '2', name: 'Sorvete Chocolate 10L', unit: 'L', costPerUnit: 18.00, currentStock: 5, minStock: 2 },
  { id: '3', name: 'Sorvete Morango 10L', unit: 'L', costPerUnit: 16.50, currentStock: 4, minStock: 2 },
  { id: '17', name: 'Leite Condensado 5kg', unit: 'kg', costPerUnit: 85.00, currentStock: 1.5, minStock: 3 },
  { id: '18', name: 'Nutella Original 3kg', unit: 'kg', costPerUnit: 180.00, currentStock: 0.8, minStock: 1 },
  { id: '34', name: 'Copo + Tampa (Unidade)', unit: 'un', costPerUnit: 0.85, currentStock: 500, minStock: 100 },
  { id: '35', name: 'Colherzinha (Unidade)', unit: 'un', costPerUnit: 0.12, currentStock: 1000, minStock: 200 },
];

export const CUP_SIZES: CupSize[] = [
  { id: 's200', name: '200ml', basePrice: 0, maxFlavors: 3, maxFreeToppings: 3 },
  { id: 's300', name: '300ml', basePrice: 0, maxFlavors: 3, maxFreeToppings: 3 },
  { id: 's400', name: '400ml', basePrice: 0, maxFlavors: 3, maxFreeToppings: 3 },
  { id: 's500', name: '500ml', basePrice: 0, maxFlavors: 3, maxFreeToppings: 3 },
];

export const FLAVORS: ProductOption[] = [
  { id: 'f1', name: 'Baunilha', category: 'Sabor', isPaid: false, extraPrice: 0, rawMaterialId: '1', qtyToDeduct: 0.15 },
  { id: 'f2', name: 'Chocolate', category: 'Sabor', isPaid: false, extraPrice: 0, rawMaterialId: '2', qtyToDeduct: 0.15 },
  { id: 'f3', name: 'Morango', category: 'Sabor', isPaid: false, extraPrice: 0, rawMaterialId: '3', qtyToDeduct: 0.15 },
];

export const TOPPINGS: ProductOption[] = [
  { id: 't1', name: 'Leite Condensado', category: 'Adicional', isPaid: false, extraPrice: 0, rawMaterialId: '17', qtyToDeduct: 0.03 },
  { id: 't3', name: 'Nutella (Extra)', category: 'Adicional', isPaid: true, extraPrice: 5.00, rawMaterialId: '18', qtyToDeduct: 0.03 },
];

export const DEFAULT_PRICING: PricingConfig = {
  ifoodFee: 23,
  cardFee: 3.2,
  taxFee: 6,
  desiredProfitMargin: 30,
  monthlyFixedCosts: 4500,
  averageMonthlySales: 15000
};
