export const weatherConditions = {
    0:  { text: "Ciel dégagé", icon: "fa-sun" },
    1:  { text: "Principalement dégagé", icon: "fa-cloud-sun" },
    2:  { text: "Partiellement nuageux", icon: "fa-cloud-sun" },
    3:  { text: "Ciel couvert", icon: "fa-cloud" },

    45: { text: "Brouillard", icon: "fa-smog" },
    48: { text: "Brouillard givrant", icon: "fa-smog" },

    51: { text: "Bruine légère", icon: "fa-cloud-rain" },
    53: { text: "Bruine modérée", icon: "fa-cloud-rain" },
    55: { text: "Bruine dense", icon: "fa-cloud-rain" },
    56: { text: "Bruine verglaçante légère", icon: "fa-cloud-rain" },
    57: { text: "Bruine verglaçante dense", icon: "fa-cloud-rain" },

    61: { text: "Pluie faible", icon: "fa-cloud-rain" },
    63: { text: "Pluie modérée", icon: "fa-cloud-rain" },
    65: { text: "Pluie forte", icon: "fa-cloud-showers-heavy" },
    66: { text: "Pluie verglaçante faible", icon: "fa-cloud-rain" },
    67: { text: "Pluie verglaçante forte", icon: "fa-cloud-showers-heavy" },

    71: { text: "Neige faible", icon: "fa-snowflake" },
    73: { text: "Neige modérée", icon: "fa-snowflake" },
    75: { text: "Neige forte", icon: "fa-snowflake" },
    77: { text: "Grains de neige", icon: "fa-snowflake" },

    80: { text: "Averses faibles", icon: "fa-cloud-rain" },
    81: { text: "Averses modérées", icon: "fa-cloud-rain" },
    82: { text: "Averses violentes", icon: "fa-cloud-showers-heavy" },

    85: { text: "Averses de neige faibles", icon: "fa-snowflake" },
    86: { text: "Averses de neige fortes", icon: "fa-snowflake" },

    95: { text: "Orage", icon: "fa-cloud-bolt" },
    96: { text: "Orage avec grêle légère", icon: "fa-cloud-bolt" },
    97: { text: "Orage violent", icon: "fa-cloud-bolt" },
    99: { text: "Orage avec forte grêle", icon: "fa-cloud-bolt" }
};

export function renderTempuratue(tmp,ville,wthrcode){
 const div = document.createElement('div')
 div.classList.add(
 "lg:col-span-1",
  'col-span-4',
  "relative",
  "overflow-hidden",
  "min-h-[220px]",
  "rounded-2xl",
  "p-5",
    'sm:col-span-4',
  "bg-gradient-to-br",
  "from-[#fdfcf8]",
  "to-[#f9edce]",
  "border",
  "border-[#eadfc8]",
  "shadow-sm",
  "flex",
  "flex-col",
  "justify-between"
);
div.innerHTML=` <div class="absolute bottom-0 right-0
                        w-[60%] h-full pointer-events-none
                        bg-[url('../imgs/greenhouse.png')]
                        bg-no-repeat bg-right-bottom bg-contain">
            </div>

            <!-- Soleil décoratif -->
            <div class="absolute top-5 right-5
                        size-10 rounded-full bg-[#ffda6b]
                        shadow-[0_0_25px_rgba(255,203,75,0.4)]">
            </div>


            <!-- Localisation -->
            <div class="relative z-10">

                <div class="flex items-center gap-2
                            text-sm text-[#596058]">

                    <i class="fa-solid fa-location-dot"></i>

                    Localisation

                </div>

                <h3 id="meteo-location"
                    class="font-['Source_Serif_4']
                           text-lg font-semibold
                           text-[#173c29] mt-1 pr-10">

                    ${ville}

                </h3>

            </div>


            <!-- Température -->
            <div class="relative z-10 mt-5">

                <span id="meteo-temperature"
                      class="font-['Source_Serif_4']
                             text-[56px] md:text-[64px]
                             leading-none font-semibold
                             text-[#173c29]">

                    ${tmp} °C

                </span>

                <div class="flex items-center gap-3 mt-4">

                    <i class="fa-solid ${weatherConditions[wthrcode].icon}
                              text-3xl text-[#e9a317]">
                    </i>

                    <span id="meteo-condition"
                          class="text-sm font-medium text-[#596058]">

                        ${weatherConditions[wthrcode].text}

                    </span>

                </div>

            </div>
`
return div
}
   