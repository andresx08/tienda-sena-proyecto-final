import { useEffect, useState } from 'react';

const moneda = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

async function consultar(ruta, opciones) {
  const respuesta = await fetch(`/api/${ruta}`, opciones);
  const datos = await respuesta.json();
  if (!respuesta.ok) {
    throw new Error(datos.error || 'La tienda no pudo completar la solicitud.');
  }
  return datos;
}

export default function App() {
  const [productos, setProductos] = useState([]);
  const [salud, setSalud] = useState(null);
  const [error, setError] = useState('');
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    Promise.all([consultar('health'), consultar('productos')])
      .then(([estado, catalogo]) => {
        setSalud(estado);
        setProductos(catalogo);
      })
      .catch(() => setError('No se pudo cargar el catálogo. Recarga la página para volver a intentar.'));
  }, []);

  async function agregar(evento) {
    evento.preventDefault();
    if (!nombre.trim() || !precio || guardando) return;

    setGuardando(true);
    setError('');
    try {
      const producto = await consultar('productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre.trim(), precio: Number(precio) }),
      });
      setProductos(actuales => [...actuales, producto]);
      setNombre('');
      setPrecio('');
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <main className="contenedor">
      <header className="cabecera">
        <h1>{salud?.tienda ?? 'Mercado Raíces del Huila'}</h1>
        <p>Del campo huilense a tu mesa. Registra productos y precios de los productores de la región.</p>
      </header>

      {salud && <p className="estado">API {salud.version} conectada a <code>{salud.almacenamiento}</code></p>}

      <section className="registro" aria-labelledby="registro-titulo">
        <h2 id="registro-titulo">Registrar producto</h2>
        <form onSubmit={agregar}>
          <label>
            Nombre
            <input required maxLength={120} value={nombre} onChange={e => setNombre(e.target.value)} />
          </label>
          <label>
            Precio (COP)
            <input required type="number" min="1" max="2147483647" step="1" value={precio} onChange={e => setPrecio(e.target.value)} />
          </label>
          <button type="submit" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar'}</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section aria-labelledby="catalogo-titulo">
        <h2 id="catalogo-titulo">Catálogo de productores</h2>
        <ul className="lista" aria-live="polite">
          {productos.map(producto => (
            <li key={producto.id}>
              <span>{producto.nombre}</span>
              <strong>{moneda.format(producto.precio)}</strong>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
