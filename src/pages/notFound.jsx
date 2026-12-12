import { Link } from "react-router-dom";
import { FiArrowLeft, FiHome } from "react-icons/fi";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sky-50 dark:bg-slate-950 px-5 py-10">
      <div className="w-full max-w-lg text-center">
        <div className="relative mb-6">
          <h1 className="text-[130px] sm:text-[170px] font-extrabold leading-none tracking-tight text-cyan-200 dark:text-cyan-900">
            404
          </h1>
        </div>

        <h2 className="mb-3 font-syne text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
          Oops! Page Not Found
        </h2>
        <p className="mx-auto mb-8 max-w-sm font-roboto text-sm sm:text-base leading-relaxed text-slate-500 dark:text-slate-400">
          Looks like this page has gone missing. The link might be broken or the
          page may have been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 font-roboto text-sm font-semibold text-white shadow-md shadow-cyan-100 dark:shadow-none transition hover:bg-cyan-700"
        >
          <FiHome size={17} />
          Back to Home
        </Link>
        <div className="mt-5">
          <button
            onClick={() => window.history.back()}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 transition hover:text-cyan-700 dark:hover:text-cyan-400"
          >
            <FiArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
