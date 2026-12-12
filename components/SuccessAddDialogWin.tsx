import { RefObject } from "react";

export default function SuccessAddDialogWin({
  dialogRef,
  message,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  message: string;
}) {
  return (
    <dialog
      ref={dialogRef}
      className="m-auto py-2 px-4 border border-border rounded-xl"
    >
      <div className="flex flex-col gap-3">
        <p className="text-2xl">{message}</p>
        <button
          type="button"
          className="hover:bg-accent-hover bg-accent text-surface font-bold p-2 border border-border rounded-xl"
          onClick={() => dialogRef.current?.close()}
        >
          Понятно
        </button>
      </div>
    </dialog>
  );
}
