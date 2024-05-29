import { useState } from "react";

export const useLoaderAndErrors = (request) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState(null);

  return [
    async function (...args) {
      let response;

      setIsLoading(true);
      setErrors(null);

      try {
        response = await request(...args);
      } catch (e) {
        if (e.response.status !== 401) {
          setErrors(e.message || e.response?.data);
        }
      } finally {
        setIsLoading(false);
      }
      return response;
    },
    isLoading,
    errors,
  ];
};

export const useModifyResponse = (request, modify) => {
  return async function (...args) {
    const response = await request(...args);
    return modify(response);
  };
};
