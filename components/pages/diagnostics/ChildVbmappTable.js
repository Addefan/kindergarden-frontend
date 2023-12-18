import React from "react";
import { useVbmappDetails } from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildVbmappTable = ({ child }) => {
  const { data, isLoading: isSessionsLoading } = useVbmappDetails({ childId: child.id });

  return isSessionsLoading ? (
    <Loader />
  ) : (
    <DiagnosticsQuestionsTable sessions={data.sessions} childrenList={[child]} conclusions={data.conclusions} />
  );
};

export default ChildVbmappTable;
