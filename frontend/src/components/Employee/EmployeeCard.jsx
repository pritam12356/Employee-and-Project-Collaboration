import {
  Trash2,
  Mail,
  Phone,
  Building2,
  BadgeCheck,
  CalendarDays,
} from "lucide-react";

function EmployeeCard({
  employee,
  onDelete,
  onEdit,
}) {
  const handleDelete = () => {
    const confirmDelete = window.confirm(
      `Delete ${employee.fullName}?`
    );

    if (!confirmDelete) return;

    onDelete(employee._id);
  };

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Header */}

      <div className="flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-[#5B3DF5] to-[#7357FF] px-6 py-5">

        <div className="flex items-center gap-4">

          <img
            src={
              employee.profileImage ||
              `https://ui-avatars.com/api/?background=5B3DF5&color=fff&name=${encodeURIComponent(
                employee.fullName
              )}`
            }
            alt={employee.fullName}
            className="h-16 w-16 rounded-full border-4 border-white object-cover"
          />

          <div>

            <h2 className="text-lg font-semibold text-white">
              {employee.fullName}
            </h2>

            <p className="mt-1 text-sm capitalize text-[#E9E5FF]">
              {employee.role}
            </p>

          </div>

        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            employee.isActive
              ? "bg-[#ECFDF3] text-[#039855]"
              : "bg-[#FEF3F2] text-[#D92D20]"
          }`}
        >
          {employee.isActive ? "Active" : "Inactive"}
        </span>

      </div>

      {/* Body */}

      <div className="space-y-5 p-6">

        <div className="flex items-center gap-3">

          <BadgeCheck
            size={18}
            className="text-[#5B3DF5]"
          />

          <span className="text-[14px] font-medium text-[#344054]">
            {employee.employeeId}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Mail
            size={18}
            className="text-[#5B3DF5]"
          />

          <span className="text-[14px] text-[#344054]">
            {employee.email}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Building2
            size={18}
            className="text-[#5B3DF5]"
          />

          <span className="text-[14px] text-[#344054]">
            {employee.department || "-"}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <BadgeCheck
            size={18}
            className="text-[#5B3DF5]"
          />

          <span className="text-[14px] text-[#344054]">
            {employee.designation || "-"}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Phone
            size={18}
            className="text-[#5B3DF5]"
          />

          <span className="text-[14px] text-[#344054]">
            {employee.phone || "-"}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <CalendarDays
            size={18}
            className="text-[#5B3DF5]"
          />

          <span className="text-[14px] text-[#344054]">
            {employee.joiningDate
              ? new Date(employee.joiningDate).toLocaleDateString()
              : "-"}
          </span>

        </div>

      </div>

      {/* Footer */}

      <div className="flex gap-3 border-t border-[#EAECF0] bg-[#FCFCFD] px-6 py-4">

        <button
          onClick={() => onEdit(employee)}
          className="flex-1 rounded-xl bg-[#5B3DF5] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#4C32D9]"
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F04438] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#D92D20]"
        >
          <Trash2 size={18} />
          Delete
        </button>

      </div>

    </div>
  );
}

export default EmployeeCard;