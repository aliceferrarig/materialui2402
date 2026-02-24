import {
  Container,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Switch,
  Typography,
  Paper,
  Divider,
} from "@mui/material";

function FormPreferencias() {
  function exibirAvisoSeguranca(ligado) {
    let mensagem = "";
    if (ligado === true) {
      mensagem = "A autenticação em duas etapas está ativa.";
    } else {
      mensagem = "Seu sistema está vulnerável.";
    }
    return mensagem;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          background: "linear-gradient(135deg, #ffffff 0%, #f4f6f9 100%)",
        }}
      >
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
          Configurações de Conta
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <FormGroup sx={{ gap: 1 }}>
          <FormControlLabel
            control={
              <Checkbox
                defaultChecked
                sx={{
                  "&.Mui-checked": {
                    color: "primary.main",
                  },
                }}
              />
            }
            label="Receber notificações por e-mail"
          />

          <FormControlLabel
            control={
              <Switch
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "primary.main",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "primary.main",
                  },
                }}
              />
            }
            label="Modo Noturno"
          />
        </FormGroup>

        <Typography
          variant="body2"
          sx={{
            mt: 4,
            p: 2,
            borderRadius: 2,
            fontWeight: 500,
            backgroundColor: "#fff3f3",
            color: "error.main",
          }}
        >
          {exibirAvisoSeguranca(false)}
        </Typography>
      </Paper>
    </Container>
  );
}

export default FormPreferencias;
