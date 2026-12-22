/** Keep the document's `.dark` class aligned with the system color scheme. */
export function syncSystemTheme(
  root: HTMLElement = document.documentElement,
): () => void {
  const query = window.matchMedia("(prefers-color-scheme: dark)");
  const apply = () => root.classList.toggle("dark", query.matches);
  apply();
  query.addEventListener("change", apply);
  return () => {
    query.removeEventListener("change", apply);
  };
}
