import { Link } from "react-router-dom";
import type { Categoria } from "../../models/Categoria";

interface Props {
  categoria: Categoria;
  onDelete?: (id: number) => void;
}

function CardCategoria({ categoria, onDelete }: Props) {
  return (
    <div className="bg-white shadow-md hover:shadow-xl transition rounded-2xl overflow-hidden flex flex-col">

      <header className="py-3 px-6 bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold text-xl">
        {categoria.nome}
      </header>

      <p className="p-6 text-lg text-slate-700 bg-slate-50 flex-1">
        {categoria.descricao}
      </p>

      <div className="flex border-t">

        <Link
          to={`/categorias/editar/${categoria.id}`}
          className="w-full flex items-center justify-center py-3 bg-blue-500 text-white font-semibold hover:bg-blue-700 transition"
        >
          Editar
        </Link>

        <button
          onClick={() => {
            if (confirm("Tem certeza que deseja deletar essa categoria?")) {
              onDelete?.(categoria.id);
            }
          }}
          className="w-full flex items-center justify-center py-3 bg-red-600 text-white font-semibold hover:bg-red-800 transition cursor-pointer"
        >
          Deletar
        </button>

      </div>
    </div>
  );
}

export default CardCategoria;