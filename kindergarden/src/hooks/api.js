import { useState } from "react";

export const useLoaderAndErrors = (request) => {
  const [isLoading, setIsLoading] = useState(true);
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
