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

import { categoriasDisponiveis } from "../Dados/data";
import { produtosIniciais } from "../Dados/dadosProdutos";

function CadastrodeProdutos() {
  const [nome, setNome] = React.useState("");
  const [categoria, setCategoria] = React.useState("");
  const [listaProdutos, setListaProdutos] = React.useState(produtosIniciais);

  function mudarNome(event) {
    setNome(event.target.value);
  }

  function mudarCategoria(event) {
    setCategoria(event.target.value);
  }

  function adicionarProduto() {
    const novoItem = {
      id: Math.random(),
      nome: nome,
      categoria: categoria,
    };

    setListaProdutos([...listaProdutos, novoItem]);

    setNome("");
    setCategoria("");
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
        {/* FORMULÁRIO */}
        <Grid item xs={12} md={5}>
          <Paper
            elevation={6}
            sx={{
              p: 4,
              borderRadius: 4,
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 3 }}
            >
              Cadastrar Novo Produto
            </Typography>

            <Stack spacing={3}>
              <TextField
                label="Nome do Produto"
                value={nome}
                onChange={mudarNome}
                fullWidth
              />

              <FormControl fullWidth>
                <InputLabel>Categoria</InputLabel>
                <Select
                  value={categoria}
                  onChange={mudarCategoria}
                  label="Categoria"
                >
                  {categoriasDisponiveis.map(function (cat) {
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
                onClick={adicionarProduto}
                disabled={nome === "" || categoria === ""}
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

        {/* LISTA */}
        <Grid item xs={12} md={6}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", mb: 2 }}
          >
            Produtos no Sistema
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
              {listaProdutos.map(function (prod) {
                return (
                  <React.Fragment key={prod.id}>
                    <ListItem>
                      <ListItemText
                        primary={
                          <Typography fontWeight={600}>
                            {prod.nome}
                          </Typography>
                        }
                        secondary={
                          "Categoria: " + prod.categoria
                        }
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

export default CadastrodeProdutos;