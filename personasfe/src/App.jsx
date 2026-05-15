import logo from './assets/logo.png';
import './App.css';
import Personas from "./pages/personas/Personas.jsx";
import Productos from "./pages/productos/Productos.jsx";
import { Link, BrowserRouter, Routes, Route } from 'react-router';
function App() {
    return(
        <BrowserRouter>
            <Header />
            <Main />
            <Footer />
        </BrowserRouter>
  );
}
function Header() {
  return (
      <header className="header">
        <img src={logo} className="logo" alt="logo"/>
        <p>Sistema de Personas</p>
          <Link to="/personas">Personas</Link>
          <Link to="/productos">Productos</Link>
      </header>
  );
}
function Main() {
  return (
      <div className={"main"}>
          <Routes>
              <Route exact path="/" element={<Personas />}/>
              <Route exact path="/personas" element={<Personas />}/>
              <Route exact path="/productos" element={<Productos />}/>
          </Routes>
      </div>
  );
}

function Footer() {
    return (
        <footer className="footer">
            <div>
                <strong>Sist. Personas</strong><br/>
                <small>Total Soft Inc.</small>
            </div>
            <div>
                <small> Contacto: info@sistpersonas.local</small><br/>
                <small> Créditos: Equipo de desarrollo</small>
            </div>
        </footer>
    );
}
export default App;
