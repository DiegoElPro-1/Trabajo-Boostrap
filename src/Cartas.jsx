function Cartas () {
    return (
        <div className="container">
            <div className="card" style={{ width: '200px'}}>
                <img src="https://placeholdpicsum.dev/photo/600/400" className="card-img-top"/>
                <div className="card-body">
                    <h4 className="card-title">Ejemplo Tarjeta Boostrap</h4>
                    <p className="card-text">Ejemplo de tarjeta</p>
                    <button className="btn btn-primary">Ver más</button>
                </div>
            </div>
        </div>
    )
}
export default Cartas;