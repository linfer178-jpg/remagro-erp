import { Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

const columns: GridColDef[] = [
  { field: "code", headerName: "Código", width: 120 },
  { field: "name", headerName: "Producto", flex: 1, minWidth: 250 },
  { field: "brand", headerName: "Marca", width: 150 },
  { field: "stock", headerName: "Existencia", width: 120, type: "number" },
  { field: "cost", headerName: "Costo", width: 120, type: "number" },
  { field: "price", headerName: "Precio", width: 120, type: "number" },
];

const rows = [
  {
    id: 1,
    code: "FT-001",
    name: "Motoguadaña Profesional",
    brand: "Farmtek",
    stock: 18,
    cost: 7800,
    price: 10990,
  },
  {
    id: 2,
    code: "ST-001",
    name: "Motosierra C35",
    brand: "Shindaiwa",
    stock: 5,
    cost: 12500,
    price: 15990,
  },
];

export default function InventoryPage() {
  return (
    <Box>
      <Typography variant="h4" mb={3}>
        Inventario
      </Typography>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            label="Buscar producto"
            fullWidth
          />

          <Button
            variant="contained"
            startIcon={<AddIcon />}
          >
            Nuevo Producto
          </Button>
        </Stack>
      </Paper>

      <Paper sx={{ height: 500 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSizeOptions={[10, 20, 50]}
        />
      </Paper>
    </Box>
  );
}