import type { AnimationEvent } from "react";

/**
 * Starts a row that has moved by one whole set from the beginning, where it
 * looks the same. An endless CSS animation would jump back by itself, but at
 * that moment Safari can leave parts of a wide row blank (WebKit bug 181709).
 */
export function startAgain({ currentTarget }: AnimationEvent<HTMLElement>) {
  for (const animation of currentTarget.getAnimations()) animation.currentTime = 0;
}
