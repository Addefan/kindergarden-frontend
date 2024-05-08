import React from "react";
import NotifierProvider from "@/contexts/NotifierContext.jsx";
import Notifier from "@/components/shared/notifier/Notifier.jsx";
import ParentsEdit from "@/components/parents_edit/ParentsEdit.jsx";

const ParentsEditPage = () => {
  return (
    <NotifierProvider>
      <Notifier />
      <div className="container">
        <ParentsEdit />
      </div>
    </NotifierProvider>
);
};

export default ParentsEditPage;