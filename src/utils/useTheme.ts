/** Ajoute et mémorise la classe */
export function setTheme(themeName: 'theme-light' | 'theme-dark') {
  document.body.className = themeName
  localStorage.setItem('theme', themeName)
}
