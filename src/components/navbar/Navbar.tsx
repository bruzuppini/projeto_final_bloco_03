import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <>
      <div className='w-full flex justify-center py-4 bg-blue-600 text-white'>

        <div className="container flex justify-between text-lg mx-8">
          <Link to='/home' className="text-2xl font-bold">Farmácia</Link> 

          <div className='flex gap-4'>
            Home
            Categorias
            Cadastrar Categoria
            Produtos
          </div>
        </div>

      </div>
    </>
  )
}

export default Navbar