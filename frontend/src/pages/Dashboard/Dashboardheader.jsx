import { useSelector } from "react-redux";
import {
  FiFilter,
  FiPlus,
  FiSliders,
  FiChevronDown,
} from "react-icons/fi";

function DashboardHeader({
  activeTab,
  setActiveTab,
  totalProjects,
  openModal,
  projectCounts,
}) {
  const user = useSelector((state) => state.auth.user);

  const isAdmin = user?.role === "admin";

  const tabs = [
    {
      id: 1,
      title: "All",
      count: projectCounts?.all ?? totalProjects ?? 0,
    },
    {
      id: 2,
      title: "Active",
      count: projectCounts?.Active ?? 0,
    },
    {
      id: 3,
      title: "On Hold",
      count: projectCounts?.["On Hold"] ?? 0,
    },
    {
      id: 4,
      title: "Completed",
      count: projectCounts?.Completed ?? 0,
    },
  ];

  return (
    <div className="w-full">

      {/* =========================
            Desktop Layout
      ========================= */}

      <div className="hidden lg:block">

        {/* Title */}

        <div className="flex flex-col gap-[6px]">

          <h1 className="text-[40px] font-semibold leading-none text-[#202224]">
            Projects
          </h1>

          <p className="text-sm font-normal text-[#8E92BC]">
            {totalProjects} Total Projects
          </p>

        </div>

        {/* Header Row */}

        <div className="mt-8 flex h-[50px] items-center justify-between">
                    {/* Left Side */}

          <div className="relative flex h-full items-end">

            {/* Bottom Border */}

            <div className="absolute bottom-0 left-0 w-full border-b border-[#ECECEC]" />

            <div className="flex h-full items-end gap-8">

              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.title)}
                  className={`relative h-full pb-[14px] transition-all duration-200 ${
                    activeTab === tab.title
                      ? "text-[#5B3DF5]"
                      : "text-[#6B7280] hover:text-[#5B3DF5]"
                  }`}
                >
                  <div className="flex items-center gap-2">

                    <span className="text-[15px] font-medium">
                      {tab.title}
                    </span>

                    <span
                      className={`rounded-full px-2 py-[2px] text-xs font-semibold ${
                        activeTab === tab.title
                          ? "bg-[#EEEAFE] text-[#5B3DF5]"
                          : "bg-[#F3F4F6] text-[#6B7280]"
                      }`}
                    >
                      {tab.count}
                    </span>

                  </div>

                  {activeTab === tab.title && (
                    <div className="absolute bottom-0 left-1/2 h-[3px] w-[120%] -translate-x-1/2 rounded-full bg-[#5B3DF5]" />
                  )}
                </button>
              ))}

            </div>

          </div>

          {/* Right Side */}

          <div className="flex items-center gap-3">
                        {/* Sort */}

            <button
              className="flex h-[42px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 text-sm font-medium text-[#374151] transition hover:border-[#5B3DF5] hover:text-[#5B3DF5]"
            >
              <FiSliders size={16} />
              <span>Sort</span>
              <FiChevronDown size={16} />
            </button>

            {/* Filter */}

            <button
              className="flex h-[42px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 text-sm font-medium text-[#374151] transition hover:border-[#5B3DF5] hover:text-[#5B3DF5]"
            >
              <FiFilter size={16} />
              <span>Filter</span>
              <FiChevronDown size={16} />
            </button>

            {/* Create Project */}

            {isAdmin && (
              <button
                onClick={openModal}
                className="flex h-[44px] items-center gap-2 rounded-xl bg-[#5B3DF5] px-6 text-sm font-medium text-white shadow-sm transition hover:bg-[#4C32D9]"
              >
                <FiPlus size={18} />
                <span>Create</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* Mobile Layout */}

      <div className="flex flex-col gap-4 lg:hidden">

        {/* Heading */}

        <div>

          <h1 className="text-[26px] font-semibold leading-none text-[#202224]">
            Projects
          </h1>

          <p className="mt-1.5 text-sm text-[#8E92BC]">
            {totalProjects} Total Projects
          </p>

        </div>

        {/* Controls: Tab dropdown + Filter + Create */}

        <div className="flex items-center gap-3">

          {/* Tab Dropdown */}

          <div className="relative flex-1">

            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="h-[42px] w-full appearance-none rounded-xl border border-[#E5E7EB] bg-white pl-4 pr-9 text-sm font-medium text-[#374151] focus:outline-none"
            >
              {tabs.map((tab) => (
                <option key={tab.id} value={tab.title}>
                  {tab.title}
                </option>
              ))}
            </select>

            <FiChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#374151]"
            />

          </div>

          {/* Filter */}

          <button
            className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#374151]"
          >
            <FiSliders size={16} />
          </button>

          {/* Create Project */}

          {isAdmin && (
            <button
              onClick={openModal}
              className="flex h-[42px] shrink-0 items-center justify-center rounded-xl bg-[#5B3DF5] px-6 text-sm font-medium text-white shadow-sm transition hover:bg-[#4C32D9]"
            >
              Create
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default DashboardHeader;