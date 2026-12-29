// Going back or forward should bring a page back as it was left, not play its
// entrance again. React does not say which kind of move it is, so listen for it.
let restoring = false;

if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    restoring = true;
  });
  // Any other change of page starts with a click, or with Enter, which clicks.
  window.addEventListener(
    "click",
    () => {
      restoring = false;
    },
    { capture: true }
  );
}

export const isRestoring = () => restoring;
