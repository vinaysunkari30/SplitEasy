const TextInput = ({
  label,
  name,
  type = "text",
  placeholder,
  register,
  rules = {},
  error,
  className = "",
  inputClass = "",
  icon: Icon,
}) => {
  return (
    <div className={`w-full ${className}`}>
      <label
        htmlFor={name}
        className="mb-0.5 block text-sm sm:text-base font-medium font-roboto text-slate-700 dark:text-slate-300"
      >
        {label}{" "}
        {label === "Category" && (
          <span className="text-xs sm:text-sm font-roboto">
            (Trip, Party, or Room Rent or other)
          </span>
        )}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            strokeWidth={1.4}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
          />
        )}

        <input
          id={name}
          type={type}
          placeholder={placeholder}
          {...register(name, rules)}
          className={`${inputClass} w-full rounded-lg font-roboto border px-3 py-2.5 ${
            Icon ? "pl-10" : ""
          } text-sm outline-none transition-colors
            ${
              error
                ? "border-rose-500 focus:ring-2 focus:ring-rose-100 dark:focus:ring-rose-950"
                : "border-slate-300 dark:border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-50 dark:focus:ring-cyan-950"
            } bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500`}
        />
      </div>

      {error && (
        <p className="mt-1 text-xs sm:text-sm text-rose-500 font-syne">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default TextInput;
