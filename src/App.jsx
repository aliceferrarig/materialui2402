import Formcadastro from "./Components/Formcadastro";
import FormConfiguracoes from "./Components/FormConfiguracoes";
import FormPreferencias from "./Components/FormPreferencias";
import Quantidade from "./Components/Quantidade";
import CadastrodeProdutos from "./Components/CadastrodeProdutos";
import ExemploUseState from "./Components/ExemploUseState";
import ContadorEstoque from "./Components/ContadorEstoque";
import MonitorEstoque from "./Components/MonitorEstoque";
import CronometroSimples from "./Components/CronometroSimples";
function App() {
  return (
    <>
      <Formcadastro />
      <Quantidade />
      <FormPreferencias />
      <FormConfiguracoes />
      <CadastrodeProdutos />
      <ExemploUseState />
      <ContadorEstoque />
      <MonitorEstoque />
      <CronometroSimples />
    </>
  );
}

export default App;
