         
         import { getUVInfo } from "../../utils/metoServices.js";
         
         export function renderRayonemnt(rv){
          const article = document.createElement('article')
          article.classList.add(
           "relative",
           "overflow-hidden",
           "rounded-2xl",
           "p-4",
           'md:col-span-2',
             'sm:col-span-4',
           "min-h-[200px]",
           "bg-gradient-to-br",
           "from-[#fffcf1]",
           "to-[#fff0ce]",
           "border",
           "border-[#f0dfb5]",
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
                            bg-[#ffdc87]/50
                            -rotate-12 pointer-events-none">
                </div>

                <div class="relative z-10">

                    <div class="flex items-center gap-3">

                        <i class="fa-regular fa-sun
                                  text-2xl text-[#e9a317]">
                        </i>

                        <h3 class="text-xs font-semibold
                                   uppercase tracking-wide
                                   text-[#866423]">

                            Rayonnement

                        </h3>

                    </div>

                    <p id="meteo-uv"
                       class="font-['Source_Serif_4']
                              text-[28px] font-semibold
                              text-[#173c29] mt-5">

                        Indice UV ${rv} -  ${getUVInfo(rv).level}

                    </p>
                     
                    <p class="text-sm leading-relaxed
                              text-[#79683e] mt-2">

                        
                         ${getUVInfo(rv).advice}

                    </p>

                </div>
         `
         return article
         }
          
         
