import Image from "next/image";

export default function Hero({ nama, tagline }) {
  return (
    <section className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
      <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-full border-4 border-aksen">
        <Image
          src="/chimey.jpeg"
          alt={`Foto profil ${nama}`}
          fill
          sizes="176px"
          priority
          className="object-cover object-[50%_72%]"
        />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-utama md:text-5xl">Halo, saya {nama}!</h1>
        <p className="mt-3 text-lg text-gray-700">{tagline}</p>
      </div>
    </section>
  );
}