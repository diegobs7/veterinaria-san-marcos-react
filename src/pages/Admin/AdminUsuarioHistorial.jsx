import { useParams } from 'react-router-dom';
import TemplateAdmin from '../../components/templates/TemplateAdmin';
import EncabezadoAdmin from '../../components/molecules/EncabezadoAdmin';
import DatoResumen from '../../components/molecules/DatoResumen';
import Badge from '../../components/atoms/Badge';
import Enlace from '../../components/atoms/Enlace';
import Parrafo from '../../components/atoms/Parrafo';
import { useTituloPagina } from '../../Hooks/useTituloPagina';
import { buscarUsuarioPorId, nombreCompleto, tipoDeUsuario } from '../../services/usuarioService';
import { listarCitas } from '../../services/citasService';
import { useState, useEffect } from 'react';

const VARIANTES_ESTADO = {
    confirmada: 'success',
    cancelada: 'danger',
    pendiente: 'warning',
    completada: 'primary',
};

function AdminUsuarioHistorial() {
    const { id } = useParams();
    const [usuario, setUsuario] = useState(null);
    const [citas, setCitas] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        setCargando(true);
        // El backend entrega solo las citas de este usuario (GET /citas?usuarioId=..., solo administrador)
        Promise.all([
            buscarUsuarioPorId(id).catch(() => null),
            listarCitas({ usuarioId: id }).catch(() => []),
        ])
            .then(([usuarioEncontrado, citasDelUsuario]) => {
                setUsuario(usuarioEncontrado);
                setCitas(citasDelUsuario);
            })
            .finally(() => setCargando(false));
    }, [id]);

    useTituloPagina(usuario ? `Historial de ${nombreCompleto(usuario)}` : 'Historial de usuario');

    if (cargando) {
        return (
            <TemplateAdmin>
                <Parrafo clasesExtras="text-muted text-center py-5">Cargando usuario...</Parrafo>
            </TemplateAdmin>
        );
    }

    if (!usuario) {
        return (
            <TemplateAdmin>
                <Parrafo clasesExtras="mb-3">Usuario no encontrado.</Parrafo>
                <Enlace to="/admin/usuarios/listado" texto="← Volver a usuarios" />
            </TemplateAdmin>
        );
    }

    return (
        <TemplateAdmin>
            <EncabezadoAdmin
                titulo={`Historial de solicitudes: ${nombreCompleto(usuario)}`}
                descripcion="Registro histórico de todas las citas y atenciones solicitadas por este usuario."
            />

            <div className="card border-0 shadow-sm rounded-4 bg-white p-3 mb-4">
                <div className="row">
                    <div className="col-12 col-md-4">
                        <DatoResumen etiqueta="Correo:" valor={usuario.correo} />
                    </div>
                    <div className="col-12 col-md-4">
                        <DatoResumen etiqueta="RUT:" valor={usuario.rut || 'No registrado'} />
                    </div>
                    <div className="col-12 col-md-4">
                        <DatoResumen etiqueta="Rol:" valor={tipoDeUsuario(usuario)} />
                    </div>
                </div>
            </div>

            {citas.length === 0 ? (
                <div className="alert alert-light border text-center py-4 rounded-4 shadow-sm">
                    <Parrafo clasesExtras="text-muted">Este usuario aún no registra solicitudes ni citas médicas.</Parrafo>
                </div>
            ) : (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white mb-4">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="py-3 px-3">Código</th>
                                    <th className="py-3">Mascota</th>
                                    <th className="py-3">Servicio</th>
                                    <th className="py-3">Fecha y Hora</th>
                                    <th className="py-3">Estado</th>
                                    <th className="py-3 px-3 text-end">Comprobante</th>
                                </tr>
                            </thead>
                            <tbody>
                                {citas.map((cita) => {
                                    const estado = cita.estado || 'Pendiente';
                                    const variante = VARIANTES_ESTADO[estado.toLowerCase()] || 'warning';
                                    return (
                                        <tr key={cita.id}>
                                            <td className="px-3 fw-semibold text-secondary">{cita.codigo || `#${cita.id}`}</td>
                                            <td>{cita.mascota} ({cita.especie})</td>
                                            <td className="fw-medium text-primary">{cita.servicio}</td>
                                            <td>{cita.fecha} - {cita.hora}</td>
                                            <td>
                                                <Badge variante={variante} texto={estado} />
                                            </td>
                                            <td className="px-3 text-end">
                                                <Enlace
                                                    to={`/admin/solicitudes/${cita.id}`}
                                                    texto="Ver ficha"
                                                    clasesExtras="btn btn-sm btn-outline-primary"
                                                />
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <Enlace to="/admin/usuarios/listado" texto="← Volver al listado de usuarios" clasesExtras="btn btn-outline-secondary btn-sm" />
        </TemplateAdmin>
    );
}

export default AdminUsuarioHistorial;
