export default function Footer() {
  return (
    <footer className="bg-black/80 text-white text-center py-6 ">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Porsche. All rights reserved.
      </p>
    </footer>
  );
}
