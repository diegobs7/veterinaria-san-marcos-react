import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Badge from '../atoms/Badge';
import Enlace from '../atoms/Enlace';

// 2026-12-07 -> 07-12
function diaYMes(fecha) {
    return `${fecha.slice(8, 10)}-${fecha.slice(5, 7)}`;
}

function TablaItemsCriticos(props) {
    const datos = props.datos;

    return (
        <div className="card border-0 shadow-sm rounded-4 bg-white p-3 p-sm-4">
            <Subtitulo nivel="h3" texto="Ítems críticos (agenda de los próximos días)" clasesExtras="h5 fw-bold mb-2" />

            {!datos ? (
                <Parrafo clasesExtras="text-muted mb-0">Cargando agenda...</Parrafo>
            ) : (
                <>
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                        <Badge
                            variante={datos.disponibilidadReducida ? 'danger' : 'success'}
                            texto={datos.disponibilidadReducida ? 'Disponibilidad reducida' : 'Disponibilidad normal'}
                            clasesExtras="px-2 py-1"
                        />
                        <span className="fw-semibold">
                            {datos.bloquesLibres} de {datos.bloquesTotales} horarios libres ({datos.porcentajeLibres} %)
                        </span>
                    </div>
                    <Parrafo clasesExtras="text-muted small mb-3">
                        Del {diaYMes(datos.desde)} al {diaYMes(datos.hasta)}. Se considera reducida cuando queda un{' '}
                        {datos.umbralLibresPct} % o menos de horarios libres. Los servicios son los que más citas
                        activas (pendientes o confirmadas) tienen en esos días.
                    </Parrafo>

                    <div className="d-flex flex-wrap gap-2 mb-3">
                        {datos.porDia.map((dia) => (
                            <span key={dia.fecha} className="badge bg-light text-secondary border fw-normal">
                                {diaYMes(dia.fecha)}: {dia.libres} libres
                            </span>
                        ))}
                    </div>

                    {datos.servicios.length === 0 ? (
                        <Parrafo clasesExtras="text-muted mb-0">No hay citas activas en estos días.</Parrafo>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-sm align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>Servicio</th>
                                        <th>Citas activas</th>
                                        <th className="text-end">Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {datos.servicios.map((s) => (
                                        <tr key={s.servicioId}>
                                            <td>{s.servicio}</td>
                                            <td>
                                                <Badge variante="info" texto={`${s.citasActivas} ${s.citasActivas === 1 ? 'cita' : 'citas'}`} />
                                            </td>
                                            <td className="text-end">
                                                <Enlace
                                                    to={`/admin/servicios/${s.servicioId}/editar`}
                                                    texto="Revisar"
                                                    clasesExtras="btn btn-sm btn-outline-secondary"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default TablaItemsCriticos;