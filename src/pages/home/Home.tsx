import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex justify-center bg-gradient-to-r from-blue-50 to-blue-100">
      <div className="container grid grid-cols-2 items-center bg-white shadow-xl rounded-2xl p-10 gap-8">
        
        <div className="flex flex-col gap-4 items-center justify-center py-4">
          
          <h2 className="text-5xl font-bold text-center text-blue-800 drop-shadow-sm">
            Bem-vindo à Farmácia!
          </h2>

          <p className="text-lg text-center text-blue-600 max-w-md">
            Encontre medicamentos, produtos de saúde e bem-estar com qualidade e segurança.
          </p>

          <div className="flex justify-around gap-4">

            <Link
              to="/categorias"
              className="rounded text-blue-700 border-blue-700 border-2 py-2 px-4 hover:bg-white hover:text-blue-700 transition"
            >
              Ver Categorias
            </Link>

          </div>

        </div>

        <div className="flex justify-center">
          <img
            src="https://img.magnific.com/fotos-gratis/farmaceutico-organizando-medicamentos-em-uma-farmacia_23-2152008079.jpg"
            alt="Farmácia"
            className="w-3/4 rounded-2xl shadow-lg hover:scale-105 transition"
          />
        </div>

      </div>
    </div>
  );
}

export default Home;