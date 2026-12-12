import { LuX } from "react-icons/lu";

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = "max-w-md",
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-99 flex items-center justify-center bg-slate-900/50 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[95vh] w-full ${maxWidth} px-2 py-2 flex-col overflow-hidden rounded-3xl bg-sky-50 dark:bg-slate-800 shadow-xl`}
      >
        <div className="sticky overflow-hidden flex shrink-0 items-center justify-between border-b w-full border-slate-100 dark:border-slate-700 px-3 py-4">
          <div>
            <h2
              id="modal-title"
              className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 font-syne"
            >
              {title}
            </h2>

            {description && (
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-syne">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl cursor-pointer text-slate-600 dark:text-slate-300 dark:hover:text-rose-500 transition hover:bg-slate-100 dark:hover:bg-slate-600 p-1"
          >
            <LuX size={21} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain scroll">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
