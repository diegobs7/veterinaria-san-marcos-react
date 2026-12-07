import Input from '../atoms/Input';

// Caja de texto para buscar dentro de un listado; la etiqueta queda oculta, solo la leen los lectores de pantalla
function BarraBusqueda(props) {
    return (
        <div className="mb-3" style={{ maxWidth: '420px' }}>
            <label className="visually-hidden" htmlFor={props.id}>{props.etiqueta}</label>
            <Input
                id={props.id}
                value={props.valor}
                onChange={(evento) => props.onCambiar(evento.target.value)}
                placeholder={props.placeholder}
                autoComplete="off"
            />
        </div>
    );
}

export default BarraBusqueda;
