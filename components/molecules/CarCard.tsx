"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CarCard({ car }: { car: any }) {
  const router = useRouter();
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div
      onClick={() => router.push(`/models/${car.slug}`)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="
       p-4 rounded-lg cursor-pointer hover:shadow-lg flex flex-col justify-between min-h-[250px] bg-gray-200"
    >
      <div className="relative w-full h-[200px] mb-4 rounded-md overflow-hidden">

      <video
        src={car.video}
        autoPlay
        muted
        loop
        className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-300 ${
          isHovering ? "opacity-100" : "opacity-0"
        }`}
      />

      <img
        src={car.image}
        alt={car.name}
        className={`absolute top-0 left-0 w-full h-full object-contain transition-opacity duration-300 ${
          isHovering ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>

      <div className="mt-auto">
        <h2 className="text-xl font-semibold">{car.name}</h2>
        <p className="text-sm text-gray-600">{car.description}</p>
      </div>
    </div>
  );
}
