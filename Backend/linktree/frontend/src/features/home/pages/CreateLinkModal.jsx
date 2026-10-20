import { useForm } from "react-hook-form";

let CreateLinkModal = ({ onClose, onCreate }) => {
  let {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      title: "",
      url: "",
    },
  });

  let handleFormSubmit = async (data) => {
    try {
      await onCreate({
        title: data.title.trim(),
        url: data.url.trim(),
      });
      reset();
      onClose();
    } catch (error) {
      setError("root", {
        message:
          error.response?.data?.message ||
          error.message ||
          "Failed to create link",
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-[#1c1c1c] p-8">
        <h2 className="mb-1 text-2xl font-bold text-white">Create New Link</h2>

        <p className="mb-6 text-sm text-gray-500">
          Add a title and URL for your link.
        </p>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
          className="space-y-4"
        >
          {/* Title */}
          <div>
            <input
              type="text"
              placeholder="Link Title"
              {...register("title", {
                required: "Title is required",
                validate: (value) =>
                  value.trim().length > 0 || "Title cannot be empty",
                maxLength: {
                  value: 120,
                  message: "Maximum 120 characters",
                },
              })}
              className="w-full rounded-xl border border-gray-700 bg-[#252525] px-4 py-3.5 text-sm text-gray-300 outline-none transition-colors focus:border-indigo-500"
            />

            {errors.title && (
              <p className="mt-1 text-xs text-red-400">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* URL */}
          <div>
            <input
              type="url"
              placeholder="https://example.com"
              {...register("url", {
                required: "URL is required",
                validate: (value) => {
                  try {
                    let parsedUrl = new URL(value.trim());

                    return (
                      ["http:", "https:"].includes(parsedUrl.protocol) ||
                      "Enter a valid HTTP or HTTPS URL"
                    );
                  } catch {
                    return "Enter a valid URL, including https://";
                  }
                },
              })}
              className="w-full rounded-xl border border-gray-700 bg-[#252525] px-4 py-3.5 text-sm text-gray-300 outline-none transition-colors focus:border-indigo-500"
            />

            {errors.url && (
              <p className="mt-1 text-xs text-red-400">{errors.url.message}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 rounded-xl border border-gray-700 py-3 text-sm text-gray-300 hover:bg-gray-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className={`w-1/2 rounded-xl py-3 text-sm font-bold transition-colors ${
                isValid && !isSubmitting
                  ? "bg-indigo-500 text-white hover:bg-indigo-400"
                  : "cursor-not-allowed bg-gray-700 text-gray-400"
              }`}
            >
              {isSubmitting ? "Creating..." : "Create Link"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLinkModal;
