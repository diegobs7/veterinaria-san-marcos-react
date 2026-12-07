import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import TarjetaMascota from '../molecules/TarjetaMascota';
import CamposMascota from './CamposMascota';

function ListaMascotasPerfil(props) {
    return (
        <section className="p-4 border rounded shadow-sm bg-light mt-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <Subtitulo 
                    nivel="h2" 
                    texto="Mis mascotas registradas" 
                    clasesExtras="h4 text-primary m-0" 
                />
                <Boton
                    tipoBoton="button"
                    texto={props.mostrarFormulario ? "Cancelar" : "Agregar mascota"}
                    variante={props.mostrarFormulario ? "secondary" : "outline-primary"}
                    clasesExtras="btn-sm fw-bold"
                    onClick={props.onAlternarFormulario}
                />
            </div>

            {props.mensajeMascota && (
                <Parrafo clasesExtras={`${props.mensajeMascotaEsError ? "text-danger" : "text-success"} fw-bold text-center mb-3`}>
                    {props.mensajeMascota}
                </Parrafo>
            )}

            {props.mostrarFormulario && (
                <form 
                    className="p-4 border rounded bg-white mb-4" 
                    noValidate 
                    onSubmit={props.manejarSubmitMascota}
                >
                    <Subtitulo 
                        nivel="h3" 
                        texto="Registrar nueva mascota" 
                        clasesExtras="h5 text-primary mb-3" 
                    />

                    <CamposMascota
                        valores={props.valoresMascota}
                        errores={props.erroresMascota}
                        onCambio={props.onCambioMascota}
                    />

                    <div className="d-grid col-12 col-md-4 mx-auto mt-3">
                        <Boton tipoBoton="submit" texto="Guardar mascota" variante="primary" />
                    </div>
                </form>
            )}

            {!props.mascotas || props.mascotas.length === 0 ? (
                <Parrafo clasesExtras="text-secondary mb-0">
                    No tienes mascotas registradas actualmente.
                </Parrafo>
            ) : (
                <Row className="g-3">
                    {props.mascotas.map((mascota) => (
                        <Col xs={12} md={6} key={mascota.id}>
                            <TarjetaMascota mascota={mascota} />
                        </Col>
                    ))}
                </Row>
            )}
        </section>
    );
}

export default ListaMascotasPerfil;