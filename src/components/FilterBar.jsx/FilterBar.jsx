import { useContact } from "../ContactContext";

const FilterBar = () => {
  const { setCurrentFilter } = useContact();
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 border-b">
      <div className="text-xl font-semibold flex items-center gap-2">
        <i className="fa fa-filter text-green-600"></i>
        Filter
      </div>

      <select
        onChange={(e) => setCurrentFilter(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        <option value="all">Default</option>
        <option value="first">First Name (A → Z)</option>
        <option value="last">Last Name (A → Z)</option>
        <option value="oldest">Oldest To First</option>
      </select>
    </div>
  );
};

export default FilterBar;
