"use client";

import { useRef, useState } from "react";
import AddDialogWindow from "./AddDialogWindow";
import FilterMenu from "./FilterMenu";
import Header from "./Heading";
import JobGrid from "./JobGrid";
import SearchFilter from "./SearchFilter";
import { ApplicationResponse } from "@/app/types/applications";
import EditDialogWindow from "./EditDialogWindow";

export default function ApplicationApp({
  applicationData,
}: {
  applicationData: ApplicationResponse[];
}) {
  const addDialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);
  const [clickedIdApplication, setClickedIdApplication] = useState<number>(-1);
  console.log(clickedIdApplication, "clickedIdApplication")
  const clickedApplication = applicationData.find(
    (val) => val.id === clickedIdApplication,
  );

  return (
    <div className="relative">
      <Header dialogRef={addDialogRef} />
      <FilterMenu />
      <SearchFilter />
      <JobGrid
        applicationData={applicationData}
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
