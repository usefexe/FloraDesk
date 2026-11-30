export function getCategoryIcon(category) {
    const icons = {
        "Aromatique": "eco",
        "Plante d'intérieur": "potted_plant",
        "Arbre fruitier": "park",
        "Succulente": "spa",
        "Plante ornementale": "local_florist"
    };

    return icons[category] ?? "psychiatry";
}


export function getExpositionIcon(exposition) {
    const icons = {
        "Plein soleil": "wb_sunny",
        "Mi-ombre": "partly_cloudy_day",
        "Lumière indirecte": "light_mode",
        "Ombre": "cloud"
    };

    return icons[exposition] ?? "wb_sunny";
}


export function getWateringIcon(watering) {
    const icons = {
        "Fréquent": "water",
        "Modéré": "water_drop",
        "Faible": "opacity"
    };

    return icons[watering] ?? "water_drop";
}