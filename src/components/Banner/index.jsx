import "./banner.scss";
import banner from "../../assets/Banner.png";

function Banner(){
    return(
        <section>
            <img src={banner} alt="Imagem do Banner" />
        </section>
    )
}
export default Banner