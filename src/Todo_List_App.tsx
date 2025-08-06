
import React, { useState, useEffect } from 'react';

interface Task {
  id: number;
  completed: boolean;
  Name: string;
  Fathername: string;
  Age: number;
  Date_of_Birth: string;
  Mobile_No : number;
}

function Todo_List_App() {
  const data = JSON.parse(localStorage.getItem("tasks") || "[]");
  const [tasks, setTasks] = useState<Task[]>(data);
  const [popup, setPopup] = useState<boolean>(false);

  const [form , setForm] = useState({
    name: '',
    fathername: '',
    age: '',
    dob: '',
    mobileNo: ''
  })

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null); 

  useEffect(() => { 
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleEdit = (task: Task) => {
    setEditingTaskId(task.id); 
    setForm({
      ...form,
      name: task.Name,
      fathername: task.Fathername,
      age: task.Age.toString(),
      dob: task.Date_of_Birth,
      mobileNo: task.Mobile_No?.toString() || ''
    })
    setPopup(true);
  };

  const handleSave = () => {
    if (!form.name || !form.fathername || !form.age || !form.dob) {
      alert("Please fill all fields");
      return;
    }
      if(form.name.length < 4) {
    alert("Name must be at least 4 characters long");
    return;
    }
    if(form.fathername.length < 4) {
    alert("Father Name must be at least 4 characters long");
    return;
    }
    if (parseInt(form.age) < 18) {
  alert("Age must be greater than or equal to 18");
  return;
   }

    if (editingTaskId !== null) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingTaskId
          ? {
              ...task,
              Name: form.name,
              Fathername: form.fathername,
              Age: parseInt(form.age),
              Date_of_Birth: form.dob,
              Mobile_No: parseInt(form.mobileNo),
            }
          : task
      );
      setTasks(updatedTasks);
    } else {
      const newTask: Task = {
        id: Date.now(),
        completed: false,
        Name: form.name,
        Fathername: form.fathername,
        Age: parseInt(form.age),
        Date_of_Birth: form.dob,
        Mobile_No: parseInt(form.mobileNo),
      };
      setTasks([...tasks, newTask]);
    }

    setForm({
      name: '',
      fathername: '',
      age: '',
      dob: '',
      mobileNo: ''
    });
    setEditingTaskId(null);
    setPopup(false);
  };

  return (
    <div className="mt-10 px-4">
      <div className="flex justify-between items-center mb-4 px-4 py-2">
        <h4 className="text-xl font-semibold">Task Table</h4>
        <button
          onClick={() => {
            setEditingTaskId(null);
            setPopup(true);
          }}
          className="rounded-xl border border-black text-white px-4 py-1 bg-gray-500 hover:bg-black"
        >
          Create
        </button>
      </div>

      {popup && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50 z-50">
          <div className="bg-white p-5 rounded shadow-lg w-80">
           <label className="text-md font-semibold float-start  after:ml-0.5 after:text-red-500 after:content-['*']">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value })}
              placeholder="Enter Name"
              minLength={4}
              className="text-sm border-2 rounded-md border-gray-400 w-full mb-1 p-1"
               required
              />

           <label className="text-md font-semibold float-start  after:ml-0.5 after:text-red-500 after:content-['*']">Father Name</label>
            <input
              type="text"
              value={form.fathername}
              onChange={(e) => setForm({...form, fathername: e.target.value })}
              placeholder="Enter Father Name"
              minLength={4}
              className="text-sm border-2 rounded-md border-gray-400 w-full mb-1 p-1"
               required
               />

            <label className="text-md font-semibold float-start  after:ml-0.5 after:text-red-500 after:content-['*']">Age</label>
            <input
              type="number"
              min="18"
              value={form.age}
              onChange={(e) => setForm({...form, age: e.target.value })}
              placeholder="Enter Age"
              className="text-sm border-2 rounded-md border-gray-400 w-full mb-1 p-1"
               required
               />

            <label className="text-md font-semibold float-start  after:ml-0.5 after:text-red-500 after:content-['*']">Date of Birth</label>  
            <input
              type="date"
              value={form.dob}
              onChange={(e) => setForm({...form, dob: e.target.value })}
              className="text-sm border-2 rounded-md border-gray-400 w-full mb-1 p-1"
               required
               />

            <label className="text-md font-semibold float-start">Mobile No</label>
            <input
              type="tel"
              value={form.mobileNo}
              onChange={(e) => setForm({...form, mobileNo: e.target.value })}
              placeholder="Enter Mobile No"
              className="text-sm border-2 rounded-md border-gray-400 w-full mb-1 p-1"
               required
               />

              <br/><br/>

            <div className="flex justify-between">
              <button
                onClick={handleSave}
                className="rounded-xl px-4 py-1 text-white bg-green-500 hover:bg-green-600"
              >
                {editingTaskId !== null ? 'Update' : 'Add '}
              </button>
              <button
                onClick={() => {
                  setPopup(false);
                  setEditingTaskId(null);
                  setForm({
                    name: '',
                    fathername: '',
                    age: '',
                    dob: '',
                    mobileNo: ''
                  });
                }}
                className="rounded-xl px-3 py-1 ml-2 text-white bg-red-500 hover:bg-red-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="bg-black w-full text-white border border-gray-400">
          <thead>
            <tr>
              <th className="border px-3 py-1">Name</th>
              <th className="border px-3 py-1">Fathername</th>
              <th className="border px-3 py-1">Age</th>
              <th className="border px-3 py-1">Date-of-Birth</th>
              <th className="border px-3 py-1">Mobile No</th>
              <th className="border px-3 py-1">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="border px-3 py-1">{task.Name}</td>
                <td className="border px-3 py-1">{task.Fathername}</td>
                <td className="border px-3 py-1">{task.Age}</td>
                <td className="border px-3 py-1">{task.Date_of_Birth}</td>
                <td className="border px-3 py-1">{task.Mobile_No}</td>
                <td className="border px-3 py-1 space-x-2">
                  <button
                    onClick={() => handleEdit(task)}
                    className="text-sm rounded-sm px-1 text-white bg-blue-500 hover:bg-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-sm rounded-sm px-1 text-white bg-red-500 hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Todo_List_App;
