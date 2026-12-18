/** @param {string} text */
const wordsIn = (text) => text.match(/[\p{L}]+(?:['’][\p{L}]+)*/gu) ?? [];

/** @param {string} word */
function syllablesIn(word) {
  word = word.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  if (word.endsWith('e') && !/[^aeiouy]le$/.test(word))
    word = word.slice(0, -1);
  return Math.max(1, (word.match(/[aeiouy]+/g) ?? []).length);
}

/** @param {string} text */
export function fleschKincaidGrade(text) {
  const words = wordsIn(text);
  if (words.length === 0) return 0;

  const sentences = text
    .split(/[.!?]+(?=\s|$)/)
    .filter((part) => wordsIn(part).length).length;
  const syllables = words.reduce((total, word) => total + syllablesIn(word), 0);
  return Math.max(
    0,
    0.39 * (words.length / sentences) +
      11.8 * (syllables / words.length) -
      15.59,
  );
}
