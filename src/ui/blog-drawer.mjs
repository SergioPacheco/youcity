/** Select articles without changing the active city or media playback. */
export function createBlogDrawer({ button, drawer, posts, layers, getCitySlug = () => "" }) {
  if (!button || !drawer || !posts) return;
  const cards = [...posts.querySelectorAll("[data-blog-cities]")];
  button.addEventListener("click", (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (drawer.classList.contains("is-open")) {
      layers.close(drawer);
      return;
    }
    const slug = getCitySlug();
    const related = (card) => card.dataset.blogCities.split(" ").includes(slug);
    [...cards.filter(related), ...cards.filter((card) => !related(card))].forEach((card) => posts.appendChild(card));
    layers.open(drawer);
  });
  drawer.querySelectorAll("[data-close-blog]").forEach((control) => {
    control.addEventListener("click", () => layers.close(drawer));
  });
  drawer.addEventListener("keydown", (event) => {
    // Keep application shortcuts from changing the city or radio while browsing.
    event.stopPropagation();
    if (event.key !== "Escape") return;
    event.preventDefault();
    layers.close(drawer);
  });
}
