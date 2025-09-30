import logo from './logo.svg';
import './App.css';

function BarraNavegacion() {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Farmacias Semejantes</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <a className="nav-link active" aria-current="page" href="#">Inicio</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Carrusel() {
  return (
    <div className="container my-4">
      <div
        id="carouselExampleCaptions"
        className="carousel slide mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/assets/farmacia.jpg" className="d-block w-100 rounded" alt="Medicinas" style={{ height: "350px", objectFit: "cover" }} />
            <div className="carousel-caption d-none d-md-block">
              <h5>Bienvenidoo</h5>
              <p>La mejor atención para ti y tu familia.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src="/assets/consultorio.jpg" className="d-block w-100 rounded" alt="Consultorio" style={{ height: "350px", objectFit: "cover" }} />
            <div className="carousel-caption d-none d-md-block">
              <h5>Consultorio Médico</h5>
              <p>Atención profesional en todo momento.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src="/assets/medicamentos.jpg" className="d-block w-100 rounded" alt="Medicamentos" style={{ height: "350px", objectFit: "cover" }} />
            <div className="carousel-caption d-none d-md-block">
              <h5>Medicamentos de calidad</h5>
              <p>Todo lo que necesitas al alcance de tu mano.</p>
            </div>
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}

function SeccionAzul() {
  return (
    <div className="seccion-azul text-center py-5 bg-primary text-white">
      <div className="container">
        <h2>Confianza y cuidado</h2>
        <p>En Farmacias Semejantez, trabajamos cada día para tu bienestar.</p>
      </div>
    </div>
  );
}

function SeccionInfo() {
    return (
        <div className="container my-5 seccion-info">
            <div className="row align-items-center">
                <div className="col-md-6">
                    <img src="../assets/medicos.jpg" className="img-fluid shadow rounded" alt="Imagen informativa" />
                </div>
                <div className="col-md-6">
                    <h2>Bienvenido a Farmacias Semejantes</h2>
                    <p>
                        Ofrecemos productos de calidad al mejor precio. 
                        Nuestra misión es cuidar de tu salud con confianza y compromiso.
                    </p>
                </div>
            </div>
        </div>
    );
}

const carrito = [];

function agregarAlCarrito({ nombre, precio }) {
    carrito.push({ nombre, precio });
    actualizarCarrito();
}

function eliminarDelCarrito(nombre) {
    const index = carrito.findIndex(item => item.nombre === nombre);
    if (index !== -1) {
        carrito.splice(index, 1); 
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    const contenedor = document.getElementById('carrito');
    contenedor.innerHTML = ''; 

    carrito.forEach(item => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex align-items-center';

        const span = document.createElement('span');
        span.textContent = `${item.nombre} - ${item.precio}`;
        span.className = 'me-2';

        const btn = document.createElement('button');
        btn.textContent = 'Eliminar';
        btn.className = 'btn btn-danger btn-sm';
        btn.onclick = () => eliminarDelCarrito(item.nombre);

        li.appendChild(span);
        li.appendChild(btn);
        contenedor.appendChild(li);
    });
}

function Productos() {
    const items = [
        { img: "../assets/paraceta.png", nombre: "Paracetamol", precio: "$25" },
        { img: "../assets/vitamina.jpg", nombre: "Vitamina A", precio: "$40" },
        { img: "../assets/ibu.png", nombre: "Ibuprofeno", precio: "$35" },
        { img: "../assets/clona.jpeg", nombre: "Clonazepam", precio: "$75" },
        { img: "../assets/jarabe.png", nombre: "Jarabe para la Tos", precio: "$70" },
        { img: "../assets/clor.jpg", nombre: "Clorferamina", precio: "$60" },
    ];

    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">Nuestros Productos</h2>
            <div className="row g-4">
                {items.map((prod, i) => (
                    <div className="col-md-4" key={i}>
                        <div className="card shadow-sm h-100">
                            <img src={prod.img} className="card-img-top" alt={prod.nombre} style={{ height: "200px", objectFit: "cover" }} />
                            <div className="card-body text-center">
                                <h5 className="card-title">{prod.nombre}</h5>
                                <p className="card-text text-success fw-bold">{prod.precio}</p>
                                <button className="btn btn-primary btn-sm" onClick={() => agregarAlCarrito(prod)}>Agregar al carrito</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Carrito() {
    return (
        <div className="container-fluid bg-light shadow fixed-bottom p-2">
            <h5>Carrito:</h5>
            <ul id="carrito" className="list-group list-group-horizontal overflow-auto"></ul>
        </div>
    );
}

function Footer() {
    return (
        <footer className="bg-dark text-white text-center py-3 mt-5">
            <p className="mb-0">&copy; {new Date().getFullYear()} Farmacias Semejantes. Todos los derechos reservados.</p>
        </footer>
    );
}
export default function App() {
  return (
    <div>
      <BarraNavegacion />
      <Carrusel />
      <SeccionAzul />
      <SeccionInfo />
      <Productos />
      <Footer />
      <Carrito />
    </div>
  );
}
