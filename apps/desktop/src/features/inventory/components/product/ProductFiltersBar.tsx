import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';

import {
  BRAND_OPTIONS,
  CATEGORY_OPTIONS,
  PRODUCT_TYPE_OPTIONS,
} from '../../constants/productOptions';
import type { ProductType } from '../../types/productForm';

export interface ProductFilters {
  search: string;
  category: string;
  brand: string;
  type: ProductType | 'ALL';
}

export interface ProductFiltersBarProps {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
  onNew: () => void;
}

export function ProductFiltersBar({
  filters,
  onChange,
  onNew,
}: ProductFiltersBarProps) {
  const update = <K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K],
  ) => onChange({ ...filters, [key]: value });

  return (
    <Box sx={{ p: 2 }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', md: 'center' }}
      >
        <TextField
          size="small"
          label="Buscar"
          placeholder="Código, nombre o código de barras…"
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          InputProps={{
            startAdornment: (
              <SearchIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
            ),
          }}
          sx={{ flex: 1, minWidth: 220 }}
        />

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="filter-category-label">Categoría</InputLabel>
          <Select
            labelId="filter-category-label"
            label="Categoría"
            value={filters.category}
            onChange={(e) => update('category', e.target.value)}
          >
            <MenuItem value="">Todas</MenuItem>
            {CATEGORY_OPTIONS.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="filter-brand-label">Marca</InputLabel>
          <Select
            labelId="filter-brand-label"
            label="Marca"
            value={filters.brand}
            onChange={(e) => update('brand', e.target.value)}
          >
            <MenuItem value="">Todas</MenuItem>
            {BRAND_OPTIONS.map((b) => (
              <MenuItem key={b} value={b}>
                {b}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel id="filter-type-label">Tipo</InputLabel>
          <Select
            labelId="filter-type-label"
            label="Tipo"
            value={filters.type}
            onChange={(e) =>
              update('type', e.target.value as ProductType | 'ALL')
            }
          >
            <MenuItem value="ALL">Todos</MenuItem>
            {PRODUCT_TYPE_OPTIONS.map((t) => (
              <MenuItem key={t.value} value={t.value}>
                {t.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ flexGrow: 1 }} />

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={onNew}
          sx={{ whiteSpace: 'nowrap' }}
        >
          Nuevo Producto
        </Button>
      </Stack>
    </Box>
  );
}
