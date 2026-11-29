export default function Footer() {
  const tahun = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-utama px-4 py-6 text-center text-white">
      <p>&copy; {tahun} Chang Nara Chimey Sanladys</p>
    </footer>
  );
}