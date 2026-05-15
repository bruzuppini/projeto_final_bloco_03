function Home() {
  return (
    <>
      <div className="bg-white flex justify-center">
        <div className="container grid grid-cols-2 text-white">
          
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            
            <h2 className="text-5xl font-bold text-center text-blue-700">
              Bem-vindo à Farmácia!
            </h2>

            <p className="text-xl text-center text-blue-700">
              Encontre medicamentos, produtos de saúde e bem-estar com qualidade e segurança.
            </p>

            <div className="flex justify-around gap-4">
              <div className="rounded text-blue-700 border-blue-700 border-2 py-2 px-4 hover:bg-white hover:text-blue-700 transition">
                Ver Categorias
              </div>
            </div>

          </div>

          <div className="flex justify-center">
            <img
              src="https://img.magnific.com/fotos-gratis/farmaceutico-organizando-medicamentos-em-uma-farmacia_23-2152008079.jpg?t=st=1778851043~exp=1778854643~hmac=39219c8081f42bab7b1b4b9fddd33c4ae531078331fa5e871e3f89c64cbdd46d&w=1480"
              alt="Farmácia"
              className="w-2/3"
            />
          </div>

        </div>
      </div>
    </>
  )
}

export default Home