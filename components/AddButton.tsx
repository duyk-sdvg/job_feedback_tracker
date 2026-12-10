import { Ref, RefObject } from "react";

export default function AddButton({dialogRef}:{dialogRef: RefObject<HTMLDialogElement | null>}) {


  return (
    <button className="bg-accent text-surface hover:bg-accent-hover h-fit px-7 py-2 rounded-xl font-bold" onClick={()=>dialogRef.current?.showModal()}>
      Добавить отклик
    </button>
  );
}


