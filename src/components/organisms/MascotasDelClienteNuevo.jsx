import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import CamposMascota from './CamposMascota';

function MascotasDelClienteNuevo(props) {
    return (
        <section className="card border-0 shadow-sm rounded-4 bg-white p-3 p-sm-4">
            <Subtitulo nivel="h3" texto={`Mascotas de ${props.dueno.nombre}`} clasesExtras="h5 text-primary mb-1" />
            <Parrafo clasesExtras="text-muted small mb-3">
                Cuenta creada con el correo {props.dueno.correo}.
            </Parrafo>

            {props.mascotas.length > 0 && (
                <ul className="list-group mb-4">
                    {props.mascotas.map((mascota) => (
                        <li className="list-group-item" key={mascota.id}>
                            <span className="fw-bold">{mascota.nombre}</span>{' '}
                            <span className="text-muted text-capitalize">({mascota.especie})</span>
                        </li>
                    ))}
                </ul>
            )}

            <form noValidate onSubmit={props.onEnviar}>
                <CamposMascota
                    valores={props.valores}
                    errores={props.errores}
                    onCambio={props.onCambio}
                />

                <div className="d-flex flex-column flex-sm-row justify-content-center gap-2 mt-3">
                    <Boton tipoBoton="submit" texto="Agregar mascota" variante="primary" deshabilitado={props.enviando} />
                    <Boton tipoBoton="button" texto="Terminar" variante="outline-secondary" onClick={props.onTerminar} />
                </div>
            </form>
        </section>
    );
}

export default MascotasDelClienteNuevo;
