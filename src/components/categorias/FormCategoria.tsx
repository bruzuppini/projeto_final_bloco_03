import { useState } from "react";
import { postCategoria } from "../../services/CategoriaService";

export default function FormCategoria() {

  const [categoria, setCategoria] = useState({
    nome: "",
    descricao: ""
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await postCategoria(categoria);
    alert("Categoria cadastrada!");
    setCategoria({ nome: "", descricao: "" });
  }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto">

      <h1 className="text-4xl text-center my-8 font-bold text-blue-700">
        Cadastrar Categoria
      </h1>

      <form onSubmit={handleSubmit} className="w-1/2 flex flex-col gap-5 bg-white p-6 rounded-xl shadow-md">

        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-medium text-slate-700">
            Nome da Categoria
          </label>
          <input
            type="text"
            placeholder="Digite o nome"
            name="nome"
            value={categoria.nome}
            onChange={handleChange}
            className="border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="descricao" className="font-medium text-slate-700">
            Descrição da Categoria
          </label>
          <input
            type="text"
            placeholder="Descreva a categoria"
            name="descricao"
            value={categoria.descricao}
            onChange={handleChange}
            className="border-2 border-slate-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition w-full"
        >
          Cadastrar
        </button>

      </form>

    </div>
  );
}