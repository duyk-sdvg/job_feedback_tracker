"use server";

import { cacheLife, cacheTag, updateTag } from "next/cache";
import { ApplicationResponse } from "../types/applications";
import { pool } from "@/app/lib/db";
import {
  isValidOptionalDate,
  isValidOptionalSalary,
  isValidOptionalTime,
} from "./validation";
import { formatDate } from "./formatDate";

export async function getApplications() {
  "use cache";
  cacheLife("minutes");
  cacheTag("application");
  const result = await pool.query("SELECT * FROM applications");
  const data: ApplicationResponse[] = result.rows;
  return data;
}

export async function addApplications(prevState: any, formData: FormData) {
  const job_title = (formData.get("job_title") as String).trim();
  const company_name = (formData.get("company_name") as String).trim();
  const work_format = formData.get("work_format");
  const salary_from = (formData.get("salary_from") as String).trim() || null;
  const next_step = (formData.get("next_step") as String).trim() || null;
  const next_step_date =
    (formData.get("next_step_date") as String).trim() || null;
  const next_step_time =
    (formData.get("next_step_time") as String).trim() || null;
  const note = (formData.get("note") as String).trim() || null;
  const status = formData.get("status");
  const vacancy_url = (formData.get("vacancy_url") as String).trim() || null;

  if (!job_title.length)
    return {
      message: "Отсутствует название должности",
      success: false,
      formData: formData,
    };
  if (!company_name.length)
    return {
      message: "Отсутствует название компании",
      success: false,
      formData: formData,
    };
  if (!isValidOptionalDate(next_step_date))
    return {
      message: "Неверная или несуществующая дата",
      success: false,
      formData: formData,
    };
  if (!isValidOptionalSalary(salary_from)) {
    return {
      message: "Неверная зарплата",
      success: false,
      formData: formData,
    };
  }
  if (!isValidOptionalTime(next_step_time, next_step_date)) {
    return {
      message: "Неверное время",
      success: false,
      formData: formData,
    };
  }

  const next_step_formatDate =
    next_step_date !== null ? formatDate(next_step_date) : null;

  const result = await pool.query(
    "INSERT INTO applications (job_title, company_name, work_format,\
    salary_from,\
    next_step,\
    next_step_date,\
    next_step_time,\
    note, status, vacancy_url\
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)",
    [
      job_title,
      company_name,
      work_format,
      salary_from,
      next_step,
      next_step_formatDate,
      next_step_time,
      note,
      status,
      vacancy_url,
    ],
  );
  updateTag("application");
  return { message: "Запись успешно добавлена", success: true, formData: null };
}

export async function changeApplications(prevState: any, formData: FormData) {
  const status = formData.get("status");
  const next_step = (formData.get("next_step") as String).trim() || null;
  const next_step_date =
    (formData.get("next_step_date") as String).trim() || null;
  const next_step_time =
    (formData.get("next_step_time") as String).trim() || null;
  const note = (formData.get("note") as String).trim() || null;
  const id = formData.get("id");

  if (!isValidOptionalDate(next_step_date))
    return {
      message: "Неверная или несуществующая дата",
      success: false,
      formData: formData,
    };
  if (!isValidOptionalTime(next_step_time, next_step_date)) {
    return {
      message: "Неверное время",
      success: false,
      formData: formData,
    };
  }

  const next_step_formatDate =
    next_step_date !== null ? formatDate(next_step_date) : null;

  const result = await pool.query(
    "UPDATE applications\
    SET status = $1,\
    next_step = $2,\
    next_step_date = $3,\
    next_step_time = $4,\
    note = $5,\
    updated_at = NOW()\
    WHERE id = $6",
    [status, next_step, next_step_formatDate, next_step_time, note, id],
  );
  updateTag("application");
  return { message: "Изменения сохранены", success: true, formData: null };
}

export async function deleteApplication(prevState: any, id: number) {
  const result = await pool.query(
    "DELETE FROM applications\
    WHERE id = $1",
    [id],
  );
  updateTag("application");
  return { message: "Успешно удалено", success: true, formData: null };
}
