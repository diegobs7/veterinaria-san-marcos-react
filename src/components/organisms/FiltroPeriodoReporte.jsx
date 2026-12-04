import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CampoFormulario from '../molecules/CampoFormulario';
import Boton from '../atoms/Boton';
import Alerta from '../molecules/Alerta';

function FiltroPeriodoReporte(props) {
    return (
        <form
        className="p-3 border rounded-4 shadow-sm bg-light mb-4"
        noValidate
        onSubmit={props.manejarSubmit}
        >
        {props.mensajeError && (
            <Alerta
            variante="danger"
            titulo="Revisa el período."
            texto={props.mensajeError}
            clasesExtras="mb-3"
            />
        )}

        <Row className="align-items-end g-2">
            <Col xs={12} sm={5}>
            <CampoFormulario
                id="desde"
                textoLabel="Desde:"
                tipo="date"
                value={props.valores.desde}
                onChange={props.onCambio('desde')}
                error={props.mensajeError}
            />
            </Col>
            <Col xs={12} sm={5}>
            <CampoFormulario
                id="hasta"
                textoLabel="Hasta:"
                tipo="date"
                value={props.valores.hasta}
                onChange={props.onCambio('hasta')}
                error={props.mensajeError}
            />
            </Col>
            <Col xs={12} sm={2} className="mb-3">
            <Boton
                tipoBoton="submit"
                texto="Aplicar"
                clasesExtras="w-100"
                deshabilitado={props.cargando}
            />
            </Col>
        </Row>
        </form>
    );
}

export default FiltroPeriodoReporte;