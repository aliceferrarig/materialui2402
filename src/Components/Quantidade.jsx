import { Button, Typography, Container, Stack, Paper } from "@mui/material";

function Quantidade() {
  const estoqueDisponivel = 0;

  function definirMensagem(quantidade) {
    let texto = "";
    if (quantidade > 0) {
      texto = "Produto em estoque";
    } else {
      texto = "Produto esgotado";
    }
    return texto;
  }

  function definirCorBotao(quantidade) {
    let cor = "";
    if (quantidade > 0) {
      cor = "primary";
    } else {
      cor = "error";
    }
    return cor;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          textAlign: "center",
          background: "linear-gradient(135deg, #ffffff 0%, #f0f4f8 100%)",
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
          Controle de Estoque
        </Typography>

        <Stack spacing={3} direction="column">
          <Typography
            variant="body1"
            sx={{
              fontSize: "1.1rem",
              fontWeight: 500,
              color: estoqueDisponivel > 0 ? "success.main" : "error.main",
            }}
          >
            Status atual: {definirMensagem(estoqueDisponivel)}
          </Typography>

          <Button
            variant="contained"
            color={definirCorBotao(estoqueDisponivel)}
            size="large"
            sx={{
              py: 1.5,
              borderRadius: 3,
              fontWeight: "bold",
              textTransform: "none",
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": {
                boxShadow: 6,
                transform: "translateY(-2px)",
              },
            }}
          >
            Solicitar Reposição
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export default Quantidade;
