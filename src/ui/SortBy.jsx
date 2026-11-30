import Select from "./Select";
import { useURL } from "../hooks/useURL";

const SortBy = ({ options, defaultValue }) => {
  const { storeInUrl, getFromUrl } = useURL();

  const handleChange = (e) => {
    storeInUrl("sort", e.target.value);
  };

  return (
    <Select
      options={options}
      type="white"
      onChange={handleChange}
      activeValue={getFromUrl("sort") ?? defaultValue}
    />
  );
};

export default SortBy;
