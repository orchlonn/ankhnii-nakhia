/// <reference types="react/canary" />
import { ViewTransition, type ReactNode } from "react";

/**
 * The teal panel every page opens with. It has the same name everywhere, so on
 * the way to another page it changes size instead of disappearing.
 */
export default function Screen({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ViewTransition name="screen" share="screen" default="none">
      <div
        className={`screen on-dark relative overflow-clip rounded-panel text-foam ${className}`}
      >
        {children}
      </div>
    </ViewTransition>
  );
}
