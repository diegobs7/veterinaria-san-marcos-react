import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Badge from '../atoms/Badge';

function TablaDemandaServicios(props) {
    return (
        <div className="card border-0 shadow-sm rounded-4 bg-white p-4 h-100">
            <Subtitulo nivel="h3" texto="Demanda por servicio" clasesExtras="h5 fw-bold mb-3" />
            {props.filas === null ? (
                <Parrafo clasesExtras="text-muted mb-0">Sin datos disponibles por ahora.</Parrafo>
            ) : props.filas.length === 0 ? (
                <Parrafo clasesExtras="text-muted mb-0">No hay citas en este período.</Parrafo>
            ) : (
                <div className="table-responsive">
                    <table className="table table-sm align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>Servicio</th>
                                <th>Categoría</th>
                                <th className="text-end">Citas</th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.filas.map((fila) => (
                                <tr key={fila.servicioId}>
                                    <td className="fw-medium">{fila.servicio}</td>
                                    <td><Badge variante="secondary" texto={fila.categoria} /></td>
                                    <td className="text-end fw-bold">{fila.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default TablaDemandaServicios;