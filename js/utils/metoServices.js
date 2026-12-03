export function getWindDirection(degrees) {
  const directions = [
    "Nord",
    "Nord-Est",
    "Est",
    "Sud-Est",
    "Sud",
    "Sud-Ouest",
    "Ouest",
    "Nord-Ouest"
  ];

  if (!Number.isFinite(degrees)) {
    return "Direction inconnue";
  }

  const normalized = ((degrees % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % 8;

  return directions[index];
}


export function getWindDescription(speed) {
  if (!Number.isFinite(speed) || speed < 0) {
    return "Données indisponibles";
  }

  if (speed <= 1) {
    return "Vent calme";
  } else if (speed <= 5) {
    return "Très légère brise";
  } else if (speed <= 11) {
    return "Légère brise";
  } else if (speed <= 19) {
    return "Petite brise";
  } else if (speed <= 28) {
    return "Brise modérée";
  } else if (speed <= 38) {
    return "Bonne brise";
  } else {
    return "Vent fort";
  }
}