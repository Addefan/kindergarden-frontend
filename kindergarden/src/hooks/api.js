import { useState } from "react";

export const useLoaderAndErrors = (request) => {
  // TODO: set initial false and repair existing components from fail before sent request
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
        setErrors(e.response.data || e.message);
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
