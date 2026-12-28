import type { CSSProperties } from "react";
import { capsuleBody, capsuleCap, capsuleSprout } from "@/objects";
import Stage from "./Stage";
import Object3d from "./ui/Object3d";

const sizes = "(min-width: 64rem) 47vw, 95vw";
const layer = "absolute inset-0 size-full";

/**
 * The company's name as one picture: a medicine capsule opens and a first sprout
 * grows out of it. Three layers on top of each other, each a full-size picture,
 * so opening it is only a matter of moving two of them. Give it a height.
 */
export default function Capsule({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-2 aspect-[1240/1700] -translate-x-1/2 ${className}`}
    >
      <Stage>
        <div
          className="parallax size-full"
          style={{ "--depth": "-5rem" } as CSSProperties}
        >
          <div className="capsule size-full">
            <div className="capsule-hover relative size-full">
              <Object3d
                src={capsuleBody}
                sizes={sizes}
                eager
                first
                className={layer}
              />
              {/* It turns around the point where the stem meets the beads. */}
              <Object3d
                src={capsuleSprout}
                sizes={sizes}
                eager
                first
                className={`capsule-sprout ${layer}`}
                style={{ "--root": "46.33% 61.24%" } as CSSProperties}
              />
              {/* The cap turns around the middle of its rim. --closed is where it fits. */}
              <Object3d
                src={capsuleCap}
                sizes={sizes}
                eager
                first
                className={`capsule-cap ${layer}`}
                style={
                  {
                    "--rim": "57.33% 32.55%",
                    "--closed": "translate(-11.42%, 30.63%) rotate(-20deg)",
                  } as CSSProperties
                }
              />
            </div>
          </div>
        </div>
      </Stage>
    </div>
  );
}
