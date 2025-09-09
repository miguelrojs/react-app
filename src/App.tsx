import Titulo from "./titulo";
import Card from "./components/Card";
import { CardBody } from "./components/CardBody"; // 
function App() {
  return (
    <>
      <Titulo />
      <Card />
      <CardBody title="Componente suelto" text="Este CardBody está fuera del Card" />
    </>
  );
}

export default App;
