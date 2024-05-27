import { useState } from "react";
import { createLessonApi, updateLessonApi } from "@/api/action/lessons.js";

export const useCreateLesson = ({ onSubmit }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const createLesson = async (lessonData) => {
    setErrors({});
    setIsLoading(true);

    const response = await createLessonApi(lessonData);

    if (response.status !== 200) {
      setErrors({ non_field_errors: ["Произошла незвестная ошибка"] });
      const data = response.data;
      setErrors(data);
    } else onSubmit();

    setIsLoading(false);
  };

  return [createLesson, isLoading, errors];
};

export const useUpdateLesson = ({ onSubmit, id }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const updateLesson = async (lessonData) => {
    setErrors({});
    setIsLoading(true);

    const response = await updateLessonApi({ id, lessonData });
    if (response.status !== 200) {
      setErrors({ non_field_errors: ["Произошла незвестная ошибка"] });
      const data = response.data;
      setErrors(data);
    } else onSubmit();

    setIsLoading(false);
  };

  return [updateLesson, isLoading, errors];
};
