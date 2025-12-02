// src/components/CityCard.tsx
import Link from "next/link";
import ImageWrapper from "./ImageWrapper";

interface CityCardProps {
  nombre: string;
  titulo: string;
  imagen: string;
}

export default function CityCard({ nombre, titulo, imagen }: CityCardProps) {
  return (
    <Link href={`/proyecto/ciudades/${nombre}`} className="block">
      <div className="cursor-pointer bg-white rounded-xl shadow-md p-3 hover:shadow-xl transition h-full flex flex-col">
        <div className="mb-4">
          <ImageWrapper src={imagen} alt={titulo} />
        </div>

        <h2 className="text-xl font-semibold text-center mt-auto">{titulo}</h2>
      </div>
    </Link>
  );
}



