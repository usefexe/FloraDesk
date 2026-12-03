import { getWindDescription, getWindDirection } from "../../utils/metoServices.js";

export function renderWind(vente,derc){
 const article = document.createElement('article')
 article.classList.add(
  "relative",
  "overflow-hidden",
  "rounded-2xl",
  "p-4",
   'col-span-4',
    'sm:col-span-2',
  "min-h-[200px]",
  "bg-gradient-to-br",
  "from-[#f7faf2]",
  "to-[#eaf1dc]",
  "border",
  "border-[#d8e4c9]",
  "shadow-sm",
  "flex",
  "flex-col",
  "justify-between",
  "gap-4",
  "lg:col-span-1",

"min-w-0"
);
article.innerHTML=`<div class="absolute -bottom-16 -right-10
                            w-56 h-28 rounded-[50%]
                            bg-[#d6e5bc]/70
                            -rotate-12 pointer-events-none">
                </div>

                <div class="relative z-10">

                    <div class="flex items-center gap-3">

                        <i class="fa-solid fa-wind
                                  text-2xl text-[#43812d]">
                        </i>

                        <h3 class="text-xs font-semibold
                                   uppercase tracking-wide
                                   text-[#34522a]">

                            Vent

                        </h3>

                    </div>

                    <p id="meteo-wind"
                       class="font-['Source_Serif_4']
                              text-[28px] font-semibold
                              text-[#173c29] mt-5">

                        ${vente} km/h

                    </p>

                    <p class="text-sm leading-relaxed
                              text-[#596b50] mt-2">

                        ${getWindDirection(derc)} · ${getWindDescription(vente)}

                    </p>

                </div>
`
return article
}
 