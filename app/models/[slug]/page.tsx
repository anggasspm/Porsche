import { notFound } from "next/navigation";

type Props = {
  params: {
    slug: string;
  };
};

export default async function CarDetail({ params }: Props) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/cars`, {
    cache: "no-store",
  });
  const cars = await res.json();

  const car = cars.find((c: any) => c.slug === params.slug);
  if (!car) return notFound();

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <div className="flex flex-col items-center justify-center text-center mt-6">
        <h1 className="text-4xl font-bold mb-2">{car.name}</h1>
        <p className="text-gray-600">{car.description}</p>
        <img src={car.image} alt={car.name} className="mt-10 w-[1000px]" />
        <div className="p-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col">
            <span className="font-semibold">Color:</span>
            <span>{car.color}</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold">Price:</span>
            <span>${car.price.toLocaleString()}</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold">Top Speed:</span>
            <span>{car.topSpeed}</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold">Acceleration:</span>
            <span>{car.acceleration}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
