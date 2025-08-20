import { createPortal } from "react-dom";
import { useRef, useImperativeHandle } from "react";
import Button from "./Button";

export default function Modal({ ref, children, buttonCaption }) {
  const dialog = useRef();

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
      close() {
        dialog.current.close();
      },
    };
  });

  return createPortal(
    <dialog
      ref={dialog}
      className="backdrop:bg-stone-900/90 p-6 rounded-lg shadow-lg max-w-md w-full"
    >
      {children}
      <form method="dialog" className="mt-6 text-right">
        <Button>{buttonCaption}</Button>
      </form>
    </dialog>,
    document.getElementById("modal-root")
  );
}
