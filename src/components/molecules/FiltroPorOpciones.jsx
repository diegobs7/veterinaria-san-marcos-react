import Boton from '../atoms/Boton';
import { TODAS } from '../../utils/filtros';

// Botones para filtrar un listado: "Todas" y una opción por cada valor, con su cantidad
function FiltroPorOpciones(props) {
    const opciones = [{ valor: TODAS, texto: 'Todas', cantidad: props.total }, ...props.opciones];

    return (
        <div className="d-flex flex-wrap gap-2 mb-3" role="group" aria-label={props.etiqueta}>
            {opciones.map((opcion) => (
                <Boton
                    key={opcion.valor}
                    tipoBoton="button"
                    variante={props.valor === opcion.valor ? 'primary text-white' : 'outline-secondary'}
                    texto={`${opcion.texto} (${opcion.cantidad})`}
                    onClick={() => props.onCambiar(opcion.valor)}
                    clasesExtras="btn-sm"
                />
            ))}
        </div>
    );
}

export default FiltroPorOpciones;
