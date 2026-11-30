export const sortBy = (elements, sortValue) => {
  const [field, direction] = sortValue.split("-");

  return [...elements]
    .sort((a, b) => {
      if (typeof a[field] === "string") {
        return direction === "asc"
          ? a[field].localeCompare(b[field])
          : b[field].localeCompare(a[field]);
      }

      if (typeof a[field] === "number") {
        return direction === "asc" ? a[field] - b[field] : b[field] - a[field];
      }

      if (typeof a[field] === "boolean") {
        return direction === "asc"
          ? Number(a[field]) - Number(b[field])
          : Number(b[field]) - Number(a[field]);
      }

      return 0;
    })
    .map((el) => ({ ...el }));
};
