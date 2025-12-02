// src/components/StudentCard.tsx

interface StudentCardProps {
  nombre: string;
  programa: string;
  imagen: string;
  descripcion: string;
}

export default function StudentCard({
  nombre,
  programa,
  imagen,
  descripcion,
}: StudentCardProps) {
  return (
    <div className="bg-red shadow-lg rounded-xl p-6 flex flex-col items-center text-center">
      <img
        src={imagen}
        alt={nombre}
        className="w-32 h-32 rounded-full object-cover mb-4 shadow"
      />

      <h2 className="text-2xl font-semibold">{nombre}</h2>
      <p className="text-gray-500">{programa}</p>

      <p className="mt-4 text-gray-700">{descripcion}</p>
    </div>
  );
}
