/// <reference types="react/canary" />
import { ViewTransition, type ReactNode } from "react";

/**
 * Holds the object a page opens with. It has the same name everywhere, so on the
 * way to another page one object turns into the next instead of vanishing. Goes
 * around a single element.
 */
export default function Stage({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="stage" share="object" default="none">
      {children}
    </ViewTransition>
  );
}
