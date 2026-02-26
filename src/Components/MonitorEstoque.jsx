import React from "react";
import { Button, Typography, Box, Paper, Stack } from "@mui/material";
import Swal from "sweetalert2";

function MonitorEstoque() {
  const [quantidade, setQuantidade] = React.useState(0);

  React.useEffect(function () {
    if (quantidade === -10) {
      Swal.fire({
             icon: "warning",
             title: "Estoque zerado",
             text: "Você não pode remover mais itens.",
             confirmButtonColor: "#fbc02d",
           });
    }
  }, [quantidade]);

  function vender() {
    setQuantidade(quantidade - 1);
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 6,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 4,
          borderRadius: 4,
          textAlign: "center",
          minWidth: 280,
          background: "linear-gradient(135deg, #ede7f6 0%, #d1c4e9 100%)",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            mb: 2,
            color: "#4a148c",
          }}
        >
          Monitor de Estoque
        </Typography>

        <Typography
          sx={{
            fontSize: "2rem",
            fontWeight: "bold",
            mb: 3,
            color: "#6a1b9a",
          }}
        >
          {quantidade}
        </Typography>

        <Stack alignItems="center">
          <Button
            variant="contained"
            onClick={vender}
            sx={{
              px: 3,
              py: 1,
              borderRadius: 3,
              fontWeight: "bold",
              backgroundColor: "#7b1fa2",
              "&:hover": {
                backgroundColor: "#6a1b9a",
              },
            }}
          >
            Vender 1 Unidade
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export default MonitorEstoque;