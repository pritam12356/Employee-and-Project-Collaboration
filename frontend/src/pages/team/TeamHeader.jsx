import { useSelector } from "react-redux";

function TeamHeader({ totalEmployees, openModal }) {
  const user = useSelector((state) => state.auth.user);

  const isAdmin = user?.role === "admin";

  return (
    <div className="px-1 py-2 border rounded-xl border-gray-200 bg-white">
      <h1 className="text-[27px] font-semibold text-[#1F1F1F] pl-8">
        Employee
      </h1>

      <p className="mt-1 text-sm text-gray-500 pl-8">
        {totalEmployees} Total Employees
      </p>

      <div className="flex justify-end mt-5 mr-4 gap-3">
        <button
          type="button"
          className="h-8 px-4 border border-gray-300 rounded-lg bg-white text-sm hover:bg-gray-50"
        >
          Sort
        </button>

        <button
          type="button"
          className="h-8 px-4 border border-gray-300 rounded-lg bg-white text-sm hover:bg-gray-50"
        >
          Filter
        </button>

        {isAdmin && (
          <button
            type="button"
            onClick={openModal}
            className="h-8 px-5 rounded-lg bg-[#7C3AED] text-white text-sm hover:bg-[#6D28D9]"
          >
            + Create
          </button>
        )}
      </div>
    </div>
  );
}

export default TeamHeader;
