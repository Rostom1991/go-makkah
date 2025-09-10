import React from "react";

function SectionThree() {
  return (
    <div className="py-8 px-20 flex flex-col gap-6 sm:w-2/3">
      <h1 className="text-lg text-blue-800">
        Tout savoir sur nos formules Hajj Go-Makkah
      </h1>
      <div className="flex flex-col items-start ">
        <div className="bg-white p-6 border-1 my-2 border-gray-200">
          <h3 className="text-yellow-700 text-sm">Notre formule Hajj VIP</h3>
          <p className="text-[0.5rem] leading-4 text-gray-800">
            Profitez d’un{" "}
            <span className="font-bold">hébergement 5★ à Abraj Al Beit</span> ou
            Jabal Omar, avec transferts en TGV pour un confort optimal. Votre
            séjour inclut aussi un campement à Minâ ( Al Kabch ) , pour vivre
            pleinement les rites du Hajj dans les meilleures conditions.
          </p>
        </div>
        <div className="bg-white p-6 border-1 my-2 border-gray-200">
          <h3 className="text-yellow-700 text-sm">Notre formule Hajj COFORT</h3>
          <p className="text-[0.5rem] text-gray-800 leading-4">
            Séjournez dans des{" "}
            <span className="font-bold">hôtels 5★ à Jabal Omar</span>, profitez
            de transferts en TGV rapides et confortables, et vivez les rites du
            Hajj avec un campement à Minâ, dans la zone d’Al Kabch ou Mouayssem,
            pour une expérience spirituelle inoubliable
          </p>
        </div>
        <div className="bg-white p-6 border-1 my-2 border-gray-200">
          <h3 className="text-yellow-700 text-sm">
            Notre formule Hajj ECONOMIQUE
          </h3>
          <p className="text-[0.5rem] text-gray-800 leading-4">
            Séjour en{" "}
            <span className="font-bold">
              {" "}
              hôtels 4 ou 5★ situés à seulement 1–2 km du Haram
            </span>
            , avec transferts en TGV ou en bus pour plus de confort. Le
            programme inclut également un campement à Minâ, dans la zone d’Al
            Mouayssem, afin de vivre pleinement les rites du Hajj.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SectionThree;
