export function closeDelete() {
    document.getElementById('confirm-delete-overlay')?.remove()
}

export function renderDelete(plant) {
    closeDelete()
    const div = document.createElement('div')
    div.setAttribute('id', 'confirm-delete-overlay')
    div.classList.add(
        'fixed', 'inset-0', 'z-50',
        'flex', 'items-center', 'justify-center',
        'p-4', 'bg-[#1b1c18]/40', 'backdrop-blur-sm'
    )

    div.innerHTML = `
    <div role="alertdialog"
         aria-modal="true"
         aria-labelledby="confirm-title"
         class="w-full max-w-[420px] bg-white border border-[#e4e2dd] rounded-xl p-8 shadow-lg flex flex-col gap-6 text-center items-center">

        <div class="size-16 rounded-full bg-[#fde7e1] flex items-center justify-center text-[#ba1a1a]">
            <i class="fa-solid fa-trash text-2xl"></i>
        </div>

        <div class="flex flex-col gap-2">
            <h2 id="confirm-title"
                class="font-['Source_Serif_4'] text-2xl font-semibold text-[#193325]">
                Supprimer cette plante ?
            </h2>
            <p class="text-sm text-[#596058] leading-relaxed">
                <span class="font-semibold text-[#1b1c18]">${plant.name}</span>
                sera définitivement retirée du catalogue.
                Cette action est irréversible.
            </p>
        </div>

        <div class="flex items-center justify-center gap-3 w-full pt-5 border-t border-[#e4e2dd]">
            <button id="cancel-delete-btn" type="button"
                class="h-10 px-5 rounded-lg border border-[#c2c8c1] text-sm font-medium text-[#193325] hover:bg-[#f5f3ed] cursor-pointer transition-colors">
                Annuler
            </button>

            <button id="confirm-delete-btn" type="button"
                class="h-10 px-5 rounded-lg bg-[#ba1a1a] text-white text-sm font-medium hover:bg-[#93000a] cursor-pointer transition-colors">
                Supprimer
            </button>
        </div>
    </div>
    `

    document.body.appendChild(div)
}