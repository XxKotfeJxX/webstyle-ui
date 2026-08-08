import { AccordionController } from "@webstyle/core/accordion";
import { createDisclosure } from "@webstyle/core/disclosure";
import { TabsController } from "@webstyle/core/tabs";
import {
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import { mergeClasses } from "./classes";

export interface AccordionItem {
  content: ReactNode;
  label: ReactNode;
  value: string;
}

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  collapsible?: boolean;
  defaultValue?: readonly string[];
  items: readonly AccordionItem[];
  multiple?: boolean;
  onValueChange?: (value: readonly string[]) => void;
}

export function Accordion({
  className,
  collapsible = true,
  defaultValue = [],
  items,
  multiple = false,
  onValueChange,
  ...props
}: AccordionProps) {
  const controller = useMemo(
    () => new AccordionController({ collapsible, defaultValue, multiple }),
    [collapsible, defaultValue, multiple],
  );
  const [, render] = useState(0);
  const update = (value: string): void => {
    controller.toggle(value);
    render((count) => count + 1);
    onValueChange?.([...controller.value]);
  };
  return (
    <div className={mergeClasses("ui-accordion", className)} {...props}>
      {items.map((item) => {
        const expanded = controller.isExpanded(item.value);
        const panelId = `ui-accordion-${item.value}`;
        return (
          <div key={item.value}>
            <button
              aria-controls={panelId}
              aria-expanded={expanded}
              className="ui-accordion__trigger"
              onClick={() => update(item.value)}
              type="button"
            >
              {item.label}
            </button>
            <div className="ui-accordion__panel" hidden={!expanded} id={panelId}>
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface DropdownProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
}

export function Dropdown({ children, className, label, ...props }: DropdownProps) {
  const controller = useMemo(() => createDisclosure(), []);
  const [open, setOpen] = useState(false);
  const toggle = (): void => {
    controller.toggle();
    setOpen(controller.open);
  };
  return (
    <div className={mergeClasses("ui-dropdown", className)} {...props}>
      <button aria-expanded={open} className="ui-button" onClick={toggle} type="button">
        {label}
      </button>
      <div className="ui-dropdown__menu" hidden={!open} role="menu">
        {children}
      </div>
    </div>
  );
}

export function DropdownItem({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={mergeClasses("ui-dropdown__item", className)}
      role="menuitem"
      type="button"
      {...props}
    />
  );
}

export interface TabItem {
  content: ReactNode;
  label: ReactNode;
  value: string;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  items: readonly TabItem[];
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
}

export function Tabs({
  className,
  defaultValue,
  items,
  onValueChange,
  orientation = "horizontal",
  ...props
}: TabsProps) {
  const controller = useMemo(
    () => new TabsController({ defaultValue, orientation }),
    [defaultValue, orientation],
  );
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [value, setValue] = useState(defaultValue);
  const select = (next: string): void => {
    controller.select(next);
    setValue(controller.value);
    onValueChange?.(controller.value);
  };
  return (
    <div className={mergeClasses("ui-tabs", className)} {...props}>
      <div aria-orientation={orientation} className="ui-tabs__list" role="tablist">
        {items.map((item, index) => (
          <button
            aria-controls={`${id}-panel-${item.value}`}
            aria-selected={item.value === value}
            className="ui-tabs__tab"
            id={`${id}-tab-${item.value}`}
            key={item.value}
            onClick={() => select(item.value)}
            onKeyDown={(event) => {
              const next = controller.nextIndex(index, items.length, event.key);
              if (next === index) return;
              event.preventDefault();
              const nextItem = items[next];
              if (!nextItem) return;
              select(nextItem.value);
              tabRefs.current[next]?.focus();
            }}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            role="tab"
            tabIndex={item.value === value ? 0 : -1}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          className="ui-tabs__panel"
          hidden={item.value !== value}
          id={`${id}-panel-${item.value}`}
          key={item.value}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${item.value}`}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export interface TooltipProps {
  children: ReactNode;
  content: ReactNode;
}

export function Tooltip({ children, content }: TooltipProps) {
  const [open, setOpen] = useState(false);
  return (
    <span
      onBlur={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
      <span className="ui-tooltip" hidden={!open} role="tooltip">
        {content}
      </span>
    </span>
  );
}
