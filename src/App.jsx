import Formcadastro from "./Components/Formcadastro";
import FormConfiguracoes from "./Components/FormConfiguracoes";
import FormPreferencias from "./Components/FormPreferencias";
import Quantidade from "./Components/Quantidade";
import CadastrodeProdutos from "./Components/CadastrodeProdutos";
function App() {
  return (
    <>
      <Formcadastro />
      <Quantidade />
      <FormPreferencias />
      <FormConfiguracoes />
      <CadastrodeProdutos />
    </>
  );
}

export default App;
