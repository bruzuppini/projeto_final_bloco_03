import { useEffect, useState } from "react";
import CardCategoria from "./CardCategoria";
import type { Categoria } from "../../models/Categoria";
import { getCategorias, deleteCategoria } from "../../services/CategoriaService";

function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  async function buscarCategorias() {
    try {
      const res = await getCategorias();
      setCategorias(res.data);
    } catch (error) {
      console.log("Erro ao buscar categorias", error);
    }
  }

  async function deletarCategoria(id: number) {
    try {
      await deleteCategoria(id);
      await buscarCategorias();
    } catch (error) {
      console.log("Erro ao deletar categoria", error);
    }
  }

  useEffect(() => {
    buscarCategorias();
  }, []);

  return (
    <div className="flex justify-center w-full my-4">
      <div className="container flex flex-col">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {categorias.map((categoria) => (
            <CardCategoria
              key={categoria.id}
              categoria={categoria}
              onDelete={deletarCategoria}
            />
          ))}

        </div>

      </div>
    </div>
  );
}

export default ListaCategorias;