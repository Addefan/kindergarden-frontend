import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const useChildrenCount = () => {
  const childrenCountUrl = `${apiUrl}/children_count`;
  const {
    data: childrenCountData,
    fetchData: fetchChildrenCountData,
    isLoading: isChildrenCountLoading,
  } = useApiRequest({ method: "get", url: childrenCountUrl });

  return { childrenCountData, fetchChildrenCountData, isChildrenCountLoading };
};
