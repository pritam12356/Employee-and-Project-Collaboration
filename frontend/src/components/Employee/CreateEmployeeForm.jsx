import { useEffect, useState } from "react";

const departments = [
  "IT",
  "HR",
  "Finance",
  "Testing",
  "Marketing",
  "Sales",
];

function CreateEmployeeForm({
  closeModal,
  onCreateEmployee,
  onUpdateEmployee,
  employee,
  isEdit,
  isSubmitting,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    department: "",
    designation: "",
    phone: "",
    joiningDate: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit && employee) {
      setFormData({
        fullName: employee.fullName || "",
        email: employee.email || "",
        password: "",
        department: employee.department || "",
        designation: employee.designation || "",
        phone: employee.phone || "",
        joiningDate: employee.joiningDate
          ? employee.joiningDate.split("T")[0]
          : "",
      });
    } else {
      setFormData({
        fullName: "",
        email: "",
        password: "",
        department: "",
        designation: "",
        phone: "",
        joiningDate: "",
      });
    }
  }, [employee, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const phone = value
        .replace(/\D/g, "")
        .slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        phone,
      }));

      return;
    }

    if (name === "fullName") {
      const fullName = value.replace(
        /[^a-zA-Z ]/g,
        ""
      );

      setFormData((prev) => ({
        ...prev,
        fullName,
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const {
      fullName,
      email,
      password,
      department,
      designation,
      phone,
      joiningDate,
    } = formData;

    if (!fullName.trim())
      return "Full Name is required";

    if (fullName.trim().length < 3)
      return "Full Name must be at least 3 characters";

    if (!/^[A-Za-z ]+$/.test(fullName))
      return "Full Name can contain only letters";

    if (!email.trim())
      return "Email is required";

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email))
      return "Enter a valid email address";

    if (!isEdit) {
      if (!password)
        return "Password is required";

      if (password.length < 6)
        return "Password must be at least 6 characters";
    }

    if (!department)
      return "Please select department";

    if (!designation.trim())
      return "Designation is required";

    if (!phone)
      return "Phone number is required";

    if (!/^\d{10}$/.test(phone))
      return "Phone number must be exactly 10 digits";

    if (!joiningDate)
      return "Joining Date is required";

    const selectedDate = new Date(joiningDate);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (selectedDate > today)
      return "Joining Date cannot be in future";

    return "";
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const validationError = validateForm();

  if (validationError) {
    setError(validationError);
    return;
  }

  setError("");

  try {
    const submitData = {
      ...formData,
    };

    // Remove password while updating
    if (isEdit) {
      delete submitData.password;
    }

    if (isEdit) {
      await onUpdateEmployee(submitData);
    } else {
      await onCreateEmployee(submitData);
    }

    closeModal();
  } catch (error) {
    setError(
      error.response?.data?.message ||
        (isEdit
          ? "Failed to update employee"
          : "Failed to create employee")
    );
  }
};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl rounded-2xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b px-8 py-6">

          <h2 className="text-3xl font-semibold">
            {isEdit
              ? "Update Employee"
              : "Create Employee"}
          </h2>

          <button
            type="button"
            onClick={closeModal}
            disabled={isSubmitting}
            className="text-3xl text-gray-400 hover:text-black"
          >
            ×
          </button>

        </div>

        {error && (
          <div className="mx-8 mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-600">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6 p-8"
        >
                    <div>
            <label className="mb-2 block text-sm font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              maxLength={50}
              placeholder="Enter Full Name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600"
            />
          </div>

          {!isEdit && (
            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                placeholder="Enter Password"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Department
            </label>

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600"
            >
              <option value="">
                Select Department
              </option>

              {departments.map((department) => (
                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Designation
            </label>

            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Enter Designation"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Phone
            </label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              placeholder="9876543210"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Joining Date
            </label>

            <input
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
              max={
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600"
            />
          </div>

          <div></div>

          <div className="col-span-2 mt-4 flex justify-end gap-4 border-t pt-6">

            <button
              type="button"
              onClick={closeModal}
              disabled={isSubmitting}
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-[#7C3AED] px-8 py-3 font-medium text-white transition hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting
                ? isEdit
                  ? "Updating..."
                  : "Creating..."
                : isEdit
                ? "Update Employee"
                : "Create Employee"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );

}


export default CreateEmployeeForm;
 