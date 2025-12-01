
export default function FAQPage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Preguntas Frecuentes (FAQ)</h1>
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">¿Cómo puedo crear una cuenta?</h2>
          <p className="mt-2">
            Para crear una cuenta, haz clic en el botón "Registrarse" en la página de inicio y completa el formulario con tus datos.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">¿Olvidé mi contraseña, qué hago?</h2>
          <p className="mt-2">
            Si olvidaste tu contraseña, haz clic en "¿Olvidaste tu contraseña?" en la página de inicio de sesión y sigue las instrucciones para restablecerla.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">¿Cómo puedo reservar una clase?</h2>
          <p className="mt-2">
            Para reservar una clase, navega a la sección de clases, selecciona la clase que deseas y haz clic en "Reservar".
          </p>
        </div>
        </div>
    </div>
  );
}   

