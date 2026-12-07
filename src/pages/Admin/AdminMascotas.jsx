import { useEffect, useState } from 'react';
import TemplateAdmin from '../../components/templates/TemplateAdmin';
import EncabezadoAdmin from '../../components/molecules/EncabezadoAdmin';
import Parrafo from '../../components/atoms/Parrafo';
import Enlace from '../../components/atoms/Enlace';
import EtiquetaEspecie from '../../components/atoms/EtiquetaEspecie';
import Alerta from '../../components/molecules/Alerta';
import AvisoVacunas from '../../components/molecules/AvisoVacunas';
import FiltroPorOpciones from '../../components/molecules/FiltroPorOpciones';
import BarraBusqueda from '../../components/molecules/BarraBusqueda';
import { listarMascotas } from '../../services/mascotaService';
import { useVacunasPorVencer } from '../../Hooks/useVacunasPorVencer';
import { useTituloPagina } from '../../Hooks/useTituloPagina';
import { TODAS, aplicarFiltro, buscarPorTexto, capitalizar } from '../../utils/filtros';

function AdminMascotas() {
    useTituloPagina('Mascotas y salud');
    const avisos = useVacunasPorVencer(30);
    const [mascotas, setMascotas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [especie, setEspecie] = useState(TODAS);
    const [busqueda, setBusqueda] = useState('');

    useEffect(() => {
        listarMascotas()
            .then(setMascotas)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    const porEspecie = aplicarFiltro(mascotas, (m) => m.especie, especie, capitalizar);
    const visibles = buscarPorTexto(porEspecie.filtrados, (m) => [m.nombre, m.duenoNombre], busqueda);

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
                <BarraBusqueda
                    id="buscar-mascota"
                    etiqueta="Buscar por nombre de la mascota o del dueño"
                    placeholder="Buscar por mascota o dueño"
                    valor={busqueda}
                    onCambiar={setBusqueda}
                />
            )}

            {mascotas.length > 0 && (
                <FiltroPorOpciones
                    etiqueta="Filtrar por especie"
                    opciones={porEspecie.opciones}
                    valor={porEspecie.activo}
                    total={mascotas.length}
                    onCambiar={setEspecie}
                />
            )}

            {mascotas.length > 0 && visibles.length === 0 && (
                <Parrafo clasesExtras="text-secondary">No hay mascotas que coincidan con la búsqueda.</Parrafo>
            )}

            {visibles.length > 0 && (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th scope="col" className="ps-3 ps-md-4">Mascota</th>
                                    <th scope="col">Dueño</th>
                                    <th scope="col" className="pe-3 pe-md-4"><span className="visually-hidden">Acciones</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {visibles.map((m) => (
                                    <tr key={m.id}>
                                        <td className="ps-3 ps-md-4">
                                            <div className="fw-bold">{m.nombre}</div>
                                            <div className="d-flex flex-wrap align-items-center gap-2 mt-1">
                                                <EtiquetaEspecie especie={m.especie} />
                                                <span className="small text-muted">{m.raza || 'Raza no especificada'}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="fw-bold">{m.duenoNombre || `Dueño n.º ${m.duenoId}`}</div>
                                            <div className="small text-muted">{m.duenoTelefono || 'Sin teléfono'}</div>
                                            <div className="small text-muted text-break">{m.duenoCorreo}</div>
                                        </td>
                                        <td className="text-end text-nowrap pe-3 pe-md-4">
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
