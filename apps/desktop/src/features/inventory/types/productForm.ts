// Form state for the Product create/edit dialog.
// Mirrors the Prisma Product model, but flattened for easy
// use with controlled inputs (no business logic here).

export type ProductType = 'PRODUCT' | 'SERVICE' | 'COMBO';

export interface ProductFormValues {
  // --- General ---
  id?: number;
  code: string;
  barcode: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  type: ProductType;
  unit: string;
  active: boolean;

  // --- Inventory ---
  stock: number;
  minimumStock: number;
  maximumStock: number;
  warehouse: string;

  // --- Prices ---
  cost: number;
  price1: number;
  price2: number;
  price3: number;
  wholesalePrice: number;

  // --- Taxes ---
  tax: number;
  includesTax: boolean;
}

export const emptyProductForm: ProductFormValues = {
  id: undefined,
  code: '',
  barcode: '',
  name: '',
  description: '',
  category: '',
  brand: '',
  type: 'PRODUCT',
  unit: 'Unidad',
  active: true,

  stock: 0,
  minimumStock: 0,
  maximumStock: 0,
  warehouse: 'Principal',

  cost: 0,
  price1: 0,
  price2: 0,
  price3: 0,
  wholesalePrice: 0,

  tax: 0,
  includesTax: false,
};

export type ProductFormTab = 'general' | 'inventory' | 'prices' | 'taxes';

export const PRODUCT_FORM_TABS: { value: ProductFormTab; label: string }[] = [
  { value: 'general', label: 'General' },
  { value: 'inventory', label: 'Inventario' },
  { value: 'prices', label: 'Precios' },
  { value: 'taxes', label: 'Impuestos' },
];
