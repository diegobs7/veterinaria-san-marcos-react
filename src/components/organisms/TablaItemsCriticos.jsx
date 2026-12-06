import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Badge from '../atoms/Badge';
import Enlace from '../atoms/Enlace';

function TablaItemsCriticos(props) {
    return (
        <div className="card border-0 shadow-sm rounded-4 bg-white p-3 p-sm-4">
            <Subtitulo nivel="h3" texto="Ítems críticos (cupos limitados / sin rotación)" clasesExtras="h5 fw-bold mb-2" />
            <Parrafo clasesExtras="text-muted small mb-3">
                Servicios de {props.duracionCriticaMin} min o más, que ocupan el box por más tiempo,
                o servicios sin citas en el período.
            </Parrafo>
            {props.filas.length === 0 ? (
                <Parrafo clasesExtras="text-muted mb-0">No hay ítems críticos en este período.</Parrafo>
            ) : (
                <div className="table-responsive">
                    <table className="table table-sm align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="d-none d-sm-table-cell">Código</th>
                                <th>Servicio</th>
                                <th className="d-none d-sm-table-cell">Duración</th>
                                <th>Citas</th>
                                <th className="text-end">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.filas.map((s) => (
                                <tr key={s.id}>
                                    <td className="d-none d-sm-table-cell text-secondary fw-semibold">#{s.codigo || s.id}</td>
                                    <td>
                                        {s.titulo}
                                        <span className="d-block d-sm-none small text-muted">{s.duracion}</span>
                                    </td>
                                    <td className="d-none d-sm-table-cell">{s.duracion}</td>
                                    <td>
                                        <Badge variante={s.solicitudes === 0 ? 'warning' : 'info'} texto={`${s.solicitudes} citas`} />
                                    </td>
                                    <td className="text-end">
                                        <Enlace to={`/admin/servicios/${s.id}/editar`} texto="Revisar" clasesExtras="btn btn-sm btn-outline-secondary" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default TablaItemsCriticos;