//HOOKS= funções especiais do react
//useState= controla os estados de algo na interface
import { useState } from "react";

//IMPORT DAS IMAGENS
import vermelho from "../../assets/vermelho.png";
import azul from "../../assets/azul.png";
import marrom from "../../assets/marrom.png";
import nude from "../../assets/nude.png";
import botao_azul from "../../assets/botao_azul.png";
import botao_vermelho from "../../assets/botao_vermelho.png";
import botao_marrom from "../../assets/botao_marrom.png";
import botao_nude from "../../assets/botao_nude.png";

function Lancamentos(){
    //Lógica deve ficar antes do "return"

    //COR= é a variável inicial;
    //SETCOR= é a função atualizadora
    const [cor, setCor] = useState(vermelho);

    return(
        <section>
            <h2>APROVEITE OS LANÇAMENTOS</h2>
            <img src={cor} alt="Modelo usando o batom"/>

            <button onClick={()=>setCor(azul)}><img src={botao_azul} alt=""/></button>
            <button onClick={()=>setCor(marrom)}><img src={botao_marrom} alt=""/></button>
            <button onClick={()=>setCor(nude)}><img src={botao_nude} alt=""/></button>
            <button onClick={()=>setCor(vermelho)}><img src={botao_vermelho} alt=""/></button>
        </section>
    )
}

export default Lancamentos;