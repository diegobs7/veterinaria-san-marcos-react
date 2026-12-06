import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';

const TARJETAS = [
    { clave: 'total', titulo: 'Total solicitudes', color: 'text-primary' },
    { clave: 'pendientes', titulo: 'Pendientes', color: 'text-warning' },
    { clave: 'confirmadas', titulo: 'Confirmadas', color: 'text-success' },
    { clave: 'completadas', titulo: 'Completadas', color: 'text-info' },
    { clave: 'canceladas', titulo: 'Canceladas', color: 'text-danger' },
];

// Sin datos todavía (cargando o con error) se muestra un guion en vez de un 0 engañoso
function TarjetasEstadoReporte(props) {
    const valores = { total: props.total, ...props.porEstado };

    return (
        <div className="row g-3 mb-4">
            {TARJETAS.map((tarjeta) => (
                <div key={tarjeta.clave} className={`${tarjeta.clave === 'total' ? 'col-12' : 'col-6'} col-sm-6 col-lg`}> 
                    <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
                        <Parrafo clasesExtras="text-muted small text-uppercase fw-bold">{tarjeta.titulo}</Parrafo>
                        <Subtitulo
                            nivel="h3"
                            texto={String(valores[tarjeta.clave] ?? '—')}
                            clasesExtras={`h2 fw-bold ${tarjeta.color} m-0`}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TarjetasEstadoReporte;