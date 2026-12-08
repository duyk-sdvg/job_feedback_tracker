"use client";

import { useRef, useState } from "react";
import AddDialogWindow from "./AddDialogWindow";
import FilterMenu from "./FilterMenu";
import Header from "./Heading";
import JobGrid from "./JobGrid";
import SearchFilter from "./SearchFilter";
import { ApplicationResponse, SortSelect } from "@/app/types/applications";
import EditDialogWindow from "./EditDialogWindow";

export default function ApplicationApp({
  applicationData,
}: {
  applicationData: ApplicationResponse[];
}) {
  const addDialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);
  const [sortInput, setSortInput] = useState("")
  const [sortSelect, setSortSelect] = useState<SortSelect>("created");
  const [clickedIdApplication, setClickedIdApplication] = useState<number>(-1);

  const clickedApplication = applicationData.find(
    (val) => val.id === clickedIdApplication,
  );

  let sortApplicationData = applicationData.filter((val)=> val.company_name.toLowerCase().trim().includes(sortInput.toLowerCase().trim()) || val.job_title.toLowerCase().trim().includes(sortInput.toLowerCase().trim()));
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

  console.log(sortInput, sortApplicationData)

  return (
    <div className="relative">
      <Header dialogRef={addDialogRef} />
      <FilterMenu />
      <SearchFilter setSortInput={setSortInput} setSortSelect={setSortSelect} />
      <JobGrid
        applicationData={sortApplicationData}
        dialogRef={editDialogRef}
        onClickApplication={setClickedIdApplication}
      />
      <AddDialogWindow dialogRef={addDialogRef} />
      {clickedApplication && (
        <EditDialogWindow
          clickedApplication={clickedApplication}
          dialogRef={editDialogRef}
        />
      )}
    </div>
  );
}
