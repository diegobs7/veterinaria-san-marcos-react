import { useState } from 'react'
import Boton from '../atoms/Boton'
import ListaEnlaces from '../molecules/ListaEnlaces'
import { obtenerSesion } from '../../utils/sesionAdmin'

const ENLACES_ADMIN = [
    { to: '/admin', texto: 'Inicio', end: true, soloAdmin: true },
    { to: '/admin/solicitudes', texto: 'Solicitudes' },
    { to: '/admin/clientes/nuevo', texto: 'Registrar cliente' },
    { to: '/admin/mascotas', texto: 'Mascotas' },
    { to: '/admin/servicios', texto: 'Servicios', soloAdmin: true },
    { to: '/admin/usuarios', texto: 'Usuarios', soloAdmin: true },
    { to: '/admin/reportes', texto: 'Reportes', soloAdmin: true },
    { to: '/admin/mensajes', texto: 'Mensajes', soloAdmin: true },
    { to: '/admin/categorias', texto: 'Categorías', soloAdmin: true },
    { to: '/', texto: 'Volver a la tienda' },
];

function MenuAdmin(props) {
    const [abierto, setAbierto] = useState(false);

    const esAdministrador = obtenerSesion()?.rol === 'Administrador';
    const enlaces = ENLACES_ADMIN.filter((enlace) => !enlace.soloAdmin || esAdministrador);

    return (
        <nav className="admin-menu border-end bg-white p-3" aria-label="Menú de administración">
            <Boton
                tipoBoton="button"
                variante="outline-dark"
                texto={abierto ? 'Cerrar menú' : '☰ Menú'}
                clasesExtras="w-100 d-md-none"
                ariaExpanded={abierto}
                ariaControls="menu-admin"
                onClick={() => setAbierto(!abierto)}
            />
            <div id="menu-admin" className={`collapse d-md-block mt-3 mt-md-0 ${abierto ? 'show' : ''}`}>
                <ListaEnlaces enlaces={enlaces} clasesExtras="flex-column mb-3" />
                <Boton
                    tipoBoton="button"
                    variante="outline-danger"
                    texto="Cerrar sesión"
                    clasesExtras="w-100"
                    onClick={props.onCerrarSesion}
                />
            </div>
        </nav>
    );
}

export default MenuAdmin;