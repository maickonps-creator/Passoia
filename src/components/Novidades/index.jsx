import "./novidades.scss";
import banner_final from "../../assets/Banner_final.png"

function Novidades(){
    return(
        <section>
            <h2>NOVIDADES PARA VOCÊ</h2>
            <img src={banner_final} alt="Imagem do Banner final" />
        </section>
    )
}

export default Novidades