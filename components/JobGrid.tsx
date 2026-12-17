import { ApplicationResponse } from "@/app/types/applications";
import { Dispatch, RefObject, SetStateAction } from "react";

export default function JobGrid({
  onOpen,
  applicationData,
  onClickApplication,
}: {
  onOpen: (state:boolean) => void;
  onClickApplication: Dispatch<SetStateAction<number | null>>;
  applicationData: ApplicationResponse[];
}) {
  return (
    <div className="flex flex-col bg-surface border border-border rounded-2xl">
      <div className="py-2 px-3 grid grid-cols-[4fr__2fr_3fr_1fr] border-b-3 border-border">
        <p>Вакансия</p>
        <p>Статус</p>
        <p>Следующий шаг</p>
        <p>Обновленло</p>
      </div>
      {applicationData.map((job) => (
        <button
          onClick={() => {
            onClickApplication(job.id);
            onOpen(true)
          }}
          className="p-3 grid grid-cols-[4fr__2fr_3fr_1fr] border-b-3 last:border-transparent border-border text-left"
          key={job.id}
        >
          <div>
            <p className="font-bold text-2xl">{job.job_title}</p>
            <div className="flex gap-5">
              <p>{job.company_name}</p>
              <p>{job.work_format}</p>
            </div>
            {job.salary_from? <p>От {job.salary_from} ₽</p> : <p>Зарплата не указана</p> }
          </div>

          <p>{job.status}</p>

          <div>
            <p className="font-bold text-xl">{job.next_step}</p>
            <div className="flex gap-5">
              <p>
                {job.next_step_date && job.next_step_date.toLocaleDateString()}
              </p>
              <p>{job.next_step_time && job.next_step_time.toString()}</p>
            </div>
          </div>
          <p>{job.updated_at.toLocaleDateString()}</p>
        </button>
      ))}
    </div>
  );
}
