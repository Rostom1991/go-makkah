import React from "react";

function SectionTwo() {
  return (
    <div className="sm:w-[90%] w-full mx-auto py-10 ">
      <div className="p-8">
        <h1 className="text-2xl text-rose-900">
          Comment ça se passe concrètement?
        </h1>
        <h2 className="text-sm text-yellow-700">
          La procédure se déroule en plusieurs étapes:
        </h2>
      </div>

      <div className="flex flex-col sm:flex-row justify-around shadow-lg  ">
        <section className="grid sm:grid-cols-3 sm:w-2/3 gap-y-8 place-items-center justify-center p-6 rounded  bg-yellow-100/75 ">
          <div className="bg-white hover:scale-3d hover:scale-95 transition-all ease-in-out duration-500 cursor-pointer border-2 border-gray-50 rounded h-48 w-48 flex flex-col items-center justify-around p-4">
            <div className="bg-yellow-600 h-8 w-8 flex items-center justify-center rounded-full ">
              <span className="text-white font-bold text-xl">1</span>
            </div>
            <h2 className="text-xs text-center">
              Choisir l’agence et le type de pack
            </h2>
            <h4 className="text-[0.5rem] text-gray-700">
              (VIP, confort ou économique).
            </h4>
          </div>
          <div className="bg-white hover:scale-3d hover:scale-95 transition-all ease-in-out duration-500 cursor-pointer border-2 border-gray-50 rounded h-48 w-48 flex flex-col items-center justify-around p-4">
            <div className="bg-yellow-600 h-8 w-8 flex items-center justify-center rounded-full ">
              <span className="text-white font-bold text-xl">2</span>
            </div>
            <h2 className="text-xs">Créer Un Compte Nusuk</h2>
            <h4 className="text-[0.5rem] text-gray-700 leading-4 ">
              soit vous-même avec notre assistance gratuite, soit nous le
              faisons pour vous avec notre pack Sérénité
            </h4>
          </div>
          <div className="bg-white hover:scale-3d hover:scale-95 transition-all ease-in-out duration-500 cursor-pointer border-2 border-gray-50 rounded h-48 w-48 flex flex-col items-center justify-around p-4">
            <div className="bg-yellow-600 h-8 w-8 flex items-center justify-center rounded-full ">
              <span className="text-white font-bold text-xl">3</span>
            </div>
            <h2 className="text-xs">Découvrir Les Offres</h2>
            <h4 className="text-[0.5rem] text-gray-700 ">
              officielles annoncées par les autorités saoudiennes.
            </h4>
          </div>
          <div className="bg-white hover:scale-3d hover:scale-95 transition-all ease-in-out duration-500 cursor-pointer border-2 border-gray-100 rounded h-48 w-48 flex flex-col items-center justify-around p-4">
            <div className="bg-yellow-600 h-8 w-8 flex items-center justify-center rounded-full ">
              <span className="text-white font-bold text-xl">4</span>
            </div>
            <h2 className="text-xs text-center">
              Sélectionner votre pack Hajj
            </h2>
            <h4 className="text-[0.5rem] text-gray-700">
              (nous vous aidons à comparer, décortiquer et vérifier chaque
              détail).
            </h4>
          </div>
          <div className="bg-white hover:scale-3d hover:scale-95 transition-all ease-in-out duration-500 cursor-pointer border-2 border-gray-100 rounded h-48 w-48 flex flex-col items-center justify-around p-4">
            <div className="bg-yellow-600 h-8 w-8 flex items-center justify-center rounded-full ">
              <span className="text-white font-bold text-xl">5</span>
            </div>
            <h2 className="text-xs text-center">
              Alimenter votre portefeuille client
            </h2>
            <h4 className="text-[0.5rem] text-gray-700">
              (le paiement est bloqué sur Nusuk jusqu’à validation).{" "}
            </h4>
          </div>
          <div className="bg-white hover:scale-3d hover:scale-95 transition-all ease-in-out duration-500 cursor-pointer border-2 border-gray-100 rounded h-48 w-48 flex flex-col items-center justify-around p-4">
            <div className="bg-yellow-600 h-8 w-8 flex items-center justify-center rounded-full ">
              <span className="text-white font-bold text-xl">6</span>
            </div>
            <h2 className="text-xs text-center">
              Confirmer l’inscription dès l’ouverture
            </h2>
            <h4 className="text-[0.5rem] text-gray-700">
              une étape cruciale où la rapidité fait toute la différence.
            </h4>
          </div>
        </section>
        <div className="w-1/3 bg-[url('https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover  bg-blend-darken bg-yellow-700/20  "></div>
      </div>
    </div>
  );
}

export default SectionTwo;
