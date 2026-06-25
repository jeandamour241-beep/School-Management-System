import { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../../conf/backendUrl";
import { toast } from "react-toastify";
import {
  FaUserGraduate,
  FaTrash,
  FaSearch,
  FaArrowLeft,
  FaPlus,
} from "react-icons/fa";

type Student = {
  id: string;
  name: string;
  age: number;
  sex: string;

  user: {
    reg_id: string;
  };

  class: {
    name: string;
    group: string;
  };
};

type Class = {
  id: string;
  name: string;
  group: string;
};

export default function Student() {
  const [students, setStudents] = useState<Student[]>([]);

  const [classes, setClasses] = useState<Class[]>([]);

  const [loading, setLoading] = useState(true);

  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    reg_id: "",
    password: "",
    age: 0,
    sex: "MALE",
    classId: "",
  });

  axios.defaults.withCredentials = true;

  const fetchData = async () => {
    try {
      const studentRes = await axios.get(
        `${backendUrl}/api/admin/student/list`,
      );

      const classRes = await axios.get(`${backendUrl}/api/admin/class/list`);

      setStudents(studentRes.data.students);

      setClasses(classRes.data.classes);
    } catch {
      toast.error("Failed loading data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addStudent = async () => {
    try {
      await axios.post(`${backendUrl}/api/admin/student/add`, form);

      toast.success("Student added");

      setOpen(false);

      fetchData();

      setForm({
        name: "",
        reg_id: "",
        password: "",
        age: 0,
        sex: "MALE",
        classId: "",
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message);
    }
  };

  const deleteStudent = async (id: string) => {
    if (!confirm("Delete student?")) return;

    try {
      await axios.delete(`${backendUrl}/api/admin/student/delete/${id}`);

      toast.success("Deleted");

      fetchData();
    } catch {
      toast.error("Delete failed");
    }
  };

  if (loading) {
    return <div className="animate-pulse h-40 bg-gray-300 rounded-xl" />;
  }

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-8">Student Management</h1>

      {/* CLASS CARDS */}

      {!selectedClass && (
        <div
          className="
        grid
        md:grid-cols-3
        gap-6
        "
        >
          {classes.map((classe) => {
            const count = students.filter(
              (s) =>
                s.class.name === classe.name && s.class.group === classe.group,
            ).length;

            return (
              <div
                key={classe.id}
                onClick={() =>
                  setSelectedClass(`${classe.name}-${classe.group}`)
                }
                className="
                    bg-white
                    shadow-lg
                    rounded-2xl
                    p-6
                    cursor-pointer

                    hover:
                    scale-105

                    transition
                  "
              >
                <div
                  className="
                    flex
                    justify-between
                    "
                >
                  <FaUserGraduate
                    className="
                        text-4xl
                        text-green-600
                      "
                  />

                  <h2
                    className="
                      text-3xl
                      font-bold
                      "
                  >
                    {count}
                  </h2>
                </div>

                <h3
                  className="
                    text-2xl
                    font-bold
                    mt-4
                    "
                >
                  {classe.name}
                </h3>

                <p
                  className="
                    text-gray-500
                    "
                >
                  Group: {classe.group}
                </p>

                <p
                  className="
                    mt-4
                    text-sm
                    text-gray-600
                    "
                >
                  {count} Students
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* STUDENTS OF CLASS */}

      {selectedClass && (
        <>
          <button
            onClick={() => setSelectedClass(null)}
            className="
              flex
              gap-2
              items-center
              mb-6
              bg-gray-200
              px-4
              py-2
              rounded
            "
          >
            <FaArrowLeft />
            Back
          </button>

          <div
            className="
            flex
            justify-between
            items-center
            mb-6
            flex-wrap
            gap-4
            "
          >
            <h2
              className="
              text-3xl
              font-bold
              "
            >
              {selectedClass}
            </h2>

            <button
              onClick={() => {
                const currentClass = classes.find(
                  (c) => `${c.name}-${c.group}` === selectedClass,
                );

                if (!currentClass) return;

                setForm({
                  ...form,

                  classId: currentClass.id,
                });

                setOpen(true);
              }}
              className="
                bg-green-600
                text-white
                px-5
                py-3
                rounded-xl

                flex
                items-center
                gap-2
              "
            >
              <FaPlus />
              Add Student
            </button>
          </div>

          <div
            className="
            bg-white
            rounded-xl
            shadow
            p-4
            flex
            gap-2
            mb-6
            "
          >
            <FaSearch />

            <input
              placeholder="
                Search student
                "
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                outline-none
                w-full
              "
            />
          </div>

          <div
            className="
            bg-white
            shadow
            rounded-2xl
            overflow-auto
            "
          >
            <table
              className="
              w-full
              "
            >
              <thead>
                <tr
                  className="
                  bg-gray-100
                  "
                >
                  <th>Name</th>

                  <th>Reg ID</th>

                  <th>Age</th>

                  <th>Sex</th>

                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students

                  .filter(
                    (s) =>
                      `${s.class.name}-${s.class.group}` === selectedClass &&
                      s.name

                        .toLowerCase()

                        .includes(search.toLowerCase()),
                  )

                  .map((student) => (
                    <tr
                      key={student.id}
                      className="
                            border-t
                            text-center
                          "
                    >
                      <td>{student.name}</td>

                      <td>{student.user.reg_id}</td>

                      <td>{student.age}</td>

                      <td>{student.sex}</td>

                      <td>
                        <button
                          onClick={() => deleteStudent(student.id)}
                          className="
                                bg-red-600
                                text-white
                                p-2
                                rounded
                              "
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ADD MODAL */}

      {open && (
        <div
          className="
          fixed
          inset-0
          bg-black/40
          flex
          justify-center
          items-center
          "
        >
          <div
            className="
            bg-white
            p-6
            rounded-2xl
            w-100
            space-y-4
            "
          >
            <h2
              className="
              text-2xl
              font-bold
              "
            >
              Add Student
            </h2>

            <input
              placeholder="Name"
              className="border p-3 w-full"
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />

            <input
              placeholder="Reg ID"
              className="border p-3 w-full"
              onChange={(e) =>
                setForm({
                  ...form,
                  reg_id: e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Age"
              className="border p-3 w-full"
              onChange={(e) =>
                setForm({
                  ...form,
                  age: Number(e.target.value),
                })
              }
            />

            <input
              placeholder="Password"
              className="border p-3 w-full"
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />

            <select
              className="border p-3 w-full"
              onChange={(e) =>
                setForm({
                  ...form,
                  sex: e.target.value,
                })
              }
            >
              <option>MALE</option>

              <option>FEMALE</option>
            </select>

            <button
              onClick={addStudent}
              className="
                bg-green-600
                text-white
                py-3
                w-full
                rounded
              "
            >
              Create Student
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
