'use client'
import { ApplicationResponse } from "@/app/types/applications";
import { RefObject, SetStateAction, useEffect } from "react";
import Select from "./Select";
import Input from "./Input";
import { changeApplications, deleteApplication } from "@/app/lib/applications";

export default function EditDialogWindow({
  onClose,
  clickedApplication,
  dialogRef,
}: {
  onClose: () => void;
  clickedApplication: ApplicationResponse;
  dialogRef: RefObject<HTMLDialogElement | null>;
}) {
  useEffect(()=>{
    dialogRef.current?.showModal()
  },
  [])
  return (
    <dialog className="bg-foreground m-auto" ref={dialogRef} onClose={onClose}>
      <form action={changeApplications}>
        <button
          onClick={() => dialogRef.current?.close()}
          type="button"
          className="hover:bg-accent-hover"
        >
          К откликам
        </button>
        <div>
          <h1>{clickedApplication.job_title}</h1>
          <div>
            <p>{clickedApplication.company_name}</p>
            <p>{clickedApplication.work_format}</p>
          </div>
          <p>От {clickedApplication.salary_from} ₽</p>
        </div>
        <Input textLabel="" type="hidden" name="id" value={clickedApplication.id}/>
        <Select
        name='status'
          textLabel="Следующий шаг"
          selectList={[
            "Сохранено",
            "Откликнулся",
            "Собеседование",
            "Оффер",
            "Отказ",
          ]}
        />
        <Input name='next_step' textLabel="Следующий шаг" placeholder="Что сделать дальше"/>
        <div>
          <Input name='next_step_date' textLabel="Дата" placeholder="ДД.ММ.ГГГГ" />
          <Input name='next_step_time' textLabel="Время" placeholder="ЧЧ:ММ" />
        </div>
        <label>
          Заметка
          <textarea name="note" placeholder="Что важно знать о вакансии" />
        </label>
        <div>
          <button type="submit" className="hover:bg-accent-hover">
            Сохранить изменения
          </button>
          <button onClick={()=>deleteApplication(clickedApplication.id)} type="button" className="hover:bg-accent-hover">
            Удалить отклик
          </button>
        </div>
      </form>
    </dialog>
  );
}
