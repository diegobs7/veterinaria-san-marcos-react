import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Badge from '../atoms/Badge';

// reporte === null: todavía no hay datos (cargando o con error)
function TarjetaPacientesNuevos(props) {
    return (
        <div className="card border-0 shadow-sm rounded-4 bg-white p-4 h-100">
            <Subtitulo nivel="h3" texto="Pacientes nuevos" clasesExtras="h5 fw-bold mb-3" />
            {props.reporte === null ? (
                <Parrafo clasesExtras="text-muted mb-0">Sin datos disponibles por ahora.</Parrafo>
            ) : (
                <>
                    <Subtitulo
                        nivel="h4"
                        texto={String(props.reporte.total)}
                        clasesExtras="display-6 fw-bold text-primary mb-1"
                    />
                    <Parrafo clasesExtras="text-muted small mb-3">mascotas registradas en el período</Parrafo>
                    {props.reporte.porEspecie.length === 0 ? (
                        <Parrafo clasesExtras="text-muted mb-0">No se registraron mascotas en este período.</Parrafo>
                    ) : (
                        <ul className="list-unstyled mb-0">
                            {props.reporte.porEspecie.map((fila) => (
                                <li key={fila.especie} className="d-flex justify-content-between align-items-center py-1">
                                    <Badge clasesExtras="text-capitalize" variante="secondary" texto={fila.especie} />
                                    <span className="fw-bold">{fila.total}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </div>
    );
}

export default TarjetaPacientesNuevos;