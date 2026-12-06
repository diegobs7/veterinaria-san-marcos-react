import { useState } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import CampoFormulario from '../molecules/CampoFormulario';
import CampoTextArea from '../molecules/CampoTextArea';
import { validarConsulta } from '../../utils/validaciones/ValidarClinica';

const VALORES_INICIALES = {
    fecha: '', motivo: '', diagnostico: '', tratamiento: '', medicamentos: '', proximoControl: '',
};

function FormularioConsulta(props) {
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

        const nuevos = validarConsulta(valores);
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
            setMensaje('Consulta registrada correctamente.');
        } catch (error) {
            setEsError(true);
            setMensaje(error.message);
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form className="p-4 border rounded bg-white mb-4" noValidate onSubmit={enviar}>
            <Subtitulo nivel="h3" texto="Registrar consulta" clasesExtras="h5 text-primary mb-3" />
            <Row className="g-3">
                <Col xs={12} md={4}>
                    <CampoFormulario id="consulta-fecha" textoLabel="Fecha:" tipo="date"
                        value={valores.fecha} onChange={cambiar('fecha')}
                        error={errores.fecha} mensajeError={errores.fecha} />
                </Col>
                <Col xs={12} md={8}>
                    <CampoFormulario id="consulta-motivo" textoLabel="Motivo:" placeholder="Motivo de la consulta"
                        value={valores.motivo} onChange={cambiar('motivo')}
                        error={errores.motivo} mensajeError={errores.motivo} />
                </Col>
                <Col xs={12}>
                    <CampoTextArea id="consulta-diagnostico" textoLabel="Diagnóstico (opcional):" rows={2}
                        value={valores.diagnostico} onChange={cambiar('diagnostico')}
                        error={errores.diagnostico} mensajeError={errores.diagnostico} />
                </Col>
                <Col xs={12}>
                    <CampoTextArea id="consulta-tratamiento" textoLabel="Tratamiento (opcional):" rows={2}
                        value={valores.tratamiento} onChange={cambiar('tratamiento')}
                        error={errores.tratamiento} mensajeError={errores.tratamiento} />
                </Col>
                <Col xs={12} md={8}>
                    <CampoFormulario id="consulta-medicamentos" textoLabel="Medicamentos (opcional):"
                        value={valores.medicamentos} onChange={cambiar('medicamentos')}
                        error={errores.medicamentos} mensajeError={errores.medicamentos} />
                </Col>
                <Col xs={12} md={4}>
                    <CampoFormulario id="consulta-proximo-control" textoLabel="Próximo control (opcional):" tipo="date"
                        value={valores.proximoControl} onChange={cambiar('proximoControl')}
                        error={errores.proximoControl} mensajeError={errores.proximoControl} />
                </Col>
            </Row>

            {mensaje && (
                <Parrafo clasesExtras={`${esError ? 'text-danger' : 'text-success'} fw-bold text-center mt-2`}>
                    {mensaje}
                </Parrafo>
            )}

            <div className="d-grid col-12 col-md-4 mx-auto mt-3">
                <Boton tipoBoton="submit" texto={guardando ? 'Guardando...' : 'Guardar consulta'}
                    variante="primary" deshabilitado={guardando} />
            </div>
        </form>
    );
}

export default FormularioConsulta;
