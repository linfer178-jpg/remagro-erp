// Static options used by the Product filters and form.
// These will later be replaced by data coming from the
// catalog endpoints (Category, Brand, Unit, Warehouse).

import type { ProductType } from '../types/productForm';

export const CATEGORY_OPTIONS: string[] = [
  'Fertilizantes',
  'Semillas',
  'Herramientas',
  'Fitosanitarios',
  'Maquinaria',
  'Riego',
];

export const BRAND_OPTIONS: string[] = [
  'Farmtek',
  'Shindaiwa',
  'Stihl',
  'AgroMax',
  'AgroTech',
];

export const PRODUCT_TYPE_OPTIONS: { value: ProductType; label: string }[] = [
  { value: 'PRODUCT', label: 'Producto' },
  { value: 'SERVICE', label: 'Servicio' },
  { value: 'COMBO', label: 'Combo' },
];

export const UNIT_OPTIONS: string[] = [
  'Unidad',
  'Kilogramo',
  'Litro',
  'Metro',
  'Caja',
  'Saco',
  'Bolsa',
];

export const WAREHOUSE_OPTIONS: string[] = [
  'Principal',
  'Sucursal',
  'Bodega Norte',
];
