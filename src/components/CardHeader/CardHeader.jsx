import { FaPlusCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContact } from "../ContactContext";

const CardHeader = () => {
  const { searchRef, handleContactSearch } = useContact();
  return (
    <div className="p-6 border-b">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-semibold">All Contacts</h2>

        {/* Search */}
        <div className="flex w-full md:w-1/2">
          <input
            ref={searchRef}
            type="text"
            placeholder="search contact"
            className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleContactSearch}
            className="px-6 bg-green-600 text-white rounded-r-md hover:bg-green-700"
          >
            Search
          </button>
        </div>

        {/* Add Button */}
        <Link to={`/home/addcontact`}>
          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            <FaPlusCircle></FaPlusCircle>
            Add New
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CardHeader;
