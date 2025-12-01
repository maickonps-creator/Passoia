//Aqui importamos os Arquivos do Index
import Header from "./components/Header";
import Banner from "./components/Banner";
import Dicas from "./components/Dicas";
import Lancamentos from "./components/Lancamentos";
import Novidades from "./components/Novidades";

//ARQUIVO PRINCIPAL
function App(){
  return(
    <>
    <Header/>
    <Banner/>
    <Dicas/>
    <Lancamentos/>
    <Novidades/>
    </>
  )
}

export default App