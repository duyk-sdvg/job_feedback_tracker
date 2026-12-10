"use server";

import { cacheLife } from "next/cache";
import { ApplicationResponse } from "../types/applications";
import { pool } from "@/app/lib/db";

export async function getApplications() {
  "use cache";
  cacheLife("minutes");
  const result = await pool.query("SELECT * FROM applications");
  const data: ApplicationResponse[] = result.rows;
  return data;
  // const url = '/api/applications'
  // const response = await fetch(url)
  // if(response.ok){
  //     const data: ApplicationResponse = await response.json()
  //     return data
  // }
  // throw new Error('не прошел response')
}

export async function addApplications(formData: FormData) {

  const job_title = (formData.get("job_title") as String).trim();
  const company_name = (formData.get("company_name") as String).trim();
  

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
      formData.get("work_format"),
      formData.get("salary_from"),
      formData.get("next_step"),
      formData.get("next_step_date"),
      formData.get("next_step_time"),
      formData.get("note"),
      formData.get("status"),
      formData.get("vacancy_url"),
    ],
  );
}

export async function changeApplications(formData: FormData) {
  const result = await pool.query(
    "UPDATE applications\
    SET status = $1,\
    next_step = $2,\
    next_step_date = $3,\
    next_step_time = $4,\
    note = $5,\
    updated_at = NOW()\
    WHERE id = $6",
    [
      formData.get("status"),
      formData.get("next_step"),
      formData.get("next_step_date"),
      formData.get("next_step_time"),
      formData.get("note"),
      formData.get("id"),
    ]
  )
}

export async function deleteApplication(id:number){
  const result = await pool.query(
    "DELETE FROM applications\
    WHERE id = $1",[id]
  )
}

