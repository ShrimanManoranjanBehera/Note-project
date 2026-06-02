import { useEffect, useState } from "react"

const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [search, setSearch] = useState('')
  const [task, setTask] = useState(() => {

    const savedNotes = localStorage.getItem('notes')

    if(savedNotes){
      return JSON.parse(savedNotes)
    }
    else{
      return []
    }

  })

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(task))
  }, [task])

  const formHandler = (e) => {
    e.preventDefault()

    if(title === '' || detail === ''){
      alert("Please fill all fields")
      return
    }

    const newTask = {
      title: title,
      detail: detail,
      date: new Date().toLocaleDateString()
    }

    setTask([...task, newTask])

    setTitle('')
    setDetail('')
  }

  const deleteHandler = (idx) => {

    const filteredTask = task.filter((elem, id) => {
      return id != idx
    })

    setTask(filteredTask)
  }

  const filteredNotes = task.filter((elem) => {
    return elem.title
      .toLowerCase()
      .includes(search.toLowerCase())
  })

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        My Notes App ✍️
      </h1>

      {/* Form */}
      <form
      onSubmit={formHandler}
      className="flex justify-between gap-10">

        <div className="w-1/2 flex flex-col gap-5">

          <input
            type="text"
            placeholder="Enter the Heading of your note."
            value={title}
            onChange={(e)=>{
              setTitle(e.target.value)
            }}
            className="border-2 px-5 py-3 rounded w-full bg-black"
          />

          <textarea
            placeholder="Add the details."
            value={detail}
            onChange={(e)=>{
              setDetail(e.target.value)
            }}
            className="border-2 px-5 py-3 rounded w-full h-35 bg-black"
          ></textarea>

          <p className="text-zinc-400">
            {detail.length} Characters
          </p>

          <button
          className="bg-amber-700 px-5 py-3 rounded-2xl
          hover:bg-amber-600 transition-all active:scale-95">
            Add Note
          </button>

        </div>

        <img
        className="h-65 rounded-3xl hover:scale-105 transition-all duration-300"
        src="https://images.unsplash.com/photo-1710965162837-88f44879339c?w=600&auto=format&fit=crop&q=60"
        alt=""
        />

      </form>

      {/* Search */}
      <input
      type="text"
      placeholder="Search notes..."
      value={search}
      onChange={(e)=>{
        setSearch(e.target.value)
      }}
      className="border-2 px-5 py-3 rounded w-full mt-10 bg-black"
      />

      {/* Notes */}
      <div className="mt-10">

        <h2 className="text-3xl font-bold mb-6">
          Here are your notes
        </h2>

        {
          filteredNotes.length === 0 ?

          <h3 className="text-zinc-500">
            No Notes Yet...  </h3>

 :

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            {
   filteredNotes.map((elem, idx) => {
 return (
<div  key={idx}
  className="bg-amber-50 text-black rounded p-4
  hover:-translate-y-2 transition-all shadow-xl">

 <h2 className="text-2xl font-bold">
   {elem.title}
  </h2>

 <p className="mt-2">
 {elem.detail}
  </p>

 <p className="text-sm text-gray-500 mt-3">
     {elem.date}
   </p>

    <button
     onClick={()=>{
         deleteHandler(idx)
        }}
    className="bg-red-500 text-white px-4 py-2 rounded mt-4">
      Delete
     </button>
      </div>
      )
  })
 }

   </div>
}
      </div>

    </div>
  )
}

export default App