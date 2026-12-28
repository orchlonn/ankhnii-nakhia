import type { ReactNode } from "react";

/** Each page mounts its own, so moving between pages fades the new one in. */
export default function PageMain({ children }: { children: ReactNode }) {
  return (
    <main id="main" tabIndex={-1} className="page-enter overflow-x-clip outline-none">
      {children}
    </main>
  );
}
