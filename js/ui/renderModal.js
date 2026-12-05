import { closeModal } from "../event/closeModal.js";
export function renderModal(plant) {

    const div = document.createElement('div');

    div.setAttribute('id', 'add-plant-overlay');

    div.classList.add(
        'fixed',
        'inset-0',
        'z-50',
        'flex',
        'items-center',
        'justify-center',
        'p-4',
        'bg-[#1b1c18]/40',
        'backdrop-blur-sm'
    );

    div.innerHTML = `
    <div role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        class="w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-white border border-[#e4e2dd] rounded-xl p-8 shadow-lg flex flex-col gap-6">

        <!-- Modal Header -->
        <div class="flex items-start justify-between gap-4">

            <div class="flex flex-col gap-1">

                <h2 id="modal-title"
                    class="font-['Source_Serif_4'] text-2xl font-semibold text-[#193325]">
                    ${plant ? 'Modifier' : 'Ajouter'} une plante
                </h2>

                <p class="text-sm text-[#596058]">
                    Renseignez les informations de la ${plant ? '' : 'nouvelle '}référence.
                </p>

            </div>

            <button id="close-modal-btn" type="button"
                aria-label="Fermer"
                class="size-8 flex items-center justify-center rounded-lg text-[#596058] hover:bg-[#f5f3ed] cursor-pointer transition-colors">

                <span class="material-symbols-outlined text-[20px]">
                    close
                </span>

            </button>

        </div>

        <!-- Form -->
        <form id="add-plant-form" class="flex flex-col gap-5" novalidate>

            <!-- Nom commun -->
            <div class="flex flex-col gap-1.5">

                <label for="plant-name"
                    class="text-[13px] font-medium text-[#1b1c18]">
                    Nom commun
                    <span class="text-[#ba1a1a]">*</span>
                </label>

                <input id="plant-name"
                    type="text"
                    placeholder="Ex. : Basilic"
                    aria-describedby="error-name"
                    class="w-full h-10 px-3 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#1b1c18] placeholder:text-[#596058] focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                <p id="error-name"
                    class="hidden text-xs font-medium text-[#ba1a1a]">
                    Veuillez saisir un nom valide.
                </p>

            </div>

            <!-- Nom scientifique -->
            <div class="flex flex-col gap-1.5">

                <label for="plant-scientific-name"
                    class="text-[13px] font-medium text-[#1b1c18]">
                    Nom scientifique
                    <span class="text-[#ba1a1a]">*</span>
                </label>

                <input id="plant-scientific-name"
                    type="text"
                    name="scientificName"
                    placeholder="Ex. : Ocimum basilicum"
                    aria-describedby="error-scientific-name"
                    class="w-full h-10 px-3 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#1b1c18] placeholder:text-[#596058] focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                <p id="error-scientific-name"
                    class="hidden text-xs font-medium text-[#ba1a1a]">
                    Veuillez saisir un nom scientifique valide.
                </p>

            </div>

            <!-- Catégorie -->
            <div class="flex flex-col gap-1.5">

                <label for="plant-category"
                    class="text-[13px] font-medium text-[#1b1c18]">
                    Catégorie
                    <span class="text-[#ba1a1a]">*</span>
                </label>

                <div class="relative">

                    <select id="plant-category"
                        aria-describedby="error-category"
                        class="w-full h-10 px-3 pr-9 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#596058] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                        <option value="" disabled selected>
                            Sélectionner une catégorie
                        </option>

                        <option value="Plante d'intérieur">
                            Plante d'intérieur
                        </option>

                        <option value="Aromatique">
                            Aromatique
                        </option>

                        <option value="Arbre fruitier">
                            Arbre fruitier
                        </option>

                        <option value="Succulente">
                            Succulente
                        </option>

                        <option value="Plante ornementale">
                            Plante ornementale
                        </option>

                    </select>

                    <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#596058] text-[18px] pointer-events-none">
                        expand_more
                    </span>

                </div>

                <p id="error-category"
                    class="hidden text-xs font-medium text-[#ba1a1a]">
                    Veuillez sélectionner une catégorie.
                </p>

            </div>

            <!-- Exposition -->
            <div class="flex flex-col gap-1.5">

                <label for="plant-exposure"
                    class="text-[13px] font-medium text-[#1b1c18]">
                    Exposition
                    <span class="text-[#ba1a1a]">*</span>
                </label>

                <div class="relative">

                    <select id="plant-exposure"
                        aria-describedby="error-exposure"
                        class="w-full h-10 px-3 pr-9 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#596058] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                        <option value="" disabled selected>
                            Sélectionner une exposition
                        </option>

                        <option value="Plein soleil">
                            Plein soleil
                        </option>

                        <option value="Mi-ombre">
                            Mi-ombre
                        </option>

                        <option value="Lumière indirecte">
                            Lumière indirecte
                        </option>

                        <option value="Ombre">
                            Ombre
                        </option>

                    </select>

                    <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#596058] text-[18px] pointer-events-none">
                        expand_more
                    </span>

                </div>

                <p id="error-exposure"
                    class="hidden text-xs font-medium text-[#ba1a1a]">
                    Veuillez sélectionner une exposition.
                </p>

            </div>

            <!-- Arrosage -->
            <div class="flex flex-col gap-1.5">

                <label for="plant-watering"
                    class="text-[13px] font-medium text-[#1b1c18]">
                    Arrosage
                    <span class="text-[#ba1a1a]">*</span>
                </label>

                <div class="relative">

                    <select id="plant-watering"
                        aria-describedby="error-watering"
                        class="w-full h-10 px-3 pr-9 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#596058] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                        <option value="" disabled selected>
                            Sélectionner un type d'arrosage
                        </option>

                        <option value="Fréquent">Fréquent</option>

                        <option value="Modéré">Modéré</option>

                        <option value="Faible">Faible</option>

                    </select>

                    <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#596058] text-[18px] pointer-events-none">
                        expand_more
                    </span>

                </div>

                <p id="error-watering"
                    class="hidden text-xs font-medium text-[#ba1a1a]">
                    Veuillez sélectionner un type d'arrosage.
                </p>

            </div>

            <!-- Quantité et Prix -->
            <div class="grid grid-cols-2 gap-4">

                <!-- Quantité -->
                <div class="flex flex-col gap-1.5">

                    <label for="plant-qty"
                        class="text-[13px] font-medium text-[#1b1c18]">
                        Quantité
                        <span class="text-[#ba1a1a]">*</span>
                    </label>

                    <input id="plant-qty"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="0"
                        aria-describedby="error-qty"
                        class="w-full h-10 px-3 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#1b1c18] focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                    <p id="error-qty"
                        class="hidden text-xs font-medium text-[#ba1a1a]">
                        Veuillez saisir une quantité valide.
                    </p>

                </div>

                <!-- Prix -->
                <div class="flex flex-col gap-1.5">

                    <label for="plant-price"
                        class="text-[13px] font-medium text-[#1b1c18]">
                        Prix unitaire
                        <span class="text-[#ba1a1a]">*</span>
                    </label>

                    <div class="relative">

                        <input id="plant-price"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="0.00"
                            aria-describedby="error-price"
                            class="w-full h-10 pl-3 pr-10 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#1b1c18] focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                        <span class="absolute right-3 top-1/2 -translate-y-1/2 text-[13px] font-medium text-[#596058] pointer-events-none">
                            DH
                        </span>

                    </div>

                    <p id="error-price"
                        class="hidden text-xs font-medium text-[#ba1a1a]">
                        Veuillez saisir un prix valide.
                    </p>

                </div>

            </div>

            <!-- Image URL -->
            <div class="flex flex-col gap-1.5">

                <label for="plant-image"
                    class="text-[13px] font-medium text-[#1b1c18]">
                    URL de l'image (optionnel)
                </label>

                <input id="plant-image"
                    type="url"
                    placeholder="https://..."
                    aria-describedby="error-image"
                    class="w-full h-10 px-3 bg-white border border-[#c2c8c1] rounded-lg text-sm text-[#1b1c18] focus:outline-none focus:ring-2 focus:ring-[#2f4a3a]/40">

                <span class="text-xs text-[#596058]">
                    Format .jpg, .jpeg, .png, .webp ou .gif
                </span>

                <p id="error-image"
                    class="hidden text-xs font-medium text-[#ba1a1a]">
                    Veuillez saisir une URL valide.
                </p>

            </div>

            <!-- Erreur globale -->
            <div id="error-form" role="alert" class="hidden">

                <div class="flex items-center gap-2 p-3 rounded-lg bg-[#ffdad6]/40 border border-[#ba1a1a]/20 text-[#ba1a1a] text-sm">

                    <span class="material-symbols-outlined text-[20px]">
                        error
                    </span>

                    <span id="error-form-message">
                        Une erreur est survenue. Veuillez réessayer.
                    </span>

                </div>

            </div>

            <!-- Modal Footer -->
            <div class="flex items-center justify-end gap-3 pt-5 border-t border-[#e4e2dd]">

                <button id="cancel-modal-btn"
                    type="button"
                    class="h-10 px-5 rounded-lg border border-[#c2c8c1] text-sm font-medium text-[#193325] hover:bg-[#f5f3ed] cursor-pointer transition-colors">

                    Annuler

                </button>

                <button id="submit-plant-btn"   data-id='${plant ? plant.id : ''}'
                    type="submit"
                    class="h-10 px-5 rounded-lg bg-[#193325] text-white text-sm font-medium hover:bg-[#2f4a3a] cursor-pointer transition-colors">

                    ${plant ? 'Modifier' : 'Ajouter'}

                </button>

            </div>

        </form>

    </div>
    `;

    document.body.appendChild(div);

    // Si une plante est passée, on remplit le formulaire
    if (plant) {
        document.getElementById('plant-name').value = plant.name;
        document.getElementById('plant-scientific-name').value = plant.scientificName;
        document.getElementById('plant-category').value = plant.category;
        document.getElementById('plant-exposure').value = plant.exposition;
        document.getElementById('plant-watering').value = plant.watering;
        document.getElementById('plant-qty').value = plant.quantity;
        document.getElementById('plant-price').value = plant.price;
        document.getElementById('plant-image').value = plant.image;
    }

    closeModal();
}