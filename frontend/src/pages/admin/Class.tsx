import { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../../conf/backendUrl";
import { toast } from "react-toastify";
import { FaPlus, FaTrash, FaEdit, FaSearch, FaSchool } from "react-icons/fa";

type ClassType = {
  id: string;

  name: string;

  group: string;
};

export default function Class() {
  const [classes, setClasses] = useState<ClassType[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const [editOpen, setEditOpen] = useState(false);

  const [selectedId, setSelectedId] = useState("");

  const [form, setForm] = useState({
    name: "",
    group: "",
  });

  axios.defaults.withCredentials = true;

  const fetchClasses = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/admin/class/list`);

      setClasses(res.data.classes);
    } catch {
      toast.error("Failed loading");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleAdd = async () => {
    try {
      await axios.post(
        `${backendUrl}/api/admin/class/add`,

        form,
      );

      toast.success("Class added");

      setOpen(false);

      fetchClasses();
    } catch (error: any) {
      toast.error(error.response?.data?.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete class?")) return;

    try {
      await axios.delete(`${backendUrl}/api/admin/class/delete/${id}`);

      toast.success("Deleted");

      fetchClasses();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `${backendUrl}/api/admin/class/update/${selectedId}`,

        form,
      );

      toast.success("Updated");

      setEditOpen(false);

      fetchClasses();
    } catch (error: any) {
      toast.error(error.response?.data?.message);
    }
  };

  const filtered = classes.filter((c) =>
    c.name
      .toLowerCase()

      .includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="animate-pulse p-8">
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
          Manage Classes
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
          Add Class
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
          <FaSchool
            className="
text-3xl
text-green-600
"
          />

          <p>Total Classes</p>

          <h2
            className="
text-3xl
font-bold
"
          >
            {classes.length}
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
gap-3
items-center
"
      >
        <FaSearch />

        <input
          placeholder="Search class"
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
              <th>Id</th>
              <th>Name</th>

              <th>Group</th>

              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id}
                className="
border-t
text-center
"
              >
                <td>{item.id}</td>
                <td>{item.name}</td>

                <td>{item.group}</td>

                <td
                  className="
py-4
space-x-2
"
                >
                  <button
                    onClick={() => {
                      setSelectedId(item.id);

                      setForm({
                        name: item.name,

                        group: item.group,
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
                    onClick={() => handleDelete(item.id)}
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

      {/* ADD */}

      {open && (
        <div
          className="
fixed inset-0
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
            <h2>Add Class</h2>

            <input
              placeholder="Class name"
              className="
border
p-2
w-full
"
              onChange={(e) =>
                setForm({
                  ...form,

                  name: e.target.value,
                })
              }
            />

            <input
              placeholder="Group"
              className="
border
p-2
w-full
"
              onChange={(e) =>
                setForm({
                  ...form,

                  group: e.target.value,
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

      {/* EDIT */}

      {editOpen && (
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
            <h2>Edit Class</h2>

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
p-2
w-full
"
            />

            <input
              value={form.group}
              onChange={(e) =>
                setForm({
                  ...form,

                  group: e.target.value,
                })
              }
              className="
border
p-2
w-full
"
            />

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

            <button
              onClick={() => setEditOpen(false)}
              className="
w-full
"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
