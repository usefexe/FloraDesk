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

export function getUVInfo(uv) {
  if (!Number.isFinite(uv)) {
    return {
      level: "Indisponible",
      advice: "Indice UV non disponible."
    };
  }

  if (uv <= 2) {
    return {
      level: "Faible",
      advice: "Risque faible. Profitez du soleil avec prudence."
    };
  } else if (uv <= 5) {
    return {
      level: "Modéré",
      advice: "Protection recommandée pendant les heures ensoleillées."
    };
  } else if (uv <= 7) {
    return {
      level: "Élevé",
      advice: "Ombrage recommandé et protection solaire."
    };
  } else if (uv <= 10) {
    return {
      level: "Très élevé",
      advice: "Privilégiez l'ombre et limitez l'exposition au soleil."
    };
  } else {
    return {
      level: "Extrême",
      advice: "Évitez autant que possible l'exposition directe au soleil."
    };
  }
}

export function getAgronomicAdvice(current) {
  const temperature = current.temperature_2m;
  const rain = current.precipitation;

  const advices = [];

 
  if (rain > 0) {
    advices.push(
      "Des précipitations sont enregistrées. Vérifiez l'humidité du sol avant l'arrosage."
    );
  } else {
    advices.push(
      "Aucune précipitation enregistrée. Vérifiez l'humidité du sol avant l'arrosage."
    );
  }

  // Vérifier la température
  if (temperature >= 30) {
    advices.push(
      "Température élevée : surveillance du Chergui recommandée à partir de 30 °C."
    );
  }

  return advices.join("\n ");
}