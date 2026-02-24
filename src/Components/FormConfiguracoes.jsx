import React from "react";
import {
  Container,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
  Typography,
  Divider,
} from "@mui/material";

function FormConfiguracoes() {
  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          background: "linear-gradient(135deg, #ffffff 0%, #eef2f7 100%)",
        }}
      >
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
          Configurações do Sistema
        </Typography>

        <Divider sx={{ mb: 4 }} />

        {/* Select */}
        <FormControl fullWidth sx={{ mb: 4 }}>
          <InputLabel>Departamento</InputLabel>
          <Select
            label="Departamento"
            value=""
            sx={{
              borderRadius: 3,
              "& .MuiOutlinedInput-notchedOutline": {
                borderRadius: 3,
              },
            }}
          >
            <MenuItem value={10}>Financeiro</MenuItem>
            <MenuItem value={20}>Vendas</MenuItem>
            <MenuItem value={30}>Estoque</MenuItem>
          </Select>
        </FormControl>

        {/* Radio Buttons */}
        <FormControl>
          <FormLabel
            sx={{
              mb: 2,
              fontWeight: 600,
            }}
          >
            Turno de Trabalho
          </FormLabel>

          <RadioGroup row>
            <FormControlLabel value="m" control={<Radio />} label="Manhã" />
            <FormControlLabel value="t" control={<Radio />} label="Tarde" />
            <FormControlLabel value="n" control={<Radio />} label="Noite" />
          </RadioGroup>
        </FormControl>
      </Paper>
    </Container>
  );
}

export default FormConfiguracoes;
