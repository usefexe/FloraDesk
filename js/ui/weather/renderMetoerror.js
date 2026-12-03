const meteocontinair= document.getElementById('meteo-cantinaier')

export function renderMeteoError(msg){
 meteocontinair.innerHTML=''
  const div = document.createElement('div')
 div.classList.add(
     "rounded-2xl",
     "border",
     "border-dashed",
     "border-[#ef9d8f]",
     "bg-[#fff8f6]",
     "px-6",
     "py-12",
     "md:px-10",
     "md:py-16",
     "flex",
     "flex-col",
     "items-center",
     "justify-center",
     "text-center"
);
div.innerHTML=`    <div class="size-20 rounded-full bg-[#fde7e1]
                flex items-center justify-center text-[#d35b3f]">
        <i class="fa-solid fa-circle-exclamation text-[34px]"></i>
    </div>

    <h3 class="mt-6 font-['Source_Serif_4']
               text-[32px] leading-tight font-semibold text-[#173c29]">
        ${msg.text} 
       
    </h3>

    <p class="mt-3 max-w-[720px]
              text-[16px] leading-7 text-[#596058]">
         ${msg.raison} 
    </p>`
meteocontinair.appendChild(div)
}
