const Navbar = () => {
    return(
        <nav>
            <div className="navbar-container">
                <div className="p-5 w-1/3">
                <span className="text-2xl font-bold uppercase">
                    Tech Service Logo
                </span>
                </div>
                <div className="p-4 w-2/3">
                <div className="navbar-col">
                    <div className="navbar-item">
                    <a href="/">Inicio</a>
                </div>
                <div className="navbar-item">
                    <a href="/catalogo">Catálogo</a>
                </div>
                {/* <div className="navbar-item">
                    <a href="/produtos">Producto</a>
                </div> */}
                <div className="navbar-item">
                    <a href="/contacto">Contacto</a>
                </div>
                </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;