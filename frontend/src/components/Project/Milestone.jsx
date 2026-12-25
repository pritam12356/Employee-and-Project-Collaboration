import { FiPlus, FiTrash2 } from "react-icons/fi";

const createMilestoneId = () =>
  crypto.randomUUID?.() || `milestone-${Date.now()}-${Math.random()}`;

function Milestone({ formData, setFormData }) {
  const milestones = formData.milestones || [];

  const inputClass =
    "w-full h-11 sm:h-12 rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] text-[#374151] placeholder:text-[#9CA3AF] outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10";

  const textareaClass =
    "w-full h-24 sm:h-28 resize-none rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-[13px] text-[#374151] placeholder:text-[#9CA3AF] outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10";

  const labelClass =
    "mb-2 block text-[13px] font-medium text-[#374151]";

  const sync = (updated) => {
    setFormData((prev) => ({
      ...prev,
      milestones: updated,
    }));
  };

  const addMilestone = () => {
    sync([
      ...milestones,
      {
        id: createMilestoneId(),
        name: "",
        description: "",
      },
    ]);
  };

  const removeMilestone = (id) => {
    sync(
      milestones.filter((milestone) => milestone.id !== id)
    );
  };

  const updateMilestone = (id, field, value) => {
    sync(
      milestones.map((milestone) =>
        milestone.id === id
          ? {
              ...milestone,
              [field]: value,
            }
          : milestone
      )
    );
  };

  return (
    <div className="space-y-5">

      {/* Add Button */}

      <button
        type="button"
        onClick={addMilestone}
        className="
          flex
          h-11
          sm:h-12
          w-full
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-dashed
          border-[#D1D5DB]
          bg-white
          text-[13px]
          font-medium
          text-[#374151]
          transition-all
          hover:border-[#7C3AED]
          hover:bg-[#F8F5FF]
          hover:text-[#7C3AED]
          focus:outline-none
          focus:ring-2
          focus:ring-[#7C3AED]/20
        "
      >
        <FiPlus className="h-4 w-4" />
        Add Milestone
      </button>

      {/* Empty State */}

      {milestones.length === 0 && (
        <div className="rounded-xl border border-dashed border-[#E5E7EB] py-10 text-center text-sm text-[#9CA3AF]">
          No milestones added yet.
        </div>
      )}

      {/* Milestone Cards */}

      <div className="space-y-5">

        {milestones.map((milestone, index) => (

          <div
            key={milestone.id}
            className="
              relative
              rounded-2xl
              border
              border-[#E5E7EB]
              bg-[#FCFCFD]
              p-4
              sm:p-5
            "
          >

            {/* Delete */}

            <button
              type="button"
              onClick={() => removeMilestone(milestone.id)}
              className="
                absolute
                right-4
                top-4
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                text-gray-400
                transition
                hover:bg-red-50
                hover:text-red-500
              "
            >
              <FiTrash2 className="h-4 w-4" />
            </button>

            {/* Heading */}

            <div className="mb-5">
              <h3 className="text-sm font-semibold text-[#1F2937]">
                Milestone {index + 1}
              </h3>
            </div>

            {/* Name */}

            <div className="mb-4">
              <label
                htmlFor={`milestone-name-${milestone.id}`}
                className={labelClass}
              >
                Milestone Name
              </label>

              <input
                id={`milestone-name-${milestone.id}`}
                type="text"
                placeholder="Discovery & Research"
                value={milestone.name}
                onChange={(e) =>
                  updateMilestone(
                    milestone.id,
                    "name",
                    e.target.value
                  )
                }
                className={inputClass}
              />
            </div>

            {/* Description */}

            <div>
              <label
                htmlFor={`milestone-description-${milestone.id}`}
                className={labelClass}
              >
                Description
              </label>

              <textarea
                id={`milestone-description-${milestone.id}`}
                placeholder="Type milestone description..."
                value={milestone.description}
                onChange={(e) =>
                  updateMilestone(
                    milestone.id,
                    "description",
                    e.target.value
                  )
                }
                className={textareaClass}
              />
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Milestone;