const SectionInicio = () => {
    return(
        <section className="section-inicio">
          <div className="section-inicio-informacion">
            <div className="flex flex-wrap section-inicio-descripcion">
              <img className="w-1/3" src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="" width={400} />
              <div className="w-2/3">
                <h2 className="text-2xl">¿Quienes somos?</h2>
              <p className="text-lg w-full">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius amet laudantium impedit sint perferendis voluptates! Quos aliquam, maxime facere consectetur reiciendis quod aspernatur atque, pariatur magnam vero modi velit itaque.</p>
              </div>
            </div>
            <div className="section-inicio-catalogos">
              <h2 className="text-2xl text-center mb-7">Catálogo</h2>
              <div className="flex flex-row">
                <div className="card-catalogo">
                  <img className="img-catalogo" src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="" width={400} />
                  <h3>Servicio 1</h3>
                  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. In optio beatae consequuntur repellendus nam culpa perferendis odit corrupti sapiente sint labore, eos vel quo enim voluptate doloribus cumque sunt at.</p>
                </div>
                <div className="card-catalogo">
                  <img className="img-catalogo" src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="" width={400} />
                  <h3>Servicio 2</h3>
                  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. In optio beatae consequuntur repellendus nam culpa perferendis odit corrupti sapiente sint labore, eos vel quo enim voluptate doloribus cumque sunt at.</p>
                </div>
                <div className="card-catalogo">
                  <img className="img-catalogo" src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="" width={400} />
                  <h3>Servicio 3</h3>
                  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. In optio beatae consequuntur repellendus nam culpa perferendis odit corrupti sapiente sint labore, eos vel quo enim voluptate doloribus cumque sunt at.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
    )
}

export default SectionInicio;