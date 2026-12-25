import { useEffect, useId } from "react";
import { FiPlus, FiX } from "react-icons/fi";

function Modal({
  title,
  children,
  closeModal,
  currentStep = 1,
  primaryButtonText,
  secondaryButtonText,
  onPrimaryClick,
  onSecondaryClick,
  primaryButtonDisabled = false,
  hideSteps = false,
  headerIcon,
}) {
  const steps = ["Basic Details", "Assign Team", "Milestone"];

  const titleId = useId();

  const activeStep = Math.min(
    Math.max(currentStep, 1),
    steps.length
  );

  const icon = headerIcon ? (
    headerIcon
  ) : (
    <FiPlus
      className="h-5 w-5 text-[#7C3AED]"
      aria-hidden="true"
    />
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () =>
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, [closeModal]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="
          w-full
          max-w-[95vw]
          sm:max-w-[520px]
          lg:max-w-[560px]
          max-h-[95vh]
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-[0_24px_64px_rgba(15,23,42,0.18)]
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4ECFF]">
            {icon}
          </div>

          <button
            type="button"
            onClick={closeModal}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30"
            aria-label="Close modal"
          >
            <FiX
              className="h-5 w-5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Title */}
        <h2
          id={titleId}
          className="mt-3 px-5 sm:px-6 text-lg font-semibold text-[#1F2937]"
        >
          {title}
        </h2>

        {/* Steps */}
        {!hideSteps && (
          <div className="px-5 sm:px-8 pt-5 pb-6">
            <ol
              className="flex items-start"
              aria-label="Project creation steps"
            >
              {steps.map((step, index) => (
                <li
                  key={step}
                  className="flex flex-1 items-start last:flex-none"
                  aria-current={
                    activeStep === index + 1
                      ? "step"
                      : undefined
                  }
                >
                  <div className="flex min-w-[72px] flex-col items-center">
                    <div
                      className={`h-[10px] w-[10px] rounded-full transition-all duration-300 ${
                        activeStep >= index + 1
                          ? "bg-[#7C3AED]"
                          : "bg-[#D1D5DB]"
                      }`}
                    />

                    <span
                      className={`mt-3 whitespace-nowrap text-[11px] ${
                        activeStep === index + 1
                          ? "font-medium text-[#374151]"
                          : "text-[#9CA3AF]"
                      }`}
                    >
                      {step}
                    </span>
                  </div>

                  {index !== steps.length - 1 && (
                    <div className="mx-3 mt-[3px] h-[2px] flex-1 rounded-full bg-[#E5E7EB]">
                      <div
                        className={`h-full rounded-full bg-[#7C3AED] transition-all duration-300 ${
                          activeStep > index + 1
                            ? "w-full"
                            : "w-0"
                        }`}
                      />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Body */}
        <div className="max-h-[55vh] sm:max-h-[60vh] overflow-y-auto px-5 sm:px-6">
          {children}
        </div>

        {/* Footer */}
        <div className="mt-4 flex flex-col-reverse sm:flex-row gap-3 border-t border-[#F3F4F6] px-5 sm:px-6 py-4">
          <button
            type="button"
            onClick={onSecondaryClick}
            className="h-11 w-full sm:flex-1 rounded-xl border border-[#D1D5DB] bg-white text-[13px] font-medium text-[#374151] transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30"
          >
            {secondaryButtonText}
          </button>

          <button
            type="button"
            onClick={onPrimaryClick}
            disabled={primaryButtonDisabled}
            className="h-11 w-full sm:flex-1 rounded-xl bg-[#7C3AED] text-[13px] font-medium text-white transition hover:bg-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 disabled:cursor-not-allowed disabled:bg-[#C4B5FD]"
          >
            {primaryButtonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;