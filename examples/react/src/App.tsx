import { Accordion, Badge, Button, Card, Container, Modal, Stack, Tabs } from "@webstyle/react";

const tabs = [
  { content: "Use typed primitives with native element props.", label: "Primitives", value: "one" },
  {
    content: "Interactive adapters share framework-neutral controllers.",
    label: "Behavior",
    value: "two",
  },
];

const accordion = [
  {
    content: "The React package contains no CSS and works with the shared stylesheet.",
    label: "Where do styles come from?",
    value: "styles",
  },
  {
    content: "Controllers hold state transitions while React owns rendering.",
    label: "How is behavior shared?",
    value: "behavior",
  },
];

export function App() {
  return (
    <main>
      <Container className="ui-example-shell">
        <Stack gap="1.25rem">
          <p className="ui-example-kicker">Dedicated adapter</p>
          <h1>React integration</h1>
          <p>Idiomatic components, native props, and the same stable CSS contract.</p>
        </Stack>

        <Card variant="elevated">
          <Stack gap="1rem">
            <Badge>Shared controllers</Badge>
            <h2>Composable interface</h2>
            <Tabs defaultValue="one" items={tabs} />
            <Accordion defaultValue={["styles"]} items={accordion} />
            <Modal>
              <Modal.Trigger>Open React modal</Modal.Trigger>
              <Modal.Content aria-labelledby="react-modal-title">
                <h2 id="react-modal-title">React modal</h2>
                <p>The compound API owns rendering while core owns focus and keyboard behavior.</p>
                <Modal.Close className="ui-button">Close React modal</Modal.Close>
              </Modal.Content>
            </Modal>
            <Button
              variant="outline"
              onClick={() => document.documentElement.toggleAttribute("data-ui-demo-accent")}
            >
              Toggle local override
            </Button>
          </Stack>
        </Card>
      </Container>
    </main>
  );
}
