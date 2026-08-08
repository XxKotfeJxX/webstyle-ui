import { prefersReducedMotion } from "./preferences";

export interface TextScrambleOptions {
  characters?: string;
  duration?: number;
}

export interface TextScrambleController {
  cancel(): void;
  start(text: string): Promise<void>;
}

export function createTextScramble(
  element: HTMLElement,
  options: TextScrambleOptions = {},
): TextScrambleController {
  const view = element.ownerDocument.defaultView;
  const characters = Array.from(options.characters ?? "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789");
  const duration = options.duration ?? 650;
  let frame = 0;

  const cancel = (): void => {
    if (view) view.cancelAnimationFrame(frame);
  };

  const start = async (text: string): Promise<void> => {
    cancel();
    if (!view || prefersReducedMotion(view) || duration <= 0) {
      element.textContent = text;
      return;
    }

    const target = Array.from(text);
    const startTime = view.performance.now();
    await new Promise<void>((resolve) => {
      const tick = (time: number): void => {
        const progress = Math.min((time - startTime) / duration, 1);
        const revealed = Math.floor(progress * target.length);
        element.textContent = target
          .map((character, index) => {
            if (character === " " || index < revealed) return character;
            return characters[Math.floor(Math.random() * characters.length)] ?? character;
          })
          .join("");
        if (progress < 1) frame = view.requestAnimationFrame(tick);
        else resolve();
      };
      frame = view.requestAnimationFrame(tick);
    });
  };

  return { cancel, start };
}
