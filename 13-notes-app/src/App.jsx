
import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  // Edit Index
  const [editIndex, setEditIndex] = useState(null)

  // Submit Handler
  const submitHandler = (e) => {
    e.preventDefault();

    // Empty Validation
    if (title.trim() === '' || details.trim() === '') {
      alert('Please Enter Title and Details')
      return;
    }

    const copyTask = [...task];

    // Update Note
    if (editIndex !== null) {
      copyTask[editIndex] = { title, details }
      setEditIndex(null)
    }
    // Add New Note
    else {
      copyTask.push({ title, details })
    }

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  // Delete Note
  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1);
    setTask(copyTask)

    // Cancel editing if deleted note is being edited
    if (editIndex === idx) {
      setEditIndex(null)
      setTitle('')
      setDetails('')
    }
    else if (editIndex !== null && idx < editIndex) {
      setEditIndex(editIndex - 1)
    }
  }

  // Edit Note
  const editNote = (idx) => {
    setTitle(task[idx].title)
    setDetails(task[idx].details)
    setEditIndex(idx)
  }

  // Cancel Edit
  const cancelEdit = () => {
    setTitle('')
    setDetails('')
    setEditIndex(null)
  }

  return (
    <div className='min-h-screen lg:flex bg-black text-white'>

      <form onSubmit={submitHandler}
        className='flex gap-4 lg:w-1/2 p-10 flex-col items-start'>

        <h1 className='text-3xl font-bold'>Add Notes</h1>

        {/* First Input For Heading */}
        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/* Details Input */}
        <textarea
          className='px-5 w-full font-medium h-32 py-2 border-2 outline-none rounded'
          placeholder='Writing Details Here'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        {/* Add / Update Button */}
        <button
          className='bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded'>

          {editIndex !== null ? 'Update Note' : 'Add Note'}

        </button>

        {/* Cancel Edit Button */}
        {editIndex !== null && (
          <button
            type="button"
            onClick={cancelEdit}
            className='bg-gray-500 active:scale-95 font-medium w-full text-white px-5 py-2 rounded'>
            Cancel Edit
          </button>
        )}

      </form>

      {/* Recent Notes Section */}
      <div className='lg:w-1/2 lg:border-l-2 p-10'>

        <h1 className='text-4xl font-bold'>Recent Notes</h1>

        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>

          {/* Empty Notes Message */}
          {task.length === 0 ? (

            <div className='w-full text-center mt-20'>
              <h2 className='text-2xl font-bold text-gray-400'>
                No Notes Available!
              </h2>

              <p className='mt-2 text-gray-500'>
                Add your first note.
              </p>
            </div>

          ) : (

            // Display Notes
            task.map(function (elem, idx) {

              return (
                <div
                  key={idx}
                  className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">

                  <div>
                    <h3 className='leading-tight text-lg font-bold'>
                      {elem.title}
                    </h3>

                    <p className='mt-4 leading-tight text-sm font-medium text-gray-500'>
                      {elem.details}
                    </p>
                  </div>

                  {/* Edit and Delete Buttons */}
                  <div className='flex gap-2 w-full'>

                    <button
                      type="button"
                      onClick={() => editNote(idx)}
                      className='w-1/2 cursor-pointer active:scale-95 bg-blue-500 py-1 text-xs rounded font-bold text-white'>
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteNote(idx)}
                      className='w-1/2 cursor-pointer active:scale-95 bg-red-400 py-1 text-xs rounded font-bold text-white'>
                      Delete
                    </button>

                  </div>

                </div>
              )
            })

          )}

        </div>
      </div>
    </div>
  )
}

export default App
