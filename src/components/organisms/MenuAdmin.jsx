import Boton from '../atoms/Boton'
import ListaEnlaces from '../molecules/ListaEnlaces'
import { obtenerSesion } from '../../utils/sesionAdmin'

const ENLACES_ADMIN = [
    { to: '/admin', texto: 'Inicio', end: true, soloAdmin: true },
    { to: '/admin/solicitudes', texto: 'Solicitudes' },
    { to: '/admin/servicios', texto: 'Servicios', soloAdmin: true },
    { to: '/admin/usuarios', texto: 'Usuarios', soloAdmin: true },
    { to: '/admin/reportes', texto: 'Reportes', soloAdmin: true },
    { to: '/admin/categorias', texto: 'Categorías', soloAdmin: true },
    { to: '/', texto: 'Volver a la tienda' },
];

function MenuAdmin(props) {
    // El Recepcionista solo ve las opciones que no son exclusivas del Administrador
    const esAdministrador = obtenerSesion()?.rol === 'Administrador';
    const enlaces = ENLACES_ADMIN.filter((enlace) => !enlace.soloAdmin || esAdministrador);

    return (
        <nav className="admin-menu border-end bg-white p-3" aria-label="Menú de administración">
            <ListaEnlaces enlaces={enlaces} clasesExtras="flex-column mb-3" />
            <Boton
                tipoBoton="button"
                variante="outline-danger"
                texto="Cerrar sesión"
                clasesExtras="w-100"
                onClick={props.onCerrarSesion}
            />
        </nav>
    );
}

export default MenuAdmin;
