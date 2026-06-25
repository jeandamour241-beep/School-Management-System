export default function AutoSubmitting() {
  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gray-100
    "
    >
      <div
        className="
        bg-white
        p-10
        rounded-3xl
        shadow-xl
        text-center
      "
      >
        <div
          className="
          animate-spin
          h-16
          w-16
          border-4
          border-green-600
          border-t-transparent
          rounded-full
          mx-auto
          mb-6
        "
        />

        <h2 className="text-2xl font-bold">Submitting Exam...</h2>

        <p className="text-gray-600 mt-3">
          Please wait. Do not close this page.
        </p>
      </div>
    </div>
  );
}
