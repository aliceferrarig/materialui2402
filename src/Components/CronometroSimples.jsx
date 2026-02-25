import React from 'react';
import { Box, Typography, Button, Paper, Container } from '@mui/material';

function CronometroSimples() {
  const [segundos, setSegundos] = React.useState(0);

  React.useEffect(function() {
    const intervalo = setInterval(function() {
      setSegundos(function(valorAnterior) {
        return valorAnterior + 1;
      });
    }, 1000);

    return function() {
      clearInterval(intervalo);
    };
  }, []);

  function resetarTempo() {
    setSegundos(0);
  }

  return (
    <Container
      maxWidth="xs"
      sx={{
        mt: 8,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          textAlign: 'center',
          borderRadius: 4,
          background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            color: "#1b5e20",
          }}
        >
          Tempo de Sessão
        </Typography>

        <Box sx={{ my: 3 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 'bold',
              color: "#2e7d32",
            }}
          >
            {segundos}s
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{
            mb: 3,
            color: "#33691e",
          }}
        >
          O useEffect está contando os segundos automaticamente.
        </Typography>

        <Button
          variant="contained"
          onClick={resetarTempo}
          sx={{
            backgroundColor: "#66bb6a",
            fontWeight: "bold",
            borderRadius: 3,
            "&:hover": {
              backgroundColor: "#43a047",
            },
          }}
        >
          Zerar Cronômetro
        </Button>
      </Paper>
    </Container>
  );
}

export default CronometroSimples;