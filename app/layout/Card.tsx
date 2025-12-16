const Card = ({title, img, description }: any) => {
    return(
        <div className="catalogo-card">
            <img className="img-catalogo" src={img} alt={title} width={400} />
            <h3>{title}</h3>
            <div>
                {description}
            </div>
        </div>
    )
}

export default Card;