import React from "react";

function SectionOne() {
  return (
    <div className="flex flex-col sm:flex-row gap-6 w-[90%] mx-auto   my-6">
      <section className="  p-12 flex flex-col bg-white border-1 border-gray-200 gap-8 w-full  sm:w-4/5">
        <div className="flex flex-col  bg-amber-50 hover:scale-[99%] ease-in-out transition mb-4 shadow-amber-100 shadow-xl p-6 border-2 border-gray-50 gap-6">
          <h1 className="text-blue-900 font-medium text-lg">
            ⁠Le Contexte Du Hajj Aujourd’hui
          </h1>
          <p className="text-[0.6rem] max-w-xl font-light tracking-wider leading-5 text-gray-700">
            Depuis plusieurs années, l’Arabie Saoudite a mis en place un système
            centralisé de gestion du Hajj appelé Nusuk. Toutes les inscriptions
            et tous les packages Hajj passent par ce portail officiel. Les
            agences saoudiennes agréées y proposent leurs offres, souvent en
            partenariat avec des agences françaises de confiance comme
            GO-MAKKAH.
          </p>
          <p className="text-[0.6rem] font-light tracking-wide leading-5 text-gray-700">
            Notre rôle est de vous aider à naviguer dans ce système complexe, à
            choisir le pack qui correspond le mieux à vos attentes, et à
            sécuriser votre inscription dans les meilleures conditions.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <h1 h1 className="text-blue-900 font-medium">
            Problémes Rencontrées et Solutions
          </h1>
          <p className="text-[0.6rem] max-w-xl font-light tracking-wider leading-5 text-gray-700">
            En tant qu’agence de voyage française spécialisée dans
            l’accompagnement au Hajj, nous avons constaté plusieurs obstacles
            techniques et humains récurrents depuis la mise en place de la
            plateforme Nusuk. Nos constats reposent sur des retours concrets de
            clients ainsi que sur les observations partagées au sein des réseaux
            professionnels.
          </p>
          <h3 className="text-yellow-700 font-medium text-xs">
            Volume important de comptes… mais conversion imparfaite
          </h3>
          <p className="text-[0.6rem] max-w-xl font-light tracking-wider leading-5 text-gray-700">
            Nous avons entendu que près de 100 000 comptes ont été créés en
            France sur la plateforme Nusuk durant la période d’ouverture des
            inscriptions. Ce chiffre reste à être confirmé officiellement, mais
            il illustre une forte mobilisation initiale. Toutefois, en 2023,
            seuls 7 000 à 8 000 pèlerins français ont effectivement pu accomplir
            le Hajj — selon les statistiques recueillies ([turn0search7]). En
            conséquence : un grand nombre d’inscriptions restent non finalisées,
            qu’il s’agisse d’erreurs techniques, de validation stoppée, ou de
            paiement non abouti.
          </p>
          <h3 className="text-yellow-700 font-medium text-xs">
            Difficultés techniques rencontrées
          </h3>
          <p className="text-[0.6rem] max-w-xl font-light tracking-wider leading-5 text-gray-700">
            Nos clients nous ont rapporté plusieurs cas problématiques,
            notamment : Connexion interrompue au moment du paiement ou de la
            validation du forfait. Forfait visible comme disponible, qui devient
            soudainement inaccessible au final. Dépôt dans l’e-wallet effectué,
            sans validation immédiate ni retour clair, générant une incertitude
            dommageable.
          </p>
          <h3 className="text-yellow-700 font-medium text-xs">
            Stress généralisé et absence de soutien francophone
          </h3>
          <p className="text-[0.6rem] max-w-xl font-light tracking-wider leading-5 text-gray-700">
            Certains candidats ont dû recommencer tout le processus à plusieurs
            reprises. D’autres ont vu leur réservation validée… puis annulée
            sans explication. L’absence ou la lenteur d’un support en français a
            fait perdre un temps précieux à plusieurs d’entre eux.
          </p>
          <p className="text-[0.6rem] max-w-xl font-light tracking-wider leading-5 text-gray-700">
            Ces observations traduisent une réalité : le passage de
            l’inscription à l’accès effectif au Hajj reste trop aléatoire, même
            pour des candidats préparés. Cela justifie pleinement la valeur
            ajoutée de votre agence — une présence rassurante, opérationnelle et
            parfaitement alignée sur les attentes des pèlerins français.
          </p>
        </div>
      </section>
      <section className="sm:w-1/5 w-full mx-auto  flex flex-col items-center justify-around  ">
        <div className="bg-yellow-700/70 p-6  rounded text-white flex flex-col  items-center justify-center gap-4">
          <div className="flex  items-center justify-center gap-4 ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 17 16">
              <g fill="white" fill-rule="evenodd">
                <path d="M9.005 12.094c-1.442 0-2.907-.856-3.762-1.989c-4.102 0-4.226 5.86-4.226 5.86h15.975s.322-5.886-4.291-5.886c-.854 1.147-2.254 2.015-3.696 2.015zm3.436-7.025c0 1.686-1.539 4.91-3.439 4.91c-1.897 0-3.437-3.225-3.437-4.91s1.539-3.053 3.437-3.053c1.9.001 3.439 1.369 3.439 3.053z" />
                <path d="M13.975 3.614c0-.316-.44-.571-.986-.573V2.39c0-.097.037-2.368-3.975-2.368c-4.01 0-3.973 2.271-3.973 2.368v.674c-.01 0-.018-.003-.027-.003c-.543 0-.98.251-.98.562v2.754c0 .309.438.561.98.561s.982-.252.982-.561V3.623c0-.043-.027-.082-.043-.122V2.75c0-.069-.288-1.783 3.061-1.783c3.35 0 3.002 1.714 3.002 1.783v.791c-.006.025-.025.047-.025.073v2.817c0 .317.443.574.992.574c.012 0 .021-.004.033-.004V8.03h-.984V9h1.953l-.01-5.386z" />
              </g>
            </svg>
            <span className="font-light text-white">Support Téléphonique</span>
          </div>
          <div className="flex flex-col  gap-4">
            <p className="text-[0.5rem]">
              GO-MAKKAH vous offre hotline support NUSUK
            </p>
            <span className="text-xl font-bold underline underline-offset-4 ">
              01 49 87 70 21
            </span>
            <span className="text-[0.5rem]"> Ligne ouvert 24h/2h</span>
            <span className="text-[0.5rem]">
              {" "}
              Avec la langue Arabe et Français
            </span>
          </div>
        </div>
        <div className="    ">
          <div className="flex flex-col bg-white p-6 border-1 border-gray-200 items-center justify-center gap-4 ">
            <div>
              <h1 className="text-sm text-center text-rose-800">
                Compte Nusuk bloqué à la création?
              </h1>
            </div>
            <div className="bg-gray-50/30 flex flex-col gap-2 border-1 border-gray-200 p-2">
              <h1 className="text-sm text-blue-900">Introduction</h1>
              <p className="text-[0.5rem] leading-4 text-gray-700">
                Chaque année, de nombreux pèlerins français rencontrent des
                difficultés dès la première étape : la création du compte sur la
                plateforme Nusuk. Sans ce compte, impossible d’accéder aux
                packages du Hajj.
              </p>
            </div>
            <div className="bg-gray-50/30 flex flex-col gap-2 border-1 border-gray-200 p-2">
              <h1 className="text-sm text-blue-900">Causes Fréquentes</h1>
              <p className="text-[0.5rem] leading-4 text-gray-700">
                • Informations personnelles mal saisies (nom, numéro de
                passeport). • Adresse email ou numéro de téléphone non validés.
                • Tentatives multiples entraînant un blocage automatique.
              </p>
            </div>
            <div className="bg-gray-50/30 flex flex-col gap-2 border-1 border-gray-200 p-2">
              <h1 className="text-sm text-blue-900">Solutions Possibles</h1>
              <p className="text-[0.5rem] leading-4 text-gray-700">
                1. Vérifiez que vos données correspondent exactement au
                passeport (majuscules, accents). 2. Utilisez un numéro de
                téléphone valide (idéalement un portable international).
              </p>
              <span className="text-[0.4rem] text-yellow-700">
                Afficher la suite ?
              </span>
            </div>
            <div>
              <h1 className="text-xs text-rose-800">
                ⁠Carte bancaire refusée par Nusuk?
              </h1>
            </div>
            <div>
              <h1 className="text-xs text-rose-800">
                ⁠Forfait confirmé puis annulé sur Nusuk?
              </h1>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SectionOne;
