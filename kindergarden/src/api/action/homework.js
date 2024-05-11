import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";
import FormData from "form-data";

export const updateTaskApi = async ({ date, group, id, taskData }) => {
  const filesIds = taskData.taskfile_set.map(({ id: fileId }) => fileId);
  let taskfile_set = [];
  let fileUploadPromises = [];

  for (const file of Object.values(taskData.files || {})) {
    const fd = new FormData();
    fd.append("file", file);
    fileUploadPromises.push(
      api.post(`${apiUrl}/taskFiles/`, fd, { headers: { "Content-Type": "multipart/form-data" } })
    );
  }

  const fileUploadResponses = await Promise.all(fileUploadPromises);
  fileUploadResponses.forEach((response) => {
    taskfile_set.push(response.data.id);
  });

  const response = await api.put(`${apiUrl}/groupTasks/${id}/`, {
    ...taskData,
    date,
    group,
    taskfile_set: [...filesIds, ...taskfile_set],
  });
  return response.data;
};

export const createTaskApi = async ({ date, group, taskData }) => {
  let taskfile_set = [];
  let fileUploadPromises = [];

  for (const file of Object.values(taskData.files || {})) {
    const fd = new FormData();
    fd.append("file", file);
    fileUploadPromises.push(
      api.post(`${apiUrl}/taskFiles/`, fd, { headers: { "Content-Type": "multipart/form-data" } })
    );
  }

  const fileUploadResponses = await Promise.all(fileUploadPromises);
  fileUploadResponses.forEach((response) => {
    taskfile_set.push(response.data.id);
  });

  const response = await api.post(`${apiUrl}/groupTasks/`, {
    ...taskData,
    date,
    group,
    taskfile_set,
  });
  return response.data;
};

export const createMarkApi = async ({ childId, taskId, markData }) => {
  const response = api.post(`${apiUrl}/groupTasks/${taskId}/setMark/`, { ...markData, child: +childId, task: taskId });
  return response.data;
};

export const createHomeworkApi = async ({ lessonId, homeworkData }) => {
  return await api.post(`${apiUrl}/homeWork/`, {
    ...homeworkData,
    lesson: lessonId,
  });
};

export const updateHomeworkApi = async ({ id, lessonId, homeworkData }) => {
  return await api.put(`${apiUrl}/homeWork/${id}/`, { ...homeworkData, lesson: lessonId });
};

export const updateCourseTaskApi = async ({ date, course, id, taskData }) => {
  const filesIds = taskData.taskfile_set.map(({ id: fileId }) => fileId);
  let taskfile_set = [];
  let fileUploadPromises = [];

  for (const file of Object.values(taskData.files || {})) {
    const fd = new FormData();
    fd.append("file", file);
    fileUploadPromises.push(
      api.post(`${apiUrl}/taskFiles/`, fd, { headers: { "Content-Type": "multipart/form-data" } })
    );
  }

  const fileUploadResponses = await Promise.all(fileUploadPromises);
  fileUploadResponses.forEach((response) => {
    taskfile_set.push(response.data.id);
  });

  const response = await api.put(`${apiUrl}/courseTasks/${id}/`, {
    ...taskData,
    date,
    course,
    taskfile_set: [...filesIds, ...taskfile_set],
  });
  return response.data;
};

export const createCourseTaskApi = async ({ date, course, course_event, taskData }) => {
  let taskfile_set = [];
  let fileUploadPromises = [];

  for (const file of Object.values(taskData.files || {})) {
    const fd = new FormData();
    fd.append("file", file);
    fileUploadPromises.push(
      api.post(`${apiUrl}/taskFiles/`, fd, { headers: { "Content-Type": "multipart/form-data" } })
    );
  }

  const fileUploadResponses = await Promise.all(fileUploadPromises);
  fileUploadResponses.forEach((response) => {
    taskfile_set.push(response.data.id);
  });

  const response = await api.post(`${apiUrl}/courseTasks/`, {
    ...taskData,
    date,
    course,
    taskfile_set,
    course_event,
  });
  return response.data;
};
