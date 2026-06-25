import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { backendUrl } from "../../../conf/backendUrl";

type ClassType = {
  id: string;
  name: string;
  group: string;
};

export default function CreateAnnouncement() {
  const [title, setTitle] = useState("");

  const [message, setMessage] = useState("");

  const [targetType, setTargetType] = useState("ALL_CLASSES");

  const [classId, setClassId] = useState("");

  const [classes, setClasses] = useState<ClassType[]>([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/admin/class/list`, {
        withCredentials: true,
      });

      setClasses(res.data.classes);
    } catch {
      toast.error("Failed to load classes");
    }
  };

  const submitAnnouncement = async () => {
    if (!title.trim()) {
      return toast.error("Title is required");
    }

    if (!message.trim()) {
      return toast.error("Message is required");
    }

    if (targetType === "CLASS" && !classId) {
      return toast.error("Please select class");
    }

    try {
      setLoading(true);

      await axios.post(
        `${backendUrl}/api/admin/announcement/create`,
        {
          title,
          message,
          targetType,

          classId: targetType === "CLASS" ? classId : null,
        },
        {
          withCredentials: true,
        },
      );

      toast.success("Announcement sent successfully");

      setTitle("");

      setMessage("");

      setClassId("");

      setTargetType("ALL_CLASSES");
    } catch {
      toast.error("Failed to send announcement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div
        className="
        max-w-4xl
        mx-auto
        bg-white
        rounded-2xl
        shadow-lg
        border
        "
      >
        {/* HEADER */}

        <div
          className="
          border-b
          px-8
          py-6
          "
        >
          <h1
            className="
            text-3xl
            font-bold
            text-green-700
            "
          >
            Create Announcement
          </h1>

          <p className="text-gray-500 mt-2">
            Send announcement to classes or teachers
          </p>
        </div>

        {/* BODY */}

        <div className="p-8 space-y-6">
          {/* TITLE */}

          <div>
            <label
              className="
              block
              mb-2
              font-medium
              "
            >
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Announcement title"
              className="
              w-full
              border
              rounded-lg
              p-3
              focus:outline-none
              focus:ring-2
              focus:ring-green-500
              "
            />
          </div>

          {/* MESSAGE */}

          <div>
            <label
              className="
              block
              mb-2
              font-medium
              "
            >
              Message
            </label>

            <textarea
              rows={8}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write announcement..."
              className="
              w-full
              border
              rounded-lg
              p-3
              focus:outline-none
              focus:ring-2
              focus:ring-green-500
              "
            />
          </div>

          {/* TARGET */}

          <div>
            <label
              className="
              block
              mb-2
              font-medium
              "
            >
              Send To
            </label>

            <select
              value={targetType}
              onChange={(e) => setTargetType(e.target.value)}
              className="
              w-full
              border
              rounded-lg
              p-3
              "
            >
              <option value="ALL_CLASSES">All Classes</option>

              <option value="TEACHERS">Teachers</option>

              <option value="CLASS">Specific Class</option>
            </select>
          </div>

          {/* CLASS SELECT */}

          {targetType === "CLASS" && (
            <div>
              <label
                className="
                block
                mb-2
                font-medium
                "
              >
                Select Class
              </label>

              <select
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="
                w-full
                border
                rounded-lg
                p-3
                "
              >
                <option value="">Choose Class</option>

                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name}
                    {" - "}
                    {cls.group}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* PREVIEW */}

          <div
            className="
            bg-green-50
            border
            border-green-200
            rounded-xl
            p-5
            "
          >
            <h3
              className="
              font-bold
              text-green-700
              mb-2
              "
            >
              Preview
            </h3>

            <h4 className="font-semibold">{title || "Announcement title"}</h4>

            <p className="text-gray-700 mt-2">
              {message || "Announcement message"}
            </p>
          </div>

          {/* BUTTON */}

          <button
            disabled={loading}
            onClick={submitAnnouncement}
            className="
            w-full
            bg-green-600
            hover:bg-green-700
            disabled:bg-gray-400
            text-white
            py-3
            rounded-lg
            font-semibold
            transition
            "
          >
            {loading ? "Sending..." : "Send Announcement"}
          </button>
        </div>
      </div>
    </div>
  );
}
