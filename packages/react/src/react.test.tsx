import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Accordion, Badge, Button, Card, Modal, Tabs } from "./index";

describe("React adapter", () => {
  it("renders primitives with stable styling hooks", () => {
    const html = renderToStaticMarkup(
      <Card interactive variant="elevated">
        <Badge>New</Badge>
        <Button variant="outline">Open</Button>
      </Card>,
    );
    expect(html).toContain("ui-card");
    expect(html).toContain("ui-button");
  });

  it("renders accessible interactive structures during SSR", () => {
    const html = renderToStaticMarkup(
      <>
        <Modal defaultOpen>
          <Modal.Content aria-label="Example">Dialog</Modal.Content>
        </Modal>
        <Accordion
          defaultValue={["one"]}
          items={[{ content: "Panel", label: "One", value: "one" }]}
        />
        <Tabs defaultValue="one" items={[{ content: "Panel", label: "One", value: "one" }]} />
      </>,
    );
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('role="tablist"');
  });
});
