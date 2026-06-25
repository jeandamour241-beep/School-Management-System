import { AlertTriangle, Monitor } from "lucide-react";

export default function FullscreenViolation() {
  return (
    <div className="min-h-screen bg-red-600 flex items-center justify-center p-5">
      <div
        className="
        bg-white
        rounded-3xl
        shadow-2xl
        w-full
        max-w-md
        p-10
        text-center
      "
      >
        <div className="flex justify-center mb-6">
          <AlertTriangle size={70} className="text-amber-500" />
        </div>

        <h1
          className="
          text-3xl
          font-bold
          text-red-700
          mb-4
        "
        >
          FULLSCREEN VIOLATION
        </h1>

        <p className="text-gray-700 text-lg">
          You have exited fullscreen mode.
        </p>

        <p className="text-red-600 mt-3 font-semibold">
          Your exam has been submitted automatically.
        </p>

        <button
          disabled
          className="
          mt-8
          bg-blue-600
          text-white
          px-8
          py-4
          rounded-xl
          font-semibold
          w-full
          opacity-80
        "
        >
          <Monitor className="inline mr-2" />
          Auto Submitted
        </button>

        <p className="mt-6 text-sm text-gray-500">
          This incident has been recorded.
        </p>
      </div>
    </div>
  );
}