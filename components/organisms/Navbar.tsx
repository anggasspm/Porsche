// Navbar.tsx
export default function Navbar() {
  return (
    <nav className="bg-white shadow text-black p-8 mt-5 md:m-5 flex justify-between font-semibold ">
      <div className="font-bold text-lg">PORSCHE</div>
      <div className="space-x-8 mr-5">
        <a href="/" className="hover:underline">Home</a>
        <a href="/models" className="hover:underline">Models</a>
        <a href="/about" className="hover:underline">About</a>
      </div>
    </nav>
  );
}
