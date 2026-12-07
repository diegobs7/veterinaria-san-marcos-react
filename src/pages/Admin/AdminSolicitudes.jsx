import { useState, useEffect } from 'react';
import TemplateAdmin from '../../components/templates/TemplateAdmin';
import Subtitulo from '../../components/atoms/Subtitulo';
import Parrafo from '../../components/atoms/Parrafo';
import Boton from '../../components/atoms/Boton';
import CampoFormulario from '../../components/molecules/CampoFormulario';
import CampoSelector from '../../components/molecules/CampoSelector';
import ModalConfirmacion from '../../components/molecules/ModalConfirmacion';
import Alerta from '../../components/molecules/Alerta';
import TablaSolicitudesAdmin from '../../components/molecules/TablaSolicitudesAdmin';
import { useTituloPagina } from '../../Hooks/useTituloPagina';
import {
  listarCitas,
  cambiarEstadoCita,
  reagendarCita,
  eliminarCita,
  obtenerDisponibilidad,
} from '../../services/citasService';
import { obtenerSesion } from '../../utils/sesionAdmin';
import { fechaDeHoy } from '../../utils/fechaHoy';

function AdminSolicitudes() {
  useTituloPagina('Gestión de Solicitudes');

  // Solo el administrador filtra por usuario y borra citas; la recepcionista confirma, reagenda y cancela
  const esAdmin = obtenerSesion()?.rol === 'Administrador';
  const [solicitudes, setSolicitudes] = useState([]);
  const [filtro, setFiltro] = useState('todas');
  const [usuarioIdFiltro, setUsuarioIdFiltro] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const [modal, setModal] = useState({
    abierto: false,
    id: null,
    tipo: null,
    titulo: '',
    mensaje: '',
    textoBoton: '',
  });

  const [reagendarModal, setReagendarModal] = useState({
    abierto: false,
    cita: null,
    fecha: '',
    hora: '',
  });
  // Solo las horas que informa el backend: una hora fuera de los bloques de atención sería rechazada
  const [horasReagendar, setHorasReagendar] = useState([]);

  const cargarSolicitudes = (uid = usuarioIdFiltro) => {
    setCargando(true);
    return listarCitas(esAdmin && uid.trim() ? { usuarioId: uid.trim() } : {})
      .then((lista) => {
        setSolicitudes(lista);
        setError('');
      })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  };

  useEffect(() => {
    cargarSolicitudes('');
  }, []);

  useEffect(() => {
    if (!reagendarModal.abierto || !reagendarModal.fecha) {
      setHorasReagendar([]);
      return;
    }
    let activo = true;
    obtenerDisponibilidad(reagendarModal.fecha)
      .then((disp) => {
        if (!activo) return;
        const libres = Array.isArray(disp?.disponibles) ? disp.disponibles : [];
        setHorasReagendar(libres.map((h) => ({ valor: h, texto: h })));
      })
      .catch(() => {
        if (activo) setHorasReagendar([]);
      });
    return () => { activo = false; };
  }, [reagendarModal.abierto, reagendarModal.fecha]);

  const ejecutar = async (accion) => {
    try {
      await accion();
      await cargarSolicitudes();
    } catch (e) {
      setError(e.message);
    }
  };

  const manejarConfirmar = (id) => {
    ejecutar(() => cambiarEstadoCita(id, 'Confirmada'));
  };

  const abrirModalReagendar = (cita) => {
    setReagendarModal({
      abierto: true,
      cita,
      fecha: cita.fecha || '',
      hora: '',
    });
  };

  const confirmarReagendar = async (e) => {
    e.preventDefault();
    if (!reagendarModal.cita || !reagendarModal.fecha || !reagendarModal.hora) return;
    try {
      await reagendarCita(reagendarModal.cita.id, {
        fecha: reagendarModal.fecha,
        hora: reagendarModal.hora,
      });
      setReagendarModal({ abierto: false, cita: null, fecha: '', hora: '' });
      await cargarSolicitudes();
    } catch (err) {
      setError(err.message);
    }
  };

  const abrirModalCancelar = (id) => {
    setModal({
      abierto: true,
      id,
      tipo: 'cancelar',
      titulo: 'Cancelar Cita Médica',
      mensaje: '¿Estás seguro de que deseas cancelar esta solicitud? El cliente verá el estado como "Cancelada".',
      textoBoton: 'Sí, cancelar cita',
    });
  };

  const abrirModalEliminar = (id) => {
    setModal({
      abierto: true,
      id,
      tipo: 'eliminar',
      titulo: 'Eliminar Registro Definitivamente',
      mensaje: 'Esta acción borrará la solicitud por completo del sistema y no se podrá recuperar. ¿Deseas continuar?',
      textoBoton: 'Sí, eliminar',
    });
  };

  const cerrarModal = () => {
    setModal({ abierto: false, id: null, tipo: null, titulo: '', mensaje: '', textoBoton: '' });
  };

  const ejecutarAccionModal = () => {
    if (modal.tipo === 'cancelar') {
      ejecutar(() => cambiarEstadoCita(modal.id, 'Cancelada'));
    } else if (modal.tipo === 'eliminar') {
      ejecutar(() => eliminarCita(modal.id));
    }
    cerrarModal();
  };

  const solicitudesFiltradas = solicitudes.filter((cita) => {
    if (filtro === 'todas') return true;
    return (cita.estado || 'Pendiente').toLowerCase() === filtro.toLowerCase();
  });

  const conteos = {
    todas: solicitudes.length,
    pendientes: solicitudes.filter((c) => (c.estado || 'Pendiente').toLowerCase() === 'pendiente').length,
    confirmadas: solicitudes.filter((c) => (c.estado || '').toLowerCase() === 'confirmada').length,
    canceladas: solicitudes.filter((c) => (c.estado || '').toLowerCase() === 'cancelada').length,
  };

  return (
    <TemplateAdmin>
      <div className="mb-4">
        <Subtitulo nivel="h2" texto="Gestión de Citas" clasesExtras="h4 fw-bold text-dark mb-1" />
        <Parrafo clasesExtras="text-muted">
          Revisa las citas agendadas, confírmalas, reagéndalas o cancélalas.
          {esAdmin && ' También puedes eliminar registros obsoletos.'}
        </Parrafo>
      </div>

      {esAdmin && (
        <form
          className="d-flex flex-wrap align-items-end gap-2 mb-3"
          onSubmit={(e) => {
            e.preventDefault();
            cargarSolicitudes(usuarioIdFiltro);
          }}
        >
          <div style={{ maxWidth: '220px' }}>
            <CampoFormulario
              id="filtro-usuario-id"
              textoLabel="Filtrar por ID usuario:"
              tipo="number"
              placeholder="Ej: 5"
              value={usuarioIdFiltro}
              onChange={(e) => setUsuarioIdFiltro(e.target.value)}
            />
          </div>
          <div className="mb-3 d-flex gap-2">
            <Boton tipoBoton="submit" variante="primary" texto="Filtrar" clasesExtras="btn-sm" />
            {usuarioIdFiltro && (
              <Boton
                tipoBoton="button"
                variante="outline-secondary"
                texto="Limpiar"
                clasesExtras="btn-sm"
                onClick={() => {
                  setUsuarioIdFiltro('');
                  cargarSolicitudes('');
                }}
              />
            )}
          </div>
        </form>
      )}

      <div className="d-flex flex-wrap gap-2 mb-4">
        <Boton
          tipoBoton="button"
          variante={filtro === 'todas' ? 'primary text-white' : 'outline-secondary'}
          texto={`Todas (${conteos.todas})`}
          onClick={() => setFiltro('todas')}
          clasesExtras="btn-sm"
        />
        <Boton
          tipoBoton="button"
          variante={filtro === 'pendiente' ? 'warning text-dark' : 'outline-warning text-dark'}
          texto={`Pendientes (${conteos.pendientes})`}
          onClick={() => setFiltro('pendiente')}
          clasesExtras="btn-sm"
        />
        <Boton
          tipoBoton="button"
          variante={filtro === 'confirmada' ? 'success text-white' : 'outline-success'}
          texto={`Confirmadas (${conteos.confirmadas})`}
          onClick={() => setFiltro('confirmada')}
          clasesExtras="btn-sm"
        />
        <Boton
          tipoBoton="button"
          variante={filtro === 'cancelada' ? 'danger text-white' : 'outline-danger'}
          texto={`Canceladas (${conteos.canceladas})`}
          onClick={() => setFiltro('cancelada')}
          clasesExtras="btn-sm"
        />
      </div>

      {error && (
        <Alerta variante="warning" titulo="No se pudo completar la acción." texto={error} clasesExtras="mb-3" />
      )}

      {cargando && <Parrafo clasesExtras="text-muted">Cargando solicitudes…</Parrafo>}

      <TablaSolicitudesAdmin
        solicitudes={solicitudesFiltradas}
        onConfirmar={manejarConfirmar}
        onSolicitarReagendar={abrirModalReagendar}
        onSolicitarCancelacion={abrirModalCancelar}
        onEliminar={esAdmin ? abrirModalEliminar : undefined}
      />

      <ModalConfirmacion
        abierto={modal.abierto}
        titulo={modal.titulo}
        mensaje={modal.mensaje}
        onConfirmar={ejecutarAccionModal}
        onCancelar={cerrarModal}
        textoConfirmar={modal.textoBoton}
        textoCancelar="Volver"
        varianteConfirmar="danger"
      />

      {reagendarModal.abierto && (
        <>
          <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true">
            <div className="modal-dialog modal-dialog-centered">
              <form className="modal-content shadow-lg border-0 rounded-4" onSubmit={confirmarReagendar}>
                <div className="modal-header border-0 pb-0">
                  <Subtitulo nivel="h5" texto="Reagendar cita" clasesExtras="modal-title fw-bold text-primary" />
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setReagendarModal({ abierto: false, cita: null, fecha: '', hora: '' })}
                    aria-label="Cerrar"
                  />
                </div>
                <div className="modal-body py-3">
                  <CampoFormulario
                    id="reagendar-fecha"
                    textoLabel="Nueva fecha"
                    tipo="date"
                    min={fechaDeHoy()}
                    value={reagendarModal.fecha}
                    onChange={(e) => setReagendarModal({ ...reagendarModal, fecha: e.target.value, hora: '' })}
                  />
                  <CampoSelector
                    id="reagendar-hora"
                    textoLabel="Nuevo bloque horario"
                    textoDefecto={
                      reagendarModal.fecha && horasReagendar.length === 0
                        ? 'Sin bloques disponibles para esta fecha'
                        : 'Selecciona una hora disponible'
                    }
                    opciones={horasReagendar}
                    value={reagendarModal.hora}
                    onChange={(e) => setReagendarModal({ ...reagendarModal, hora: e.target.value })}
                  />
                </div>
                <div className="modal-footer border-0 bg-light rounded-bottom-4">
                  <Boton
                    tipoBoton="button"
                    variante="secondary"
                    texto="Cancelar"
                    onClick={() => setReagendarModal({ abierto: false, cita: null, fecha: '', hora: '' })}
                  />
                  <Boton tipoBoton="submit" variante="primary" texto="Guardar nueva hora" />
                </div>
              </form>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </TemplateAdmin>
  );
}

export default AdminSolicitudes;
