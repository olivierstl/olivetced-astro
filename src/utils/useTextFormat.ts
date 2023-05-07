/**
 * Remplace la première lettre de chaque mot par une maj et supprime les espaces
 * - `^` matches the beginning of the string.
 * - `\w` matches any word character.
 * - `{1}` takes only the first character.
 * - Thus, `^\w{1}` matches the first letter of the word.
 * - `|` works like the boolean OR. It matches the expression after and before the `|`.
 * - `\s+` matches any amount of whitespace between the words (for example spaces, tabs, or line breaks).
 * source : https://www.freecodecamp.org/news/how-to-capitalize-words-in-javascript/
 */
export function useFormatTagName(tag: string) {
  return tag.replace(/(^\w{1})|(\s+\w{1})/g, (letter) => letter.toUpperCase()).replaceAll(' ', '')
}
