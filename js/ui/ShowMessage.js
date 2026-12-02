import { showAddSuccess } from "./addPlantsSucsses.js"

export function ShowMsg(msg1,msg2){
   const div = document.createElement('div')
   div.setAttribute('id','addplantsSucsses')
   div.classList.add('fixed','top-20','right-5','z-[200]', 'items-center','gap-3','rounded-xl', 'border', 'border-emerald-400/40',
           'bg-emerald-950' ,'px-5', 'py-4',
           'shadow-2xl', 'shadow-green-900/40',
           'transition-all', 'duration-500',
           'opacity-0' ,'translate-x-10')
   div.innerHTML=`
    <div class="flex h-11 w-11 items-center justify-center
                rounded-full bg-green-500/20">
        <i class="fa-solid fa-circle-check
                  text-3xl text-green-400"></i>
    </div>

    <div>
        <h3 class="font-bold text-white">
            ${msg1}
        </h3>
        <p class="text-sm text-green-200">
             ${msg2}
        </p>
    </div>`
    document.body.appendChild(div)
    showAddSuccess(div)
}







