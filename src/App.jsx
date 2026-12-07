import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import "./index.css";

// Páginas públicas
import Login from "./pages/Login";
import Inicio from "./pages/Inicio";
import Contacto from "./pages/Contacto";
import Registro from "./pages/Registro";
import Blog from "./pages/Blog";
import DetalleBlog from "./pages/DetalleBlog";
import Servicios from "./pages/Servicios";
import DetalleServicio from "./pages/DetalleServicio";
import Evaluacion from "./pages/Evaluacion";
import Categorias from "./pages/Categorias";
import Categoria from "./pages/Categoria";
import Ofertas from "./pages/Ofertas";
import Nosotros from "./pages/Nosotros";
import Citas from "./pages/Citas";
import Perfil from "./pages/Perfil";
import HistorialMascota from "./pages/HistorialMascota";

// Páginas de administración
import Admin from "./pages/Admin/Admin";
import AdminServicios from "./pages/Admin/AdminServicios";
import AdminServicioListado from "./pages/Admin/AdminServicioListado";
import AdminServicioForm from "./pages/Admin/AdminServicioForm";
import AdminUsuario from "./pages/Admin/AdminUsuario";
import AdminUsuarioListado from "./pages/Admin/AdminUsuarioListado";
import AdminUsuarioForm from "./pages/Admin/AdminUsuarioForm";
import AdminSolicitudes from "./pages/Admin/AdminSolicitudes";
import AdminSolicitudDetalle from "./pages/Admin/AdminSolicitudDetalle";
import AdminUsuarioHistorial from "./pages/Admin/AdminUsuarioHistorial";
import AdminReportes from "./pages/Admin/AdminReportes";
import AdminMensajes from "./pages/Admin/AdminMensajes";
import AdminMascotas from "./pages/Admin/AdminMascotas";
import AdminMascotaHistorial from "./pages/Admin/AdminMascotaHistorial";
import AdminRegistrarCliente from "./pages/Admin/AdminRegistrarCliente";
import AdminCategorias from "./pages/Admin/AdminCategoria";
import AdminCategoriaListado from "./pages/Admin/AdminCategoriaListado";
import AdminCategoriaForm from "./pages/Admin/AdminCategoriaForm";

// Componentes estructurales
import Footer from "./components/organisms/Footer";
import Navbar from "./components/organisms/NavBar";
import LogoTitulo from "./components/molecules/LogoTitulo";
import { obtenerSesion } from "./utils/sesionAdmin";
import { useVerificarSesion } from "./Hooks/useVerificarSesion";
import { useScrollAlInicio } from "./Hooks/useScrollAlInicio";

const ROLES_PANEL = ["Administrador", "Recepcionista"];

// Administrador y Recepcionista entran al panel
function SoloPersonal(props) {
  const usuario = obtenerSesion();
  if (!usuario) return <Navigate to="/login" replace />;
  if (!ROLES_PANEL.includes(usuario.rol)) return <Navigate to="/" replace />;
  return props.children;
}

// Solo el Administrador; el Recepcionista vuelve a su única pantalla del panel
function SoloAdmin(props) {
  const usuario = obtenerSesion();
  if (!usuario) return <Navigate to="/login" replace />;
  if (usuario.rol === "Recepcionista") return <Navigate to="/admin/solicitudes" replace />;
  if (usuario.rol !== "Administrador") return <Navigate to="/" replace />;
  return props.children;
}

function SoloCliente(props) {
  const usuario = obtenerSesion();
  if (!usuario) return <Navigate to="/login" replace />;
  if (ROLES_PANEL.includes(usuario.rol)) return <Navigate to="/admin" replace />;
  return props.children;
}

function RutasSoloAdmin() {
  return (
    <SoloAdmin>
      <Routes>
        <Route path="/" element={<Admin />} />

        <Route path="/servicios" element={<AdminServicios />} />
        <Route path="/servicios/listado" element={<AdminServicioListado />} />
        <Route path="/servicios/nuevo" element={<AdminServicioForm />} />
        <Route path="/servicios/:id/editar" element={<AdminServicioForm />} />

        <Route path="/categorias" element={<AdminCategorias />} />
        <Route path="/categorias/listado" element={<AdminCategoriaListado />} />
        <Route path="/categorias/nuevo" element={<AdminCategoriaForm />} />
        <Route path="/categorias/:id/editar" element={<AdminCategoriaForm />} />

        <Route path="/usuarios" element={<AdminUsuario />} />
        <Route path="/usuarios/listado" element={<AdminUsuarioListado />} />
        <Route path="/usuarios/nuevo" element={<AdminUsuarioForm />} />
        <Route path="/usuarios/:id/editar" element={<AdminUsuarioForm />} />
        <Route path="/usuarios/:id/historial" element={<AdminUsuarioHistorial />} />

        <Route path="/reportes" element={<AdminReportes />} />
        <Route path="/mensajes" element={<AdminMensajes />} />
        <Route path="/criticos" element={<AdminReportes />} />


        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </SoloAdmin>
  );
}

// Solicitudes y mascotas las ven el Administrador y el Recepcionista; el resto del panel, solo el Administrador
function RutasAdmin() {
  return (
    <Routes>
      <Route path="/solicitudes" element={<SoloPersonal><AdminSolicitudes /></SoloPersonal>} />
      <Route path="/solicitudes/listado" element={<SoloPersonal><AdminSolicitudes /></SoloPersonal>} />
      <Route path="/solicitudes/:id" element={<SoloPersonal><AdminSolicitudDetalle /></SoloPersonal>} />
      <Route path="/clientes/nuevo" element={<SoloPersonal><AdminRegistrarCliente /></SoloPersonal>} />
      <Route path="/mascotas" element={<SoloPersonal><AdminMascotas /></SoloPersonal>} />
      <Route path="/mascotas/:id/historial" element={<SoloPersonal><AdminMascotaHistorial /></SoloPersonal>} />
      <Route path="/*" element={<RutasSoloAdmin />} />
    </Routes>
  );
}

function SitioPublico() {
  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <Navbar />
      <LogoTitulo />

      <main className="flex-grow-1 w-100">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/blogs/:id" element={<DetalleBlog />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/servicios/:id" element={<DetalleServicio />} />
          <Route path="/evaluacion" element={<Evaluacion />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/categorias/:slug" element={<Categoria />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route
            path="/citas"
            element={
              <SoloCliente>
                <Citas />
              </SoloCliente>
            }
          />
          <Route path="/perfil" element={<Perfil />} />
          <Route
            path="/mascotas/:id/historial"
            element={
              <SoloCliente>
                <HistorialMascota />
              </SoloCliente>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

//Revisa con el backend la sesion en cada pagina publica o de admin
function VerificadorSesion() {
  useVerificarSesion();
  return null;
}
// Vuelve arriba al cambiar de página
function ScrollAlInicio() {
  useScrollAlInicio();
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <VerificadorSesion />
      <ScrollAlInicio />
      <Routes>
        <Route path="/admin/*" element={<RutasAdmin />} />
        <Route path="/*" element={<SitioPublico />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;