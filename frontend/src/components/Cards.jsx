import React from "react";

function Cards() {
  return (
    <div className="w-[90%] mx-auto p-8">
      <h1 className="text-center p-8 text-yellow-700 font-medium text-2xl tracking-wider">
        Pourquoi Choisir GO Makkah?
      </h1>
      <section className="grid grid-cols-1 place-items-center sm:gap-0 gap-6 sm:grid-cols-5">
        <div className="h-48 hover:scale-101 hover:cursor-pointer transition-all ease-in-out duration-300 w-48 flex items-end  p-4 bg-blend-color bg-black/30  rounded bg-cover bg-no-repeat bg-[url('https://www.reviewofreligions.org/wp-content/uploads/2023/07/kaaba-june-1024x1024.jpg')] ">
          <span className="text-white text-[0.7rem] leading-4">
            Une expérience de plus de 10 ans dans l’organisation de voyages
            spirituels.
          </span>
        </div>
        <div className="h-48 hover:scale-101 hover:cursor-pointer transition-all ease-in-out duration-300 w-48 flex items-end  p-4 bg-blend-color bg-black/30  rounded bg-cover bg-no-repeat bg-[url('https://voyeglobal.com/wp-content/uploads/2025/05/ChatGPT-Image-May-26-2025-09_52_13-AM.jpg')] ">
          <span className="text-white text-[0.7rem] leading-4">
            Des partenariats solides et fiables avec des agences saoudiennes
            agréées.
          </span>
        </div>
        <div className="h-48 hover:scale-101 hover:cursor-pointer transition-all ease-in-out duration-300 w-48 flex items-end  p-4 bg-blend-color bg-black/30  rounded bg-cover bg-no-repeat bg-[url('https://play-lh.googleusercontent.com/ZFyv9M-B5SBtJRvPh1dhCpn6p7pwPTHZvng-vHFd8VplbRxgXA-s0VDUVUeFdYIUyQ')] ">
          <span className="text-white text-[0.7rem] leading-4">
            Un taux de réussite exceptionnel pour les inscriptions Hajj.
          </span>
        </div>
        <div className="h-48 hover:scale-101 hover:cursor-pointer transition-all ease-in-out duration-300 w-48 flex items-end  p-4 bg-blend-color bg-black/30  rounded bg-cover bg-no-repeat bg-[url('https://www.aljazeera.com/wp-content/uploads/2024/06/AP24167168436100-1718449905.jpg?w=770&resize=770%2C513&quality=80')] ">
          <span className="text-white text-[0.7rem] leading-4">
            Accompagnement humain et spirituel avant, pendant et après le Hajj.
          </span>
        </div>
        <div className="h-48 hover:scale-101 hover:cursor-pointer transition-all ease-in-out duration-300 w-48 flex items-end  p-4 bg-blend-color bg-black/30  rounded bg-cover bg-no-repeat bg-[url('https://www.livemint.com/lm-img/img/2024/06/14/original/Saudi-Arabia-Hajj-0_1718334136462.jpg')] ">
          <span className="text-white text-[0.7rem] leading-4">
            La garantie d’un suivi premium et personnalisé.
          </span>
        </div>
      </section>
    </div>
  );
}

export default Cards;
