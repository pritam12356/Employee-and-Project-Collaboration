import { FiChevronDown } from "react-icons/fi";

const industries = [
  "Design",
  "Technology",
  "Healthcare",
  "Finance",
];

const services = [
  "Product Design",
  "Development",
  "Consulting",
  "Marketing",
];

function BasicDetails({ formData, handleChange }) {
  const inputClass =
    "w-full h-11 sm:h-12 rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] text-[#374151] placeholder:text-[#9CA3AF] outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10";

  const selectClass = `${inputClass} appearance-none cursor-pointer pr-10`;

  const labelClass =
    "mb-2 block text-[13px] font-medium text-[#374151]";

  return (
    <div className="space-y-5">
      {/* Project Name */}
      <div>
        <label htmlFor="projectName" className={labelClass}>
          Project Name
        </label>

        <input
          id="projectName"
          type="text"
          name="projectName"
          value={formData.projectName}
          onChange={handleChange}
          placeholder="Enter project name"
          className={inputClass}
          autoComplete="off"
        />
      </div>

      {/* Client Name (Optional - Stage 1 Requirement) */}
      <div>
        <label htmlFor="clientName" className={labelClass}>
          Client Name / Organization <span className="text-xs font-normal text-gray-400">(Optional)</span>
        </label>

        <input
          id="clientName"
          type="text"
          name="clientName"
          value={formData.clientName || ""}
          onChange={handleChange}
          placeholder="Enter client or company name (can be left blank)"
          className={inputClass}
          autoComplete="off"
        />
      </div>

      {/* Industry */}
      <div>
        <label htmlFor="industry" className={labelClass}>
          Industry
        </label>

        <div className="relative">
          <select
            id="industry"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            className={selectClass}
          >
            <option value="">Select Industry</option>

            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>

          <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className={labelClass}>
          Service
        </label>

        <div className="relative">
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className={selectClass}
          >
            <option value="">Select Service</option>

            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>

          <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Project Type */}
      <div>
        <label htmlFor="projectType" className={labelClass}>
          Project Type
        </label>

        <input
          id="projectType"
          type="text"
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          placeholder="AI Enterprise Product"
          className={inputClass}
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className={labelClass}>
          Project Description
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Type more about this project"
          className="
            w-full
            h-24
            sm:h-28
            resize-none
            rounded-xl
            border
            border-[#E5E7EB]
            bg-white
            px-4
            py-3
            text-[13px]
            text-[#374151]
            placeholder:text-[#9CA3AF]
            outline-none
            transition-all
            duration-200
            focus:border-[#7C3AED]
            focus:ring-2
            focus:ring-[#7C3AED]/10
          "
        />
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="startDate" className={labelClass}>
            Start Date
          </label>

          <input
            id="startDate"
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="targetDate" className={labelClass}>
            Target Delivery Date
          </label>

          <input
            id="targetDate"
            type="date"
            name="targetDate"
            value={formData.targetDate}
            onChange={handleChange}
            min={formData.startDate || undefined}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}

export default BasicDetails;