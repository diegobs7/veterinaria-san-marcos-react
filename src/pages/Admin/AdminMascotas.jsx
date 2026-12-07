import { useEffect, useState } from 'react';
import TemplateAdmin from '../../components/templates/TemplateAdmin';
import EncabezadoAdmin from '../../components/molecules/EncabezadoAdmin';
import Parrafo from '../../components/atoms/Parrafo';
import Enlace from '../../components/atoms/Enlace';
import EtiquetaEspecie from '../../components/atoms/EtiquetaEspecie';
import Alerta from '../../components/molecules/Alerta';
import AvisoVacunas from '../../components/molecules/AvisoVacunas';
import { listarMascotas } from '../../services/mascotaService';
import { useVacunasPorVencer } from '../../Hooks/useVacunasPorVencer';
import { useTituloPagina } from '../../Hooks/useTituloPagina';

function AdminMascotas() {
    useTituloPagina('Mascotas y salud');
    const avisos = useVacunasPorVencer(30);
    const [mascotas, setMascotas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        listarMascotas()
            .then(setMascotas)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    return (
        <TemplateAdmin>
            <EncabezadoAdmin
                titulo="Mascotas y salud"
                descripcion="Mascotas registradas por los dueños. Desde el historial clínico se registran consultas y vacunas."
            />
            <AvisoVacunas
                avisos={avisos}
                mostrarDueno
                rutaHistorial={(mascotaId) => `/admin/mascotas/${mascotaId}/historial`}
            />

            {error && (
                <Alerta variante="danger" titulo="No se pudieron cargar las mascotas." texto={error} clasesExtras="mb-3" />
            )}
            {cargando && <Parrafo clasesExtras="text-muted">Cargando mascotas...</Parrafo>}
            {!cargando && !error && mascotas.length === 0 && (
                <Parrafo clasesExtras="text-secondary">No hay mascotas registradas.</Parrafo>
            )}

            {mascotas.length > 0 && (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th scope="col">Mascota</th>
                                    <th scope="col" className="d-none d-sm-table-cell">Especie</th>
                                    <th scope="col" className="d-none d-md-table-cell">Raza</th>
                                    <th scope="col">Dueño</th>
                                    <th scope="col"><span className="visually-hidden">Acciones</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {mascotas.map((m) => (
                                    <tr key={m.id}>
                                        <td className="fw-bold">
                                            {m.nombre}
                                            <div className="d-sm-none"><EtiquetaEspecie especie={m.especie} /></div>
                                        </td>
                                        <td className="d-none d-sm-table-cell"><EtiquetaEspecie especie={m.especie} /></td>
                                        <td className="d-none d-md-table-cell">{m.raza || 'No especificada'}</td>
                                        <td>
                                            <div className="fw-bold">{m.duenoNombre || `Dueño n.º ${m.duenoId}`}</div>
                                            <div className="small text-muted">{m.duenoTelefono || 'Sin teléfono'}</div>
                                            <div className="small text-muted text-break">{m.duenoCorreo}</div>
                                        </td>
                                        <td className="text-end text-nowrap">
                                            <Enlace to={`/admin/mascotas/${m.id}/historial`} texto="Historial" />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </TemplateAdmin>
    );
}

export default AdminMascotas;
