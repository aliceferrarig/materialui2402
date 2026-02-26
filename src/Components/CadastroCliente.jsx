import React from "react";
import {
  Container,
  Typography,
  TextField,
  Stack,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Grid,
} from "@mui/material";

import Swal from "sweetalert2";

import { estadosDisponiveis } from "../Dados/datacliente";
import { clientesIniciais } from "../Dados/dadosCliente";

function CadastroCliente() {
  const [nome, setNome] = React.useState("");
  const [Estado, setestado] = React.useState("");
  const [listaClientes, setListaCliente] = React.useState(clientesIniciais);

  function mudarNome(event) {
    setNome(event.target.value);
  }

  function mudarestado(event) {
    setestado(event.target.value);
  }

  function adicionarCliente() {
    const novoCliente = {
      id: Date.now(),
      nome: nome,
      Estado: Estado,
    };

    setListaCliente([...listaClientes, novoCliente]);

    Swal.fire({
      title: "Cliente cadastrado!",
      text: "Cliente cadastrado com sucesso!",
      icon: "success",
      confirmButtonColor: "#ec407a",
      confirmButtonText: "OK",
    });

    setNome("");
    setestado("");
  }

  return (
    <Container
      maxWidth="lg"
      sx={{
        mt: 8,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Grid
        container
        spacing={6}
        justifyContent="center"
        alignItems="flex-start"
        sx={{ maxWidth: 1100 }}
      >
        <Grid item xs={12} md={5}>
          <Paper
            elevation={6}
            sx={{
              p: 4,
              borderRadius: 4,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 3 }}>
              Cadastrar um novo cliente
            </Typography>

            <Stack spacing={3}>
              <TextField
                label="Nome do Cliente"
                value={nome}
                onChange={mudarNome}
                fullWidth
              />

              <FormControl fullWidth>
                <InputLabel>Estado</InputLabel>
                <Select
                  value={Estado}
                  onChange={mudarestado}
                  label="Estado"
                >
                  {estadosDisponiveis.map(function (cat) {
                    return (
                      <MenuItem key={cat.id} value={cat.nome}>
                        {cat.nome}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>

              <Button
                variant="contained"
                size="large"
                onClick={adicionarCliente}
                disabled={nome === "" || Estado === ""}
                sx={{
                  py: 1.6,
                  borderRadius: 3,
                  fontWeight: "bold",
                  textTransform: "none",
                  backgroundColor: "#ec407a",
                  "&:hover": {
                    backgroundColor: "#d81b60",
                  },
                  "&.Mui-disabled": {
                    backgroundColor: "#f8bbd0",
                    color: "#fff",
                  },
                }}
              >
                Adicionar à Lista
              </Button>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            Clientes no Sistema
          </Typography>

          <Paper
            elevation={4}
            sx={{
              maxHeight: 450,
              overflow: "auto",
              borderRadius: 4,
            }}
          >
            <List>
              {listaClientes.map(function (prod) {
                return (
                  <React.Fragment key={prod.id}>
                    <ListItem>
                      <ListItemText
                        primary={
                          <Typography fontWeight={600}>
                            {prod.nome}
                          </Typography>
                        }
                        secondary={"Estado: " + prod.Estado}
                      />
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                );
              })}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default CadastroCliente;