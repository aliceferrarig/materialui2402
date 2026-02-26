import React from "react";
import { Button, Typography, Container, Paper, Stack, Box } from "@mui/material";
import Swal from "sweetalert2";

function ContadorEstoque() {
  const [quantidade, setQuantidade] = React.useState(0);

  function adicionarItem() {
    setQuantidade(quantidade + 1);
  }

  function removerItem() {
    if (quantidade > 0) {
      setQuantidade(quantidade - 1);
    } else {
      Swal.fire({
        icon: "warning",
        title: "Estoque zerado",
        text: "Você não pode remover mais itens.",
        confirmButtonColor: "#fbc02d",
      });
    }
  }

  return (
    <Container
      maxWidth="xs"
      sx={{
        mt: 6,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          borderRadius: 4,
          width: "100%",
          textAlign: "center",
          background: "linear-gradient(135deg, #fff8dc 0%, #fff1c3 100%)",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            mb: 2,
            color: "#3a3a3a",
          }}
        >
          Itens no Carrinho
        </Typography>

        <Box
          sx={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            mb: 3,
            color: "#4e4e4e",
          }}
        >
          {quantidade}
        </Box>

        <Stack direction="row" spacing={2} justifyContent="center">
          <Button
            variant="contained"
            onClick={adicionarItem}
            sx={{
              minWidth: 50,
              fontWeight: "bold",
              backgroundColor: "#ffd54f",
              color: "#5d4037",
              "&:hover": {
                backgroundColor: "#ffca28",
              },
            }}
          >
            +
          </Button>

          <Button
            variant="outlined"
            onClick={removerItem}
            sx={{
              minWidth: 50,
              fontWeight: "bold",
              borderColor: "#fbc02d",
              color: "#8d6e00",
              "&:hover": {
                borderColor: "#f9a825",
                backgroundColor: "#fffcf1",
              },
            }}
          >
            -
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export default ContadorEstoque;