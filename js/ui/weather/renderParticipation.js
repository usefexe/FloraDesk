



export function renderPartic(par,umid){
 const article = document.createElement('article')
 article.classList.add(
  "relative",
  "overflow-hidden",
  "rounded-2xl",
  'col-span-4',
  "p-4",
  'sm:col-span-2',
  "min-h-[200px]",
  "bg-gradient-to-br",
  "from-[#f2faff]",
  "to-[#dff1f8]",
  "border",
  "border-[#cce5ef]",
  "shadow-sm",
  "flex",
  "flex-col",
  "justify-between",
  "gap-4",
  "lg:col-span-1",
"min-w-0"
);
article.innerHTML=`  <div class="absolute -bottom-16 -right-10
                            w-56 h-28 rounded-[50%]
                            bg-[#bde4f1]/60
                            -rotate-12 pointer-events-none">
                </div>

                <i class="fa-solid fa-droplet
                          absolute bottom-5 right-5
                          text-[#86cde4]/40 text-xl">
                </i>

                <div class="relative z-10">

                    <div class="flex items-center gap-3">

                        <i class="fa-solid fa-droplet
                                  text-2xl text-[#2499c5]">
                        </i>

                        <h3 class="text-xs font-semibold
                                   uppercase tracking-wide
                                   text-[#245c72]">

                            Précipitations

                        </h3>

                    </div>

                    <p id="meteo-rain"
                       class="font-['Source_Serif_4']
                              text-[28px] font-semibold
                              text-[#173c29] mt-5">

                        ${par} mm

                    </p>

                    <p id="meteo-humidity"
                       class="text-sm leading-relaxed
                              text-[#48758a] mt-2">

                        Humidité relative ${umid}%

                    </p>

                </div>
`
return article
}
 














