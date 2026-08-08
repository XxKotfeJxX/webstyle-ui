import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { App } from "./App";

describe("React example", () => {
  it("renders against the public adapter entry", () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain("React integration");
    expect(html).toContain("Open React modal");
  });
});
