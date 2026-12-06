import { useEffect, useState } from 'react';
import TemplateAdmin from '../../components/templates/TemplateAdmin';
import Subtitulo from '../../components/atoms/Subtitulo';
import Parrafo from '../../components/atoms/Parrafo';
import Enlace from '../../components/atoms/Enlace';
import EtiquetaEspecie from '../../components/atoms/EtiquetaEspecie';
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
            <Subtitulo texto="Mascotas y salud" clasesExtras="h4 mb-3" />
            <AvisoVacunas
                avisos={avisos}
                mostrarDueno
                rutaHistorial={(mascotaId) => `/admin/mascotas/${mascotaId}/historial`}
            />

            {cargando && <Parrafo clasesExtras="text-muted">Cargando mascotas...</Parrafo>}
            {error && <Parrafo clasesExtras="text-danger fw-bold">{error}</Parrafo>}
            {!cargando && !error && mascotas.length === 0 && (
                <Parrafo clasesExtras="text-secondary">No hay mascotas registradas.</Parrafo>
            )}

            {mascotas.length > 0 && (
                <div className="table-responsive">
                    <table className="table align-middle">
                        <thead>
                            <tr>
                                <th scope="col">Mascota</th>
                                <th scope="col">Especie</th>
                                <th scope="col">Raza</th>
                                <th scope="col">Dueño (n.º)</th>
                                <th scope="col"><span className="visually-hidden">Acciones</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {mascotas.map((m) => (
                                <tr key={m.id}>
                                    <td className="fw-bold">{m.nombre}</td>
                                    <td><EtiquetaEspecie especie={m.especie} /></td>
                                    <td>{m.raza || 'No especificada'}</td>
                                    <td>{m.duenoId}</td>
                                    <td className="text-end">
                                        <Enlace to={`/admin/mascotas/${m.id}/historial`} texto="Historial clínico" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </TemplateAdmin>
    );
}

export default AdminMascotas;
