import Navbar from "~/layout/Navbar";
import banner from '../images/banner.png';
import Card from "~/layout/Card";
import CatalogosData from "../data/catalogos";
import Footer from "~/layout/Footer";

export function Catalogo(){
    return(
        <>
            <Navbar />
            <header>
                <div>
                    <h2 className="text-7xl text-center text-white! p-15">Catálogo de Productos</h2>
                    <div className="carrusel">
                        <img src={banner} alt="" />
                    </div>
                    <div>
                        <h3 className="text-5xl text-center text-white! p-10">Nuestros Productos</h3>
                        <p className="text-2xl text-center text-white! p-5">Aquí encontrarás una variedad de productos tecnológicos de alta calidad para satisfacer todas tus necesidades. Desde dispositivos móviles hasta accesorios innovadores, nuestro catálogo está diseñado para ofrecerte lo mejor en tecnología. Explora nuestras categorías y descubre las últimas tendencias y novedades en el mundo tecnológico. ¡Encuentra el producto perfecto para ti hoy mismo!</p>
                    </div>
                    <div className="catalogos-container w-1/2 mx-auto">
                        {CatalogosData.map((catalogo: any, index: any) => (
                            <Card
                                key={index}
                                title={catalogo.title}
                                img={catalogo.img}
                                description={catalogo.description}
                            />
                        ))}
                    </div>
                </div>
            </header>

            <Footer />
        </>
    )
}