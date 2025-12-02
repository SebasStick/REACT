interface SectionTitleProps {
  titulo: string;
}

export default function SectionTitle({ titulo }: SectionTitleProps) {
  return (
    <h1 className="text-3xl font-bold mb-6">
      {titulo}
    </h1>
  );
}
