/** Ajoute et mémorise la classe */
export function setTheme(themeName: 'theme-light' | 'theme-dark') {
  document.body.classList.remove('theme-light', 'theme-dark')
  document.body.classList.add(themeName)
  localStorage.setItem('theme', themeName)
}
