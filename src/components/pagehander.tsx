// src/components/PageHeader.tsx

interface PageHeaderProps {
  titulo: string;
  descripcion: string;
  subTitulo: string;
  texto: string;
}

export default function PageHeader({ titulo, descripcion, subTitulo, texto }: PageHeaderProps) {
  return (
    <div className="space-y-6">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-bold">{titulo}</h1>
        <p className="text-gray-600">{descripcion}</p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold mb-2">{subTitulo}</h2>
        <p className="text-gray-700">{texto}</p>
      </section>
    </div>
  );
}
