"use client";
import { useEffect, useState } from "react";
import CarCard from "../components/molecules/CarCard";
import { Car } from "../types/car";

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("/api/cars")
      .then((res) => res.json())
      .then((data) => setCars(data));
  }, []);

  const turbo = cars.find((car) => car.slug === "911-turbo");
  const images = turbo?.gallery || [];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (!turbo) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <main className="px-6 py-6 flex-1 text-center">

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {cars
            .filter((car) => car.slug !== "911-turbo", "911-models")
            .map((car) => (
              <CarCard key={car.slug} car={car} />
            ))}
        </div>

        <h2 className="text-4xl font-bold mb-4">Our Fastest Car</h2>

        {images.length > 0 && (
          <div className="max-w-[600px] mx-auto bg-white">
            <img
              src={images[index]}
              alt={`911 Turbo view ${index}`}
              className="h-[400px] w-auto mx-auto object-contain transition duration-500"
            />
            <p className="text-4xl font-black mb-4">{turbo.name}</p>

          </div>    
        )}
          <div className="grid grid-cols-2 md:grid-cols-4 mt-4 max-w-xl mx-auto">
          <div>
            <h4 className="font-semibold">Color:</h4>
            <p className="font-black">Silver</p>
          </div>
          <div>
            <h4 className="font-semibold">Price:</h4>
            <p className="font-black">$245,000</p>
          </div>
          <div>
            <h4 className="font-semibold">Top Speed:</h4>
            <p className="font-black">320 km/h</p>
          </div>
          <div>
            <h4 className="font-semibold">Acceleration:</h4>
            <p className="font-black">2.8 seconds</p>
          </div>
        </div>

        <p className="text-justify text-black mt-2 max-w-xl mx-auto">
        The Porsche 911 Turbo is the pinnacle of performance and precision engineering.
        With a top speed of 320 km/h and acceleration from 0–100 km/h in just 2.8 seconds,
        it redefines speed and luxury in one stunning package. Its Silver finish and
        sleek aerodynamics give it both beauty and power.
        </p>
      </main>
    </div>
  );
}
