import { useState, useEffect } from 'react';
import TemplateAdmin from '../../components/templates/TemplateAdmin';
import Subtitulo from '../../components/atoms/Subtitulo';
import Parrafo from '../../components/atoms/Parrafo';
import Boton from '../../components/atoms/Boton';
import ModalConfirmacion from '../../components/molecules/ModalConfirmacion';
import Alerta from '../../components/molecules/Alerta';
import TablaSolicitudesAdmin from '../../components/molecules/TablaSolicitudesAdmin';
import { useTituloPagina } from '../../Hooks/useTituloPagina';
import { listarCitas, cambiarEstadoCita, eliminarCita } from '../../services/citasService';

function AdminSolicitudes() {
  useTituloPagina('Gestión de Solicitudes');

  const [solicitudes, setSolicitudes] = useState([]);
  const [filtro, setFiltro] = useState('todas');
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

  // Carga inicial: el administrador y el recepcionista reciben todas las citas
  useEffect(() => {
    listarCitas()
      .then((lista) => setSolicitudes(lista))
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  // Ejecuta una acción en el backend y vuelve a pedir la lista.
  // Si falla (por ejemplo, el 409 de horario ocupado), muestra el mensaje del backend
  const ejecutar = async (accion) => {
    try {
      await accion();
      setSolicitudes(await listarCitas());
      setError('');
    } catch (e) {
      setError(e.message);
    }
  };

  const manejarConfirmar = (id) => {
    ejecutar(() => cambiarEstadoCita(id, 'Confirmada'));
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

  // Filtrado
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
          Revisa las citas agendadas, confírmalas, cancélalas o elimina registros obsoletos.
        </Parrafo>
      </div>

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
        onSolicitarCancelacion={abrirModalCancelar}
        onEliminar={abrirModalEliminar}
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
    </TemplateAdmin>
  );
}

export default AdminSolicitudes;