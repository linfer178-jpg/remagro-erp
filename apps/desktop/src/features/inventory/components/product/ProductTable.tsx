import { Chip, IconButton, Tooltip, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { DataGrid, GridColDef, GridRowParams } from '@mui/x-data-grid';

import type { Product } from '../../types/product';

export interface ProductTableProps {
  rows: Product[];
  loading?: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductTable({
  rows,
  loading = false,
  onEdit,
  onDelete,
}: ProductTableProps) {
  const columns: GridColDef[] = [
    { field: 'code', headerName: 'Código', width: 120 },
    { field: 'barcode', headerName: 'Código de barras', width: 160 },
    {
      field: 'name',
      headerName: 'Producto',
      flex: 1,
      minWidth: 240,
    },
    { field: 'category', headerName: 'Categoría', width: 140 },
    { field: 'brand', headerName: 'Marca', width: 130 },
    {
      field: 'stock',
      headerName: 'Stock',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
    },
    {
      field: 'minimumStock',
      headerName: 'Mín.',
      width: 80,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
    },
    {
      field: 'cost',
      headerName: 'Costo',
      width: 110,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
    },
    {
      field: 'price1',
      headerName: 'Precio',
      width: 110,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
    },
    {
      field: 'active',
      headerName: 'Estado',
      width: 110,
      renderCell: (params) => (
        <Chip
          size="small"
          color={params.value ? 'success' : 'default'}
          label={params.value ? 'Activo' : 'Inactivo'}
          variant={params.value ? 'filled' : 'outlined'}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Acciones',
      width: 120,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params: GridRowParams<Product>) => (
        <Box>
          <Tooltip title="Editar">
            <IconButton
              size="small"
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(params.row as Product);
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(params.row as Product);
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box sx={{ width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        autoHeight
        disableRowSelectionOnClick
        pageSizeOptions={[10, 20, 50, 100]}
        initialState={{
          pagination: { paginationModel: { pageSize: 20 } },
        }}
        sx={{
          border: 0,
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: (theme) =>
              theme.palette.mode === 'light'
                ? theme.palette.grey[100]
                : theme.palette.grey[900],
          },
        }}
      />
    </Box>
  );
}
