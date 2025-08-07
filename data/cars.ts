import { Car } from "@/types/car";

export const cars: Car[] = [
  {
    slug: "911-carrera",
    name: "Porsche 911 Carrera",
    description: "A timeless icon of performance and design.",
    image: "/car/911.avif",
    video: "/car/911.mp4",
    color: "Jet Black Metallic",
    price: 123456,
    topSpeed: "310 km/h",
    acceleration: "3.4 seconds"
  },
  {
    slug: "718-cayman",
    name: "Porsche 718 Cayman",
    description: "Electric. Emotional. Sporty.",
    image: "/car/718.avif",
    video: "/car/718.mp4",
    color: "Racing Red",
    price: 98500,
    topSpeed: "275 km/h",
    acceleration: "4.9 seconds"
  },
  {
    slug: "gt3rs",
    name: "Porsche GT3RS",
    description: "Coolest car design.",
    image: "/car/gt3.avif",
    video: "/car/gt3.mp4",
    color: "Crayon Gray",
    price: 225000,
    topSpeed: "296 km/h",
    acceleration: "3.2 seconds"
  },
  {
    slug: "911-turbo",
    name: "Porsche 911 Turbo",
    description: "Our fastest beast ever built.",
    image: "/car/911-turbo.avif",
    video: "/car/911-turbo.mp4",
    color: "Silver",
    price: 245000,
    topSpeed: "320 km/h",
    acceleration: "2.8 seconds",
    gallery: [
      "/car/911-turbo-front.avif",
      "/car/911-turbo-left-side.avif",
      "/car/911-turbo-back.avif",
      "/car/911-turbo-right-side.avif"
    ]
  }
]
