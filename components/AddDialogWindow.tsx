"use client";
import { RefObject, useActionState, useEffect, useRef } from "react";
import Input from "./Input";
import Select from "./Select";
import { addApplications } from "@/app/lib/applications";
import { CloseIcon } from "./icons/icons";
import SuccessAddDialogWin from "./SuccessAddDialogWin";

export default function AddDialogWindow({
  confirmationDialogRef,
  dialogRef,
}: {
  confirmationDialogRef: RefObject<HTMLDialogElement | null>;
  dialogRef: RefObject<HTMLDialogElement | null>;
}) {
  const successDialogRef = useRef<HTMLDialogElement>(null);
  const [response, formAction, isPending] = useActionState(addApplications, {
    message: "",
    success: false,
    formData: null,
  });

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    if (response.success) successDialogRef.current?.showModal();
  }, [response]);

  return (
    <dialog
      onCancel={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          confirmationDialogRef.current?.showModal();
        }
      }}
      className="border border-border rounded-xl bg-surface m-auto px-3 py-2"
      ref={dialogRef}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl">Новый отклик</h2>
          <p>Добавь вакансию чтобы вернуться к ней позже.</p>
        </div>
        <button onClick={() => confirmationDialogRef.current?.showModal()}>
          <CloseIcon />
        </button>
      </div>
      <form className="flex flex-col gap-3" action={formAction}>
        <Input
          defaultValue={response.formData?.get("company_name") as string}
          name="company_name"
          textLabel="Компания"
          isRequired={true}
          placeholder="Название компании"
          className="flex flex-col font-bold gap-1"
        />
        <Input
          defaultValue={response.formData?.get("job_title") as string}
          name="job_title"
          textLabel="Должность"
          isRequired={true}
          placeholder="Название должности"
          className="flex flex-col font-bold gap-1"
        />
        <Input
          defaultValue={response.formData?.get("vacancy_url") as string}
          name="vacancy_url"
          textLabel="Ссылка на вакансию"
          placeholder="https://"
          className="flex flex-col font-bold gap-1"
        />
        <Select
          key={response.formData?.get("status") as string}
          defaultValue={response.formData?.get("status") as string}
          className="font-bold flex flex-col gap-1"
          name="status"
          textLabel="Статус"
          selectList={[
            "Сохранено",
            "Откликнулся",
            "Собеседование",
            "Оффер",
            "Отказ",
          ]}
        />
        <div className="flex gap-3">
          <Input
            defaultValue={response.formData?.get("salary_from") as string}
            className="font-bold flex flex-1 flex-col gap-1"
            name="salary_from"
            textLabel="Зарплата от"
          />
          <Select
            key={response.formData?.get("work_format") as string}
            defaultValue={response.formData?.get("work_format") as string}
            className="font-bold flex flex-1 flex-col gap-1"
            name="work_format"
            textLabel="Формат работы"
            selectList={["Не указан", "Офис", "Удаленно", "Гибрид"]}
          />
        </div>
        <Input
          defaultValue={response.formData?.get("next_step") as string}
          className="font-bold flex flex-col gap-1"
          name="next_step"
          textLabel="Следующий шаг"
          placeholder="Что сделать дальше"
        />
        <div className="flex gap-3">
          <Input
            defaultValue={response.formData?.get("next_step_date") as string}
            className="font-bold flex flex-1 flex-col gap-1"
            name="next_step_date"
            textLabel="Дата следующего шага"
            placeholder="ДД.ММ.ГГГГ"
          />
          <Input
            defaultValue={response.formData?.get("next_step_time") as string}
            className="font-bold flex flex-1 flex-col gap-1"
            name="next_step_time"
            textLabel="Время"
            placeholder="ЧЧ:ММ"
          />
        </div>
        <label className="flex flex-col font-bold">
          Заметка
          <textarea
            defaultValue={response.formData?.get("note") as string}
            className="outline-none border border-border rounded-xl p-2"
            name="note"
            placeholder="Что важно знать о вакансии"
          />
        </label>
        * Обязательные поля
        {!response.success && <p className="text-error">{response.message}</p>}
        <div className="flex gap-3 justify-around">
          <button
            type="button"
            onClick={() => confirmationDialogRef.current?.showModal()}
            className="flex-1 font-bold rounded-xl border border-border p-3 hover:bg-border"
          >
            Отмена
          </button>
          {isPending ? 
          <button
            disabled
            type="submit"
            className="bg-accent-hover/90 rounded-xl font-bold text-surface flex-2"
          >
            Отправка...
          </button>
          : 
          <button
            type="submit"
            className="bg-accent rounded-xl font-bold text-surface flex-2 hover:bg-accent-hover"
          >
            Создать отклик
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
