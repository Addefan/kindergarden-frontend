import { useState } from "react";
import { createHomeworkApi, updateHomeworkApi } from "@/api/action/homework.js";

export const useUpdateHomework = ({ onSubmit, id, lessonId }) => {
  const [loading, setLoading] = useState(false);

  const updateHomework = async (homeworkData) => {
    setLoading(true);

    const response = await updateHomeworkApi({ id, lessonId, homeworkData });
    if (response.status === 200) {
      const data = response.data;
      console.error(data);
    } else onSubmit();
    setLoading(false);
  };

  return [updateHomework, loading];
};

export const useCreateHomework = ({ onSubmit, lessonId }) => {
  const [loading, setLoading] = useState(false);

  const createHomework = async (homeworkData) => {
    setLoading(true);

    const response = await createHomeworkApi({ lessonId, homeworkData });
    if (response.status === 200) {
      const data = response.data;
      console.error(data);
      setLoading(false);
    } else onSubmit();
    setLoading(false);
  };

  return [createHomework, loading];
};
