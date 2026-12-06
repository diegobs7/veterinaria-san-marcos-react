import { useState } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import CampoFormulario from '../molecules/CampoFormulario';
import { validarVacuna } from '../../utils/validaciones/ValidarClinica';

const VALORES_INICIALES = { nombre: '', fechaAplicacion: '', fechaVencimiento: '', observacion: '' };

function FormularioVacuna(props) {
    const [valores, setValores] = useState(VALORES_INICIALES);
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState('');
    const [esError, setEsError] = useState(false);
    const [guardando, setGuardando] = useState(false);

    const cambiar = (campo) => (e) => {
        setValores({ ...valores, [campo]: e.target.value });
        setErrores({ ...errores, [campo]: '' });
        setMensaje('');
    };

    const enviar = async (e) => {
        e.preventDefault();
        if (guardando) return;

        const nuevos = validarVacuna(valores);
        setErrores(nuevos);
        if (Object.keys(nuevos).length > 0) {
            setMensaje('');
            return;
        }

        setGuardando(true);
        try {
            await props.onGuardar(valores);
            setValores(VALORES_INICIALES);
            setEsError(false);
            setMensaje('Vacuna registrada correctamente.');
        } catch (error) {
            setEsError(true);
            setMensaje(error.message);
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form className="p-4 border rounded bg-white mb-4" noValidate onSubmit={enviar}>
            <Subtitulo nivel="h3" texto="Registrar vacuna" clasesExtras="h5 text-primary mb-3" />
            <Row className="g-3">
                <Col xs={12}>
                    <CampoFormulario id="vacuna-nombre" textoLabel="Vacuna:" placeholder="Ej: Antirrábica"
                        value={valores.nombre} onChange={cambiar('nombre')}
                        error={errores.nombre} mensajeError={errores.nombre} />
                </Col>
                <Col xs={12} md={6}>
                    <CampoFormulario id="vacuna-aplicacion" textoLabel="Fecha de aplicación:" tipo="date"
                        value={valores.fechaAplicacion} onChange={cambiar('fechaAplicacion')}
                        error={errores.fechaAplicacion} mensajeError={errores.fechaAplicacion} />
                </Col>
                <Col xs={12} md={6}>
                    <CampoFormulario id="vacuna-vencimiento" textoLabel="Fecha de vencimiento:" tipo="date"
                        value={valores.fechaVencimiento} onChange={cambiar('fechaVencimiento')}
                        error={errores.fechaVencimiento} mensajeError={errores.fechaVencimiento} />
                </Col>
                <Col xs={12}>
                    <CampoFormulario id="vacuna-observacion" textoLabel="Observación (opcional):"
                        value={valores.observacion} onChange={cambiar('observacion')}
                        error={errores.observacion} mensajeError={errores.observacion} />
                </Col>
            </Row>

            {mensaje && (
                <Parrafo clasesExtras={`${esError ? 'text-danger' : 'text-success'} fw-bold text-center mt-2`}>
                    {mensaje}
                </Parrafo>
            )}

            <div className="d-grid col-12 col-md-4 mx-auto mt-3">
                <Boton tipoBoton="submit" texto={guardando ? 'Guardando...' : 'Guardar vacuna'}
                    variante="primary" deshabilitado={guardando} />
            </div>
        </form>
    );
}

export default FormularioVacuna;
