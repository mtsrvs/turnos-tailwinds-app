export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left */}
        <p className="text-sm">
          © {new Date().getFullYear()} Mi Empresa. Todos los derechos reservados.
        </p>

        {/* Right links */}
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacidad</a>
          <a href="#" className="hover:text-white transition">Términos</a>
          <a href="#" className="hover:text-white transition">Contacto</a>
        </div>

      </div>
    </footer>
  );
}
