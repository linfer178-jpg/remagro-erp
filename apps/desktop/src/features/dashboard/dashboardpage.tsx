import { Typography, Grid, Paper } from "@mui/material";

const cards = [
  "Ventas",
  "Compras",
  "Productos",
  "Clientes",
  "Proveedores",
  "Utilidad",
];

export default function DashboardPage() {
  return (
    <>
      <Typography variant="h4" mb={4}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid key={card} size={{ xs: 12, md: 4 }}>
            <Paper
              elevation={4}
              sx={{
                p: 4,
                borderRadius: 3,
              }}
            >
              <Typography variant="h6">
                {card}
              </Typography>

              <Typography
                variant="h3"
                mt={2}
              >
                0
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
}