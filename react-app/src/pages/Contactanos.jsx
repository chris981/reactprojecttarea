// src/pages/Contactanos.jsx
export default function Contactanos() {
  return (
    <section className="section">
      <h1>Contáctanos</h1>
      <p>Completa el formulario y te responderemos pronto.</p>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <label>
          Nombre
          <input
            type="text"
            name="nombre"
            placeholder="Tu nombre"
            required
          />
        </label>

        <label>
          Correo
          <input
            type="email"
            name="correo"
            placeholder="tucorreo@gmail.com"
            required
          />
        </label>

        <label>
          Mensaje
          <textarea
            name="mensaje"
            rows="5"
            placeholder="¿Cómo podemos ayudarte?"
            required
          />
        </label>

        <button className="button" type="submit">
          Enviar
        </button>
      </form>
    </section>
  );
}
