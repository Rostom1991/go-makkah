import React from "react";
import { useNavigate } from "react-router-dom";

function Subscribe() {
  const navigate = useNavigate();
  const handleSubscribe = () => {
    navigate("/subscribe");
  };
  return (
    <div className=" flex flex-col items-center gap-12 p-12 sm:w-[70%] mx-auto ">
      <h1 className="font-light tracking-widest text-xl uppercase">
        ⁠Deux Formules Adaptées à Vos Besoins
      </h1>
      <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-6">
        <section className=" py-3 bg-gradient-to-l hover:scale-105 transition-all ease-in-out duration-300 from-green-200 to-white border-1 gap-2 flex flex-col  rounded border-blue-200  sm:w-1/2">
          <div className="flex items-center justify-around relative">
            <div className="bg-green-600  rounded-r-full shadow-lg shadow-green-700 absolute left-0  flex items-center justify-center p-2">
              <span className="text-white text-[0.6rem] font-medium">
                Pack Gratuit
              </span>
            </div>
            <h2 className="text-[1rem] font-bold ml-10 text-blue-900 p-4 ">
              Hajj Assistance{" "}
              <span className="font-bold text-black">GO-Makkah</span>  
            </h2>
          </div>
          <div className="w-full bg-green-600 flex items-center justify-center p-1">
            <span className=" text-[0.6rem] tracking-wider text-white">
              7% de nos client ont le choisis
            </span>
          </div>
          <div className="flex flex-col p-6 gap-4">
            <p className="text-[0.5rem]">
              * Nous vous inscrivons sur notre groupe whatsup d’information &
              assistance
            </p>

            <p className="text-[0.5rem]">
               * Nous vous envoyons nos formules Hajj 2026
            </p>
            <p className="text-[0.5rem]">
              * Vous créez par vous-même votre compte Nusuk
            </p>
            <p className="text-[0.5rem]">
              * Vous réservez une de nos formules {" "}
            </p>
            <p className="text-[0.5rem]">
              * Vous nous envoyez votre passeport et la formule confirmée{" "}
            </p>
          </div>
          <div className="w-1/2 mx-auto  my-4">
            <button
              onClick={handleSubscribe}
              className="bg-blue-700 px-8 py-2 transition-all duration-300 ease-in-out hover:bg-blue-900 cursor-pointer text-white text-[0.6rem] tracking-wide">
               Inscrivez-vous vite!
            </button>
          </div>
        </section>
        <section className=" py-3 bg-gradient-to-l hover:scale-105 transition-all ease-in-out duration-300 from-yellow-200 to-white border-1 gap-2 flex flex-col  rounded border-blue-200  sm:w-1/2">
          <div className="flex items-center justify-around relative">
            <div className="bg-yellow-600  rounded-r-full shadow-lg shadow-yellow-700 absolute left-0  flex items-center justify-center p-2">
              <span className="text-white text-[0.6rem] font-medium">
                250 EUR
              </span>
            </div>
            <h2 className="text-[1rem] font-bold text-yellow-800 p-4 ">
              Hajj Sérinité
              <span className="font-bold text-black"> GO-Makkah</span>  
            </h2>
          </div>
          <div className="w-full bg-yellow-600 flex items-center justify-center p-1">
            <span className=" text-[0.6rem] tracking-wider text-white">
              80% de nos client ont le choisis
            </span>
          </div>
          <div className="flex flex-col p-6 gap-4">
            <p className="text-[0.5rem]">
              * Nous vous inscrivons sur notre groupe whatsup d’information &
              assistance
            </p>

            <p className="text-[0.5rem]">
               * Nous créons et gérons pour vous votre compte NUSUK
            </p>
            <p className="text-[0.5rem]">
              * Nous gérons la réservation de votre hajj jusqu’au bout 
            </p>
            <p className="text-[0.5rem]">
              * Vous réservez une de nos formules {" "}
            </p>
            <p className="text-[0.5rem]">
              * Nous vous envoyons nos formules Hajj 2026
            </p>
          </div>
          <div className="w-1/2 mx-auto  my-4">
            <button
              onClick={handleSubscribe}
              className="bg-yellow-600 hover:bg-yellow-800 transition-all duration-300 ease-in-out cursor-pointer px-8 py-2 text-white text-[0.6rem] tracking-wide">
               Inscrivez-vous vite!
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Subscribe;
