import { getAgronomicAdvice } from "../../utils/metoServices.js";

         
        
         
         export function renderAdvice(cuurnt){
          const article = document.createElement('article')
          article.classList.add(
 "relative",
  "overflow-hidden",
  "flex",
  "flex-col",
  "sm:flex-row",
  "sm:items-center",
  "gap-4",
  'col-span-4',
  "p-5",
  "rounded-2xl",
  "bg-gradient-to-r",
  "from-[#f3f7ed]",
  "to-[#edf3e3]",
  "border",
  "border-[#d4e0c6]"
         );
         article.innerHTML=`
         <i class="fa-solid fa-seedling
                  absolute -bottom-5 right-3
                  text-[110px] text-[#8db374]/15
                  -rotate-12 pointer-events-none">
        </i>


        <!-- Icon -->
        <div class="relative z-10 size-14 shrink-0
                    rounded-xl bg-[#dfeacd]
                    flex items-center justify-center
                    text-[#38752c]">

            <i class="fa-solid fa-seedling text-2xl"></i>

        </div>


        <!-- Content -->
        <div class="relative z-10 sm:pl-4
                    sm:border-l border-[#cbd9bd]">

            <h3 class="font-['Source_Serif_4']
                       text-xl font-semibold text-[#173c29]">

                Consigne agronomique active

            </h3>

            <p id="meteo-advice"
               class="text-sm leading-relaxed
                      text-[#465744] mt-1">

                ${getAgronomicAdvice(cuurnt)}

            </p>

        </div>

         `
         return article
         }
          
