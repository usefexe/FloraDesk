export function sortPlants(plants, sortValue) {

    const comparators = {
        "name-asc": (a, b) => a.name.localeCompare(b.name, "fr"),

        "name-desc": (a, b) => b.name.localeCompare(a.name, "fr"),

        "price-asc": (a, b) => a.price - b.price,

        "price-desc": (a, b) => b.price - a.price,

        "qty-asc": (a, b) => a.quantity - b.quantity,

        "qty-desc": (a, b) => b.quantity - a.quantity
    };
   

    return plants.sort(
        comparators[sortValue] 
    );
}