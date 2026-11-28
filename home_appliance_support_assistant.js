/**
 * Home-Appliance Support Assistant
 * Sections 3 and 4
 */

// Section 3: Text processing
const urgentWords = [
  "leaking", "leak", "smoke", "fire", "burning",
  "sparking", "spark", "gas", "explosion", "dangerous"
];

function urgencyScore(message) {
  const tokens = message
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);

  return tokens.reduce(
    (score, word) => score + (urgentWords.includes(word) ? 1 : 0),
    0
  );
}

// Expected: 2
console.log(urgencyScore("My fridge is leaking and there is smoke."));

// Expected: 1
console.log(urgencyScore("The kettle is sparking but still works."));

// Expected: 0, but this is intentionally WRONG.
// The function misses "leaks" because urgentWords contains "leak" and "leaking",
// but not the plural form "leaks". This shows a limitation of simple keyword matching.
console.log(urgencyScore("My fridge leaks water onto the floor."));

// Section 4: Image check
function isTooDark(image) {
  const threshold = 60;

  if (!Array.isArray(image) || image.length === 0) {
    throw new Error("Image must be a non-empty 2D array.");
  }

  const pixels = image.flat();

  if (pixels.length === 0) {
    throw new Error("Image must contain pixels.");
  }

  const averageBrightness =
    pixels.reduce((sum, pixel) => sum + pixel, 0) / pixels.length;

  return averageBrightness < threshold;
}

// Expected: true
console.log(isTooDark([
  [10, 20, 30],
  [20, 30, 40]
]));

// Expected: false
console.log(isTooDark([
  [120, 140, 160],
  [130, 150, 170]
]));

/*
If a photo is too dark, the assistant should not attempt a confident
visual diagnosis. It should tell the customer that the image is too
dark and ask them to upload a clearer, better-lit photo showing the
faulty area.
*/
