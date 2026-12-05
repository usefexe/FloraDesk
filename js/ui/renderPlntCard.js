import { getCategoryIcon, getExpositionIcon, getWateringIcon } from "../utils/plantsIcone.js";

export function renderplntCard(plant){
    const article = document.createElement('article')
     article.classList.add(
  'group',
  'min-w-0',
  'flex',
  'flex-col',
  'overflow-hidden',
  'rounded-2xl',
  'border',
  'border-[#e4e2dd]',
  'bg-[#fffdf9]',
  'shadow-[0_4px_14px_rgba(54,48,30,0.08)]',
  'transition-shadow',
  'duration-300',
  'hover:shadow-lg'
);
article.dataset.category=plant.category
const expositicon=getExpositionIcon(plant.exposition)
const cateIcon= getCategoryIcon(plant.category)
const wateringIcon= getWateringIcon(plant.watering)
article.innerHTML=` <div class="relative aspect-[4/3] overflow-hidden bg-[#f0eee8]">
                <img src="${plant.image}" alt="${plant.name} image" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                  ${plant.quantity <= 5 ? `
                <span class="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#ba1a1a] px-2.5 py-1 text-xs font-semibold text-white shadow-md">
                    <span class="material-symbols-outlined text-[16px]">warning</span>
                    Stock critique
                </span>` : ''}
            </div>
            <div class="flex flex-1 flex-col p-4 xl:p-5">
                <h3 class="font-['Source_Serif_4'] text-[24px] leading-tight font-semibold text-[#193325]">${plant.name}</h3>
                <p class="mt-1 text-sm italic text-[#596058]">${plant.scientificName}</p>
                <div class="flex flex-wrap items-center gap-2 mt-4 mb-5">
                    <span class="inline-flex items-center gap-1.5 rounded-lg bg-[#e4e8cf] px-2.5 py-1.5 text-xs font-medium text-[#344528]">
                        <span class="material-symbols-outlined text-[18px]">${cateIcon}</span>
                        ${plant.category}
                    </span>
                    <span class="inline-flex items-center gap-1.5 rounded-lg bg-[#f3e8d9] px-2.5 py-1.5 text-xs font-medium text-[#795321]">
                        <span class="material-symbols-outlined text-[18px] text-[#a46b16]">${expositicon}</span>
                         ${plant.exposition}
                    </span>
                    <span class="inline-flex items-center gap-1.5 rounded-lg
             bg-[#e1edf2] px-2.5 py-1.5 text-xs
             font-medium text-[#194a58]">

    <span class="material-symbols-outlined text-[18px] text-[#3686a0]">
        ${wateringIcon}
    </span>

    ${plant.watering}
</span>
                </div>
                <div class="mt-auto border-t border-[#e4e2dd] pt-4 flex items-center justify-between gap-2">
                    <div class="flex flex-col gap-0.5">
                        <span class="text-sm text-[${plant.quantity>3?'#1b1c18':'#dc2626'}]">Qté : ${plant.quantity}</span>
                        <span class="font-['Source_Serif_4'] text-xl font-bold text-[#193325]">${plant.price} DH</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button  data-id='${plant.id}' data-action="modifier" aria-label="modifier ${plant.name}" class="size-9 flex items-center justify-center rounded-lg bg-[#e4e8da] text-[#344528] hover:bg-[#d4ddc5] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#193325]">
                            <span class="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button type="button" data-id='${plant.id}' data-action="delete" aria-label="Supprimer ${plant.name}" class="size-9 flex items-center justify-center rounded-lg bg-[#f6e9e2] border border-[#eed6ca] text-[#914b32] hover:bg-[#ffdad6] hover:text-[#ba1a1a] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#ba1a1a]">
                            <span class="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                    </div>
                
            </div>`
            return article   
}

   