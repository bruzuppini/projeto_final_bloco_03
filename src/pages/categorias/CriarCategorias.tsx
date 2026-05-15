import FormCategoria from "../../components/categorias/FormCategoria";

export default function FormCategoriaPage() {
  return (
    <div className="min-h-screen flex justify-center bg-gradient-to-r from-blue-50 to-blue-100 p-6">

      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
          Cadastrar Categoria
        </h1>

        <FormCategoria />

      </div>

    </div>
  );
}