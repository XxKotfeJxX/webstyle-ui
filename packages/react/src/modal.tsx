import { createModal, type ModalController } from "@webstyle/core/modal";
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { mergeClasses } from "./classes";

interface ModalContextValue {
  controller: ModalController;
  open: boolean;
}

const ModalContext = createContext<ModalContextValue | null>(null);

function useModalContext(): ModalContextValue {
  const value = useContext(ModalContext);
  if (!value) throw new Error("Modal compound components must be nested inside <Modal>");
  return value;
}

export interface ModalRootProps {
  children: ReactNode;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
}

function ModalRoot({ children, defaultOpen = false, onOpenChange, open }: ModalRootProps) {
  const controlled = open !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const currentOpen = open ?? internalOpen;
  const controlledRef = useRef(controlled);
  const onOpenChangeRef = useRef(onOpenChange);
  controlledRef.current = controlled;
  onOpenChangeRef.current = onOpenChange;

  const controllerRef = useRef<ModalController | null>(null);
  controllerRef.current ??= createModal({
    defaultOpen: currentOpen,
    onOpenChange: (change) => {
      if (change.reason === "api") return;
      if (!controlledRef.current) setInternalOpen(change.open);
      onOpenChangeRef.current?.(change.open);
    },
  });
  const controller = controllerRef.current;

  useEffect(() => controller.setOpen(currentOpen), [controller, currentOpen]);

  return (
    <ModalContext.Provider value={{ controller, open: currentOpen }}>
      {children}
    </ModalContext.Provider>
  );
}

const ModalTrigger = forwardRef<HTMLButtonElement, ComponentPropsWithoutRef<"button">>(
  function ModalTrigger({ className, onClick, type = "button", ...props }, ref) {
    const { controller, open } = useModalContext();
    return (
      <button
        ref={ref}
        aria-expanded={open}
        className={mergeClasses("ui-button", className)}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) controller.setOpen(true, "trigger");
        }}
        type={type}
        {...props}
      />
    );
  },
);

const ModalContent = forwardRef<HTMLElement, ComponentPropsWithoutRef<"section">>(
  function ModalContent({ children, className, onKeyDown, ...props }, forwardedRef) {
    const { controller, open } = useModalContext();
    const localRef = useRef<HTMLElement>(null);
    useImperativeHandle(forwardedRef, () => {
      if (!localRef.current) throw new Error("Modal content is not mounted");
      return localRef.current;
    });

    useEffect(() => {
      if (!localRef.current) return;
      return controller.connect({ content: localRef.current });
    }, [controller, open]);

    if (!open) return null;
    return (
      <div className="ui-modal" role="presentation">
        <button
          aria-label="Close modal"
          className="ui-modal__backdrop"
          onClick={() => controller.setOpen(false, "outside")}
          tabIndex={-1}
          type="button"
        />
        <section
          ref={localRef}
          aria-modal="true"
          className={mergeClasses("ui-modal__content", className)}
          onKeyDown={onKeyDown}
          role="dialog"
          tabIndex={-1}
          {...props}
        >
          {children}
        </section>
      </div>
    );
  },
);

const ModalClose = forwardRef<HTMLButtonElement, ComponentPropsWithoutRef<"button">>(
  function ModalClose({ onClick, type = "button", ...props }, ref) {
    const { controller } = useModalContext();
    return (
      <button
        ref={ref}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) controller.setOpen(false, "trigger");
        }}
        type={type}
        {...props}
      />
    );
  },
);

export const Modal = Object.assign(ModalRoot, {
  Close: ModalClose,
  Content: ModalContent,
  Trigger: ModalTrigger,
});
