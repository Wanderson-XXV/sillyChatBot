function scoreSuspiciousText(value) {
  if (!value || typeof value !== "string") {
    return 0;
  }

  let score = 0;

  if (value.includes("�")) {
    score += 5;
  }

  const suspiciousPatterns = [
    "Ã",
    "Â",
    "â€™",
    "â€œ",
    "â€",
    "Ã¡",
    "Ã©",
    "Ã£",
    "Ã§",
  ];

  for (const pattern of suspiciousPatterns) {
    if (value.includes(pattern)) {
      score += 2;
    }
  }

  return score;
}

export function repairText(value) {
  if (typeof value !== "string") {
    return value;
  }

  if (scoreSuspiciousText(value) === 0 || value.includes("�")) {
    return value;
  }

  const repaired = Buffer.from(value, "latin1").toString("utf8");

  return scoreSuspiciousText(repaired) < scoreSuspiciousText(value)
    ? repaired
    : value;
}

export function repairObjectStrings(input) {
  if (Array.isArray(input)) {
    return input.map(repairObjectStrings);
  }

  if (!input || typeof input !== "object") {
    return repairText(input);
  }

  return Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, repairObjectStrings(value)]),
  );
}

export function objectHasReplacementCharacter(input) {
  if (typeof input === "string") {
    return input.includes("�");
  }

  if (Array.isArray(input)) {
    return input.some(objectHasReplacementCharacter);
  }

  if (!input || typeof input !== "object") {
    return false;
  }

  return Object.values(input).some(objectHasReplacementCharacter);
}
