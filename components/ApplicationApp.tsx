"use client";

import { useRef, useState } from "react";
import AddDialogWindow from "./AddDialogWindow";
import FilterMenu from "./FilterMenu";
import Header from "./Heading";
import JobGrid from "./JobGrid";
import SearchFilter from "./SearchFilter";
import {
  ApplicationResponse,
  SortSelectVal,
  StatusFormatVal,
} from "@/app/types/applications";
import EditDialogWindow from "./EditDialogWindow";
import ConfirmationDialogWindow from "./СonfirmationDialogWindow";

export default function ApplicationApp({
  applicationData,
}: {
  applicationData: ApplicationResponse[];
}) {
  const addDialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);
  const confirmationDialogWindow = useRef<HTMLDialogElement>(null)
  const addFormRef = useRef<HTMLFormElement>(null)
  const [statusFormat, setStatusFormat] = useState<StatusFormatVal>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortSelect, setSortSelect] = useState<SortSelectVal>("created");
  const [clickedIdApplication, setClickedIdApplication] = useState<number | null>(-1);


  const clickedApplication = applicationData.find(
    (val) => val.id === clickedIdApplication,
  );

  let sortApplicationData = [...applicationData].filter(
    comparators[statusFormat],
  );

  sortApplicationData = sortApplicationData.filter(
    (val) =>
      val.company_name
        .toLowerCase()
        .trim()
        .includes(searchQuery.toLowerCase().trim()) ||
      val.job_title
        .toLowerCase()
        .trim()
        .includes(searchQuery.toLowerCase().trim()),
  );
  if (sortSelect === "created")
    sortApplicationData.sort(
      (a, b) => b.created_at.getTime() - a.created_at.getTime(),
    );
  if (sortSelect === "updated")
    sortApplicationData.sort(
      (a, b) => b.updated_at.getTime() - a.updated_at.getTime(),
    );
  if (sortSelect === "next_step")
    sortApplicationData.sort(
      (a, b) =>
        (a.next_step_date?.getTime() ?? 0) - (b.next_step_date?.getTime() ?? 0),
    );

  return (
    <div className="relative p-5 flex flex-col gap-3">
      <Header dialogRef={addDialogRef} />
      <FilterMenu setStatusFormat={setStatusFormat} />
      <SearchFilter
        setSortInput={setSearchQuery}
        setSortSelect={setSortSelect}
      />
      <JobGrid
        applicationData={sortApplicationData}
        dialogRef={editDialogRef}
        onClickApplication={setClickedIdApplication}
      />
      <AddDialogWindow formRef={addFormRef} dialogRef={addDialogRef} confirmationDialogRef={confirmationDialogWindow}/>
      <ConfirmationDialogWindow formRef={addFormRef} parentDialogRef={addDialogRef} dialogRef={confirmationDialogWindow}/>
      {clickedApplication && (
        <EditDialogWindow
          onClose={()=>setClickedIdApplication(null)}
          clickedApplication={clickedApplication}
          dialogRef={editDialogRef}
        />
      )}
    </div>
  );
}

const comparators = {
  all: () => 1,
  saved: (val: ApplicationResponse) => val.status.includes("Сохранено"),
  responded: (val: ApplicationResponse) => val.status.includes("Откликнулся"),
  interview: (val: ApplicationResponse) => val.status.includes("Собеседование"),
  offer: (val: ApplicationResponse) => val.status.includes("Оффер"),
  refusal: (val: ApplicationResponse) => val.status.includes("Отказ"),
};
