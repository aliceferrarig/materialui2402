import {
  Container,
  TextField,
  Button,
  Stack,
  Typography,
  Paper,
} from "@mui/material";

function Formcadastro() {
  function validarEmail(email) {
    return email === "";
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          backdropFilter: "blur(10px)",
          background: "linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 100%)",
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          sx={{ mb: 4 }}
        >
          Cadastro de Usuário
        </Typography>

        <Stack spacing={3}>
          <TextField
            label="Nome Completo"
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
              },
            }}
          />

          <TextField
            label="E-mail"
            type="email"
            error={validarEmail("")}
            helperText="O e-mail é obrigatório"
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
              },
            }}
          />

          <Button
            variant="contained"
            size="large"
            fullWidth
            sx={{
              mt: 2,
              py: 1.5,
              borderRadius: 3,
              fontWeight: "bold",
              textTransform: "none",
              background: "linear-gradient(90deg, #1976d2, #42a5f5)",
              boxShadow: "0 4px 14px rgba(25,118,210,0.4)",
              transition: "0.3s",
              "&:hover": {
                background: "linear-gradient(90deg, #1565c0, #1e88e5)",
                boxShadow: "0 6px 20px rgba(25,118,210,0.6)",
              },
            }}
          >
            Finalizar Cadastro
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export default Formcadastro;
