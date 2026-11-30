import { useSearchParams } from "react-router";

export const useURL = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const storeInUrl = (key, value) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set(key, value);
      return params;
    });
  };

  const getFromUrl = (key) => {
    return searchParams.get(key);
  };

  return { getFromUrl, storeInUrl };
};
