import { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../../conf/backendUrl";
import { toast } from "react-toastify";
import {
  FaPlus,
  FaTrash,
  FaEdit,
  FaSearch,
  FaChalkboardTeacher,
} from "react-icons/fa";

type Teacher = {
  id: string;
  name: string;
  age: number;
  sex: string;
  user: {
    reg_id: string;
  };
};

export default function Teacher() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const [editOpen, setEditOpen] = useState(false);

  const [selectedId, setSelectedId] = useState("");

  const [form, setForm] = useState({
    name: "",
    reg_id: "",
    age: "",
    sex: "",
    password: "",
  });

  axios.defaults.withCredentials = true;

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/admin/teacher/list`);

      setTeachers(res.data.teachers);
    } catch {
      toast.error("Failed loading teachers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleAdd = async () => {
    try {
      await axios.post(
        `${backendUrl}/api/admin/teacher/add`,

        form,
      );

      toast.success("Teacher added");

      setOpen(false);

      fetchTeachers();
    } catch (error: any) {
      toast.error(error.response?.data?.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete teacher?")) return;

    try {
      await axios.delete(`${backendUrl}/api/admin/teacher/delete/${id}`);

      toast.success("Deleted");

      fetchTeachers();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `${backendUrl}/api/admin/teacher/update/${selectedId}`,

        form,
      );

      toast.success("Updated");

      setEditOpen(false);

      fetchTeachers();
    } catch {
      toast.error("Update failed");
    }
  };

  const filtered = teachers.filter((t) =>
    t.name
      .toLowerCase()

      .includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <div
        className="
 animate-pulse
 p-8
 "
      >
        <div
          className="
 h-32
 bg-gray-300
 rounded
 "
        ></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* header */}

      <div
        className="
flex
justify-between
items-center
mb-8
flex-wrap
gap-4
"
      >
        <h1
          className="
text-4xl
font-bold
"
        >
          Manage Teachers
        </h1>

        <button
          onClick={() => setOpen(true)}
          className="
bg-green-600
text-white
px-5 py-3
rounded-xl
flex gap-2
items-center
"
        >
          <FaPlus />
          Add Teacher
        </button>
      </div>

      {/* stats */}

      <div
        className="
grid
md:grid-cols-3
gap-6
mb-8
"
      >
        <div
          className="
bg-white
shadow
p-6
rounded-2xl
"
        >
          <FaChalkboardTeacher
            className="
text-3xl
text-green-600
"
          />

          <p>Total Teachers</p>

          <h2
            className="
text-3xl
font-bold
"
          >
            {teachers.length}
          </h2>
        </div>
      </div>

      {/* search */}

      <div
        className="
bg-white
p-4
rounded-xl
shadow
mb-8
flex
items-center
gap-3
"
      >
        <FaSearch />

        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
outline-none
w-full
"
        />
      </div>

      {/* table */}

      <div
        className="
overflow-auto
bg-white
shadow
rounded-2xl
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
            {filtered.map((teacher) => (
              <tr
                key={teacher.id}
                className="
border-t
text-center
"
              >
                <td>{teacher.name}</td>

                <td>{teacher.user.reg_id}</td>

                <td>{teacher.age}</td>

                <td>{teacher.sex}</td>

                <td
                  className="
py-4
space-x-2
"
                >
                  <button
                    onClick={() => {
                      setSelectedId(teacher.id);

                      setForm({
                        name: teacher.name,

                        reg_id: teacher.user.reg_id,

                        age: String(teacher.age),

                        sex: teacher.sex,

                        password: "",
                      });

                      setEditOpen(true);
                    }}
                    className="
bg-blue-600
text-white
p-2
rounded
"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleDelete(teacher.id)}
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

      {/* add modal */}

      {open && (
        <div
          className="
fixed inset-0
bg-black/50
flex
justify-center
items-center
"
        >
          <div className="bg-white p-6 rounded-2xl w-100 space-y-4">
            <h2>Add Teacher</h2>

            <input
              placeholder="Name"
              className="border p-2 w-full"
              onChange={(e) =>
                setForm({
                  ...form,

                  name: e.target.value,
                })
              }
            />

            <input
              placeholder="Reg ID"
              className="border p-2 w-full"
              onChange={(e) =>
                setForm({
                  ...form,

                  reg_id: e.target.value,
                })
              }
            />

            <input
              placeholder="Age"
              className="border p-2 w-full"
              onChange={(e) =>
                setForm({
                  ...form,

                  age: e.target.value,
                })
              }
            />

            <select
              name="sex"
              id=""
              onChange={(e) =>
                setForm({
                  ...form,

                  sex: e.target.value,
                })
              }
              className="border p-2 w-full"
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>

            <input
              placeholder="Password"
              className="border p-2 w-full"
              onChange={(e) =>
                setForm({
                  ...form,

                  password: e.target.value,
                })
              }
            />

            <button
              onClick={handleAdd}
              className="
bg-green-600
text-white
w-full
py-3
rounded
"
            >
              Create
            </button>

            <button
              onClick={() => setOpen(false)}
              className="
w-full
"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* edit modal */}

      {editOpen && (
        <div
          className="
fixed
inset-0
bg-black/50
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
            <h2>Edit Teacher</h2>

            <input
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,

                  name: e.target.value,
                })
              }
              className="
border
w-full
p-2
"
            />

            <input
              value={form.reg_id}
              onChange={(e) =>
                setForm({
                  ...form,

                  reg_id: e.target.value,
                })
              }
              className="
border
w-full
p-2
"
            />
            <input
              value={form.age}
              onChange={(e) =>
                setForm({
                  ...form,

                  age: e.target.value,
                })
              }
              className="
border
w-full
p-2
"
            />

            <select
              value={form.sex}
              onChange={(e) =>
                setForm({
                  ...form,

                  sex: e.target.value,
                })
              }
              className="border p-2 w-full"
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>

            <button
              onClick={handleUpdate}
              className="
bg-blue-600
text-white
w-full
py-3
rounded
"
            >
              Update
            </button>

            <button onClick={() => setEditOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
