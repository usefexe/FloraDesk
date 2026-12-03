const meteocontinair= document.getElementById('meteo-cantinaier')

export function renderLoadingWeather(){
 meteocontinair.innerHTML=''
  const div = document.createElement('div')
 div.classList.add(
  'flex',
"rounded-2xl",
  "border",
  "border-dashed",
  "border-[#b8c7aa]",
  "bg-[#fcfcf8]",
  "px-6",
  "py-12",
  "md:px-10",
  "md:py-16",
  "flex-col",
  "items-center",
  "justify-center",
  "text-center"
);
div.innerHTML=`       <div class="size-20 rounded-full bg-[#edf3e3]
                flex items-center justify-center">

        <div class="size-11 rounded-full
                    border-4 border-[#dce6d2]
                    border-t-[#174a2e]
                    animate-spin">
        </div>

    </div>

   
    <h3 class="mt-6 font-['Source_Serif_4']
               text-[28px] font-semibold text-[#173c29]">

        Chargement de la météo...

    </h3>

    <!-- Description -->
    <p class="mt-3 text-sm leading-relaxed text-[#596058]">

        Récupération des conditions climatiques de votre commune.

    </p>
`
meteocontinair.appendChild(div)
}
