import "./dicas.scss";
import Card_1 from "../../assets/Card_1.png"
import Card_2 from "../../assets/Card_2.png"
import Card_3 from "../../assets/Card_3.png"
import Card_4 from "../../assets/Card_4.png"

function Dicas(){
    return(
        <section>
            <h2>LOOKS E DICAS DE MAQUIAGEM</h2>
            <img src={Card_1} alt="Imagem 'Lábios'" />
            <img src={Card_2} alt="Imagem 'Olhos" />
            <img src={Card_3} alt="Imagem 'Rosto" />
            <img src={Card_4} alt="Imagem 'Tendência" />
        </section>
    )
}

export default Dicas