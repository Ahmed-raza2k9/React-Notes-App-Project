import { useState } from "react"

function App() {

  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');

  const [task, setTask] = useState([]);

  function submitHandler(e) {
    e.preventDefault();

    const newCopy = [...task];
    newCopy.push({ title, notes });

    setTask(newCopy);
    console.log(task);

    setTitle('');
    setNotes('');

  }
  const deleteNote = (id) => {
    const newCopy = [...task];
    newCopy.splice(id, 1);
    setTask(newCopy);
  }

  return (
    <>
      <div className=" main flex text-white min-h-[100vh]  bg-black w-full">

        <div className="main-left w-1/2 h-full p-20">
          <form onSubmit={(e) => {
            submitHandler(e);
          }} className="flex flex-col gap-10">
            <input onChange={(e) => {
              setTitle(e.target.value)
            }} value={title} className="border-2 py-2 px-4 rounded" type="text" placeholder="Enter Notes Title" />
            <textarea onChange={(e) => {
              setNotes(e.target.value)
            }} value={notes} className="border-2 py-2 px-4 rounded" type="text" placeholder="Write Notes" />
            <button type="submit" className="bg-white text-black p-2 active:bg-gray-700 rounded">Add</button>
          </form>
        </div>
        <div className=" main-right w-1/2  h-full bg-amber-50 p-10 min-h-[100vh] flex flex-col gap-10">
          <h1 className="text-2xl font-bold  text-black text-center">Recent Notes</h1>
          <div className=" cards w-full flex flex-wrap gap-5">
            {task.map((e, idx) => (
              <div key={idx} className="p-4 w-[200px] h-[300px] flex justify-between flex-col bg-black text-white rounded-2xl">
                <div>
                  <h2 className="text-center font-bold border-b-2">{e.title}</h2>
                  <p className="mt-1 leading-5">{e.notes}</p>
                </div>
                <div className="w-full flex justify-center">
                  <button onClick={(idx) => {
                    deleteNote(idx);
                  }} className="px-2 py-1 rounded bg-red-600">Delete</button>

                </div>
              </div>
            ))}
          </div>

        </div>


      </div>
    </>
  )
}

export default App
