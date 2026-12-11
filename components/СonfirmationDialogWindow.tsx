import { RefObject } from "react";

export default function ConfirmationDialogWindow({
  dialogRef,
  parentDialogRef,
  formRef,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  parentDialogRef: RefObject<HTMLDialogElement | null>;
  formRef: RefObject<HTMLFormElement | null>;
}) {
  return (
    <dialog
      ref={dialogRef}
      className="m-auto p-3 border border-border rounded-xl bg-surface"
    >
      <div className="flex flex-col gap-3">
        <p className="font-bold text-xl">
          Вы точно хотите отменить заполнение формы, она очиститься
        </p>
        <div className="flex gap-2 justify-around">
          <button
            className="p-2 border border-border flex-1 bg-error/55 hover:bg-error/85 rounded-xl"
            onClick={() => {
              parentDialogRef.current?.close();
              dialogRef.current?.close();
              formRef.current?.reset();
            }}
          >
            Да
          </button>
          <button
            className="p-2 border border-border flex-1 bg-accent/55 hover:bg-accent/85 rounded-xl"
            onClick={() => dialogRef.current?.close()}
          >
            Нет
          </button>
        </div>
      </div>
    </dialog>
  );
}
