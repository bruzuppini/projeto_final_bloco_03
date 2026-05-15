import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCategoriaById, putCategoria } from "../../services/CategoriaService";

export default function FormCategoriaEdit() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [categoria, setCategoria] = useState({
    nome: "",
    descricao: ""
  });

  useEffect(() => {
    async function buscarCategoria() {
      if (id) {
        const res = await getCategoriaById(Number(id));
        setCategoria(res.data);
      }
    }

    buscarCategoria();
  }, [id]);

  function handleChange(e: any) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e: any) {
    e.preventDefault();

    await putCategoria(Number(id), categoria);

    alert("Categoria atualizada!");
    navigate("/categorias");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

      <div className="w-full max-w-xl bg-white shadow-md rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          Editar Categoria
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            name="nome"
            value={categoria.nome}
            placeholder="Nome"
            onChange={handleChange}
            className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:border-blue-500"
          />

          <textarea
            name="descricao"
            value={categoria.descricao}
            placeholder="Descrição"
            onChange={handleChange}
            rows={5}
            className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
          />

          <button className="bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-800 transition">
            Atualizar
          </button>

        </form>

      </div>
    </div>
  );
}