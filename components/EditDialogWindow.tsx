"use client";
import { ApplicationResponse } from "@/app/types/applications";
import { RefObject, useActionState, useEffect, useRef } from "react";
import Select from "./Select";
import Input from "./Input";
import { changeApplications, deleteApplication } from "@/app/lib/applications";
import { CloseIcon } from "./icons/icons";
import SuccessAddDialogWin from "./SuccessAddDialogWin";

export default function EditDialogWindow({
  onClose,
  clickedApplication,
  dialogRef,
}: {
  onClose: () => void;
  clickedApplication: ApplicationResponse;
  dialogRef: RefObject<HTMLDialogElement | null>;
}) {
  const successDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const [response, formAction, isPending] = useActionState(changeApplications, {
    message: "",
    success: false,
    formData: null,
  });

  
  useEffect(() => {
    if (response.success) successDialogRef.current?.showModal();
  }, [response]);

  return (
    <dialog
      className="bg-surface m-auto p-3 border border-border rounded-xl"
      ref={dialogRef}
      onClose={onClose}
      
    >
      <form className="flex flex-col gap-2" action={formAction}>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold">
              {clickedApplication.job_title}
            </h1>
            <button onClick={() => dialogRef.current?.close()} type="button">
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
            response.formData
              ? (response.formData.get("status") as string)
              : clickedApplication.status
          }
          defaultValue={
            response.formData
              ? (response.formData.get("status") as string)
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
            response.formData
              ? (response.formData.get("next_step") as string)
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
              response.formData
                ? (response.formData.get("next_step_date") as string)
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
              response.formData
                ? (response.formData.get("next_step_time") as string)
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
              response.formData
                ? (response.formData.get("note") as string)
                : (clickedApplication.note ?? "")
            }
            className="outline-none border border-border rounded-xl p-2"
            name="note"
            placeholder="Что важно знать о вакансии"
          />
        </label>
        {!response.success && <p className="text-error">{response.message}</p>}
        <div className="flex gap-2 justify-around">
          <button
            onClick={() => deleteApplication(clickedApplication.id)}
            type="button"
            className="p-2 border border-border flex-1 bg-error/55 hover:bg-error/85 rounded-xl"
          >
            Удалить отклик
          </button>
            

            {isPending ?
            <button
            disabled
            type="submit"
            className="p-2 border border-border flex-1 bg-accent/90 rounded-xl"
          >
            Сохранение...
          </button>
           :
            <button
            type="submit"
            className="p-2 border border-border flex-1 bg-accent/55 hover:bg-accent/85 rounded-xl"
          >
            Сохранить изменения
          </button>
            }
          
        </div>
      </form>
      <SuccessAddDialogWin
        dialogRef={successDialogRef}
        message={response.message}
      />
    </dialog>
  );
}
