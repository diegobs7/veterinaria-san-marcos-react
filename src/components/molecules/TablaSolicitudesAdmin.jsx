import Boton from '../atoms/Boton';
import Parrafo from '../atoms/Parrafo';
import Badge from '../atoms/Badge';
import Enlace from '../atoms/Enlace';

const VARIANTES_ESTADO = {
  confirmada: 'success',
  cancelada: 'danger',
  pendiente: 'warning',
  completada: 'primary',
};

// "Borrar" solo aparece si la página pasa onEliminar: el backend permite eliminar citas solo al administrador
// Bajo 992 px solo se ven Cliente y Acciones; el resto de los datos se muestra bajo el nombre del cliente
// Bajo 1200 px las acciones van en columna, con botones altos y separados para poder tocarlos con el dedo
function TablaSolicitudesAdmin(props) {
  const solicitudes = props.solicitudes || [];

  if (solicitudes.length === 0) {
    return (
      <div className="alert alert-light border text-center py-5 rounded-4 shadow-sm">
        <Parrafo clasesExtras="text-muted fs-6">
          No hay solicitudes en esta categoría.
        </Parrafo>
      </div>
    );
  }

  return (
    <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th className="py-3 px-3">Cliente</th>
              <th className="py-3 d-none d-lg-table-cell">Mascota</th>
              <th className="py-3 d-none d-lg-table-cell">Servicio</th>
              <th className="py-3 d-none d-lg-table-cell text-nowrap">Fecha y hora</th>
              <th className="py-3 d-none d-lg-table-cell">Estado</th>
              <th className="py-3 px-3 text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.map((cita) => {
              const estadoActual = cita.estado || 'Pendiente';
              const esPendiente = estadoActual.toLowerCase() === 'pendiente';
              const esConfirmada = estadoActual.toLowerCase() === 'confirmada';
              const varianteBadge = VARIANTES_ESTADO[estadoActual.toLowerCase()] || 'warning';

              return (
                <tr key={cita.id}>
                  <td className="px-3">
                    <div className="fw-bold text-dark">
                      {cita.cliente || cita.nombreCliente || cita.correo || 'Usuario'}
                    </div>
                    {cita.correo && (
                      <small className="text-muted d-block text-break">{cita.correo}</small>
                    )}
                    <div className="d-lg-none small mt-2">
                      <div>
                        <span className="fw-semibold text-dark">{cita.mascota || cita.nombreMascota || 'Mascota'}</span>
                        {cita.especie && (
                          <span className="badge bg-light text-secondary border ms-2">
                            {cita.especie}
                          </span>
                        )}
                      </div>
                      <div className="text-primary fw-medium">
                        {cita.servicio || 'Atención médica'}
                      </div>
                      <div className="text-muted">
                        {cita.fecha || 'Sin fecha'} {cita.hora || cita.horario || ''}
                      </div>
                      <Badge variante={varianteBadge} texto={estadoActual} clasesExtras="px-2 py-1 mt-1" />
                    </div>
                  </td>
                  <td className="d-none d-lg-table-cell">
                    <span className="fw-semibold text-dark">{cita.mascota || cita.nombreMascota || 'Mascota'}</span>
                    {cita.especie && (
                      <span className="badge bg-light text-secondary border ms-2">
                        {cita.especie}
                      </span>
                    )}
                  </td>
                  <td className="text-primary fw-medium d-none d-lg-table-cell">
                    {cita.servicio || 'Atención médica'}
                  </td>
                  <td className="d-none d-lg-table-cell text-nowrap">
                    <div className="fw-bold">{cita.fecha || 'Sin fecha'}</div>
                    <small className="text-muted">{cita.hora || cita.horario || ''}</small>
                  </td>
                  <td className="d-none d-lg-table-cell">
                    <Badge variante={varianteBadge} texto={estadoActual} clasesExtras="px-2 py-1" />
                  </td>
                  <td className="px-3 text-end text-nowrap">
                    <div className="d-grid gap-2 d-xl-flex justify-content-xl-end flex-xl-nowrap gap-xl-1">
                      <Enlace
                        to={`/admin/solicitudes/${cita.id}`}
                        texto="Ver ficha"
                        clasesExtras="btn btn-sm btn-outline-primary py-2 py-xl-1"
                      />

                      {esPendiente && (
                        <Boton
                          tipoBoton="button"
                          variante="success"
                          texto="Confirmar"
                          onClick={() => props.onConfirmar(cita.id)}
                          clasesExtras="btn-sm text-white py-2 py-xl-1"
                        />
                      )}

                      {(esPendiente || esConfirmada) && props.onSolicitarReagendar && (
                        <Boton
                          tipoBoton="button"
                          variante="outline-secondary"
                          texto="Reagendar"
                          onClick={() => props.onSolicitarReagendar(cita)}
                          clasesExtras="btn-sm py-2 py-xl-1"
                        />
                      )}

                      {(esPendiente || esConfirmada) && (
                        <Boton
                          tipoBoton="button"
                          variante="outline-warning"
                          texto="Cancelar"
                          onClick={() => props.onSolicitarCancelacion(cita.id)}
                          clasesExtras="btn-sm text-dark py-2 py-xl-1"
                        />
                      )}

                      {props.onEliminar && (
                        <Boton
                          tipoBoton="button"
                          variante="outline-danger"
                          texto="Borrar"
                          onClick={() => props.onEliminar(cita.id)}
                          clasesExtras="btn-sm py-2 py-xl-1 mt-2 mt-xl-0"
                        />
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablaSolicitudesAdmin;