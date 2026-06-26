/**
 * Resets any browser zoom state on mobile devices.
 *
 * On iOS Safari and Android Chrome, focusing an input can trigger an automatic
 * zoom-in. Even after the input loses focus, the zoom level can persist.
 * This function:
 *   1. Blurs the active element (dismisses keyboard).
 *   2. Temporarily sets maximum-scale=1.0 to force the browser back to scale 1.
 *   3. Restores the original viewport meta in the next frame.
 *   4. Preserves scroll position.
 */
export function resetZoomState() {
  // 1. Blur active element to dismiss the on-screen keyboard.
  if (document.activeElement && document.activeElement.blur) {
    document.activeElement.blur();
  }

  // 2. Temporarily toggle the viewport meta to force a zoom reset.
  const viewportMeta = document.querySelector('meta[name="viewport"]');
  if (viewportMeta) {
    const original = viewportMeta.getAttribute("content");
    viewportMeta.setAttribute(
      "content",
      original + ", maximum-scale=1.0, user-scalable=no"
    );
    requestAnimationFrame(() => {
      viewportMeta.setAttribute("content", original);
    });
  }

  // 3. Preserve scroll position (prevents jump on zoom reset).
  window.scrollTo(0, window.scrollY);
}