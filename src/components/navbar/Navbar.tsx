import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className='w-full bg-gradient-to-r from-blue-700 to-blue-500 shadow-md'>

      <div className="container mx-auto flex justify-between items-center py-4 px-6 text-white">

        <Link to='/' className="text-2xl font-bold tracking-wide hover:scale-105 transition">
          Farmácia
        </Link>

        <div className='flex items-center gap-6'>

          <Link to='/' className="hover:text-gray-200 transition">
            Home
          </Link>

          <Link to='/categorias' className="hover:text-gray-200 transition">
            Categorias
          </Link>

          <Link to='/categorias/nova' className="bg-white text-blue-600 px-4 py-2 rounded-full font-semibold hover:bg-blue-100 transition">
            Cadastrar Categoria
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Navbar;