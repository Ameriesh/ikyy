
export default function Home() {
  return (
    <>
      <section className="p-8">
      {/* Le titre qui claque avec Archivo Black */}
      <h2 className="font-display text-6xl uppercase leading-none tracking-tighter text-primary">
        Nouveautés 237
      </h2>
      
      {/* Le texte fluide avec Montserrat */}
      <h1 className="font-sans text-lg mt-4 text-black max-w-md">
        Découvrez les derniers hits de Douala à Garoua, sélectionnés 
        spécialement pour vous par nos curateurs.
      </h1>
      <p className="font-display ">TEST ARCHIVO BLACK</p>
      <p className="font-sans font-bold">Test Montserrat Bold</p>
      <p className="font-sans font-normal">Test Montserrat Regular</p>
    </section>
    </>
  );
}
