"use client";
import { ApplicationResponse } from "@/app/types/applications";
import {
  RefObject,
  startTransition,
  useActionState,
  useEffect,
  useRef,
} from "react";
import Select from "./Select";
import Input from "./Input";
import { changeApplications, deleteApplication } from "@/app/lib/applications";
import { CloseIcon } from "./icons/icons";
import SuccessDialogWin from "./SuccessDialogWin";

export default function EditDialogWindow({
  confirmationDialogRef,
  clickedApplication,
  dialogRef,
}: {
  confirmationDialogRef: RefObject<HTMLDialogElement | null>;
  clickedApplication: ApplicationResponse;
  dialogRef: RefObject<HTMLDialogElement | null>;
}) {
  const successDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const [responseChange, formAction, isPendingChange] = useActionState(
    changeApplications,
    initState,
  );

  const [responseDel, delAction, isPendingDel] = useActionState(
    deleteApplication,
    initState,
  );
  const isPending = isPendingDel || isPendingChange;

  useEffect(() => {
    if (responseChange.success) successDialogRef.current?.showModal();
  }, [responseChange]);

  return (
    <dialog
      className="bg-surface m-auto p-3 border border-border rounded-xl"
      ref={dialogRef}
      onCancel={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          if (!isPending) confirmationDialogRef.current?.showModal();
        }
      }}
    >
      <form className="flex flex-col gap-2" action={formAction}>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold">
              {clickedApplication.job_title}
            </h1>
            <button
              onClick={() => {
                if (!isPending) confirmationDialogRef.current?.showModal();
              }}
              type="button"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="flex gap-4 text-2xl">
            <p>{clickedApplication.company_name}</p>
            <p>{clickedApplication.work_format}</p>
          </div>

          <p className="text-xl">
            {clickedApplication.salary_from
              ? `От ${clickedApplication.salary_from} ₽`
              : "Зарплата не указана"}{" "}
          </p>
        </div>

        <Input
          textLabel=""
          type="hidden"
          name="id"
          value={clickedApplication.id}
        />
        <Select
          key={
            responseChange.formData
              ? (responseChange.formData.get("status") as string)
              : clickedApplication.status
          }
          defaultValue={
            responseChange.formData
              ? (responseChange.formData.get("status") as string)
              : clickedApplication.status
          }
          className="font-bold flex flex-col gap-1"
          name="status"
          textLabel="Статус отклика"
          selectList={[
            "Сохранено",
            "Откликнулся",
            "Собеседование",
            "Оффер",
            "Отказ",
          ]}
        />
        <Input
          defaultValue={
            responseChange.formData
              ? (responseChange.formData.get("next_step") as string)
              : (clickedApplication.next_step ?? "")
          }
          className="font-bold flex flex-col gap-1"
          name="next_step"
          textLabel="Следующий шаг"
          placeholder="Что сделать дальше"
        />
        <div className="flex gap-4">
          <Input
            defaultValue={
              responseChange.formData
                ? (responseChange.formData.get("next_step_date") as string)
                : (clickedApplication.next_step_date?.toLocaleDateString(
                    "ru-RU",
                  ) ?? "")
            }
            className="font-bold flex flex-col gap-1"
            name="next_step_date"
            textLabel="Дата"
            placeholder="ДД.ММ.ГГГГ"
          />
          <Input
            defaultValue={
              responseChange.formData
                ? (responseChange.formData.get("next_step_time") as string)
                : (clickedApplication.next_step_time?.slice(0, 5) ?? "")
            }
            className="font-bold flex flex-col gap-1"
            name="next_step_time"
            textLabel="Время"
            placeholder="ЧЧ:ММ"
          />
        </div>
        <label className="font-bold flex flex-col gap-1">
          Заметка
          <textarea
            defaultValue={
              responseChange.formData
                ? (responseChange.formData.get("note") as string)
                : (clickedApplication.note ?? "")
            }
            className="outline-none border border-border rounded-xl p-2"
            name="note"
            placeholder="Что важно знать о вакансии"
          />
        </label>
        {!responseChange.success && (
          <p className="text-error">{responseChange.message}</p>
        )}
        <div className="flex gap-2 justify-around">
          <button
            disabled={isPending}
            onClick={() => {
              startTransition(() => delAction(clickedApplication.id));
            }}
            type="button"
            className={`p-2 border border-border flex-1 rounded-xl ${isPendingDel ? "bg-error/90" : "bg-error/55 hover:bg-error/85 "}`}
          >
            {isPendingDel ? "Удаление..." : "Удалить отклик"}
          </button>

          <button
            disabled={isPending}
            type="submit"
            className={`p-2 border border-border flex-1 rounded-xl ${isPendingChange ? "bg-accent/90" : "bg-accent/55 hover:bg-accent/85"}`}
          >
            {isPendingChange ? "Сохранение..." : "Сохранить изменения"}
          </button>
        </div>
      </form>
      <SuccessDialogWin
        dialogRef={successDialogRef}
        message={responseChange.message}
      />
    </dialog>
  );
}

const initState = {
  message: "",
  success: false,
  formData: null,
};
