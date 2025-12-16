import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice'
import toast from 'react-hot-toast'

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes)

  const [searchTerm, setSearchTerm] = useState("")

  console.log(pastes)

  const dispatch = useDispatch()

  const filterdData = pastes.filter(
    (paste) => paste.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId))
  }

  return (
    <div className="flex flex-col items-center min-h-[60vh] bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl shadow-lg p-8">
      <input
        className='p-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-lg transition-all bg-blue-50 placeholder:text-blue-400 min-w-[350px] max-w-xl w-full mb-8 shadow'
        type='search'
        placeholder='Search Pastes by Title'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className='flex flex-col gap-6 w-full max-w-2xl'>
        {
          filterdData.length > 0 ?
          filterdData.map((paste) => (
            <div className='bg-white/90 border border-blue-100 rounded-2xl shadow-md p-6 flex flex-col gap-2' key={paste._id}>
              <div className='text-xl font-bold text-blue-700 mb-1'>{paste.title}</div>
              <div className='text-base text-gray-700 whitespace-pre-line mb-2'>{paste.content}</div>
              <div className='flex flex-row flex-wrap gap-3 justify-end mt-2'>
                <a href={`/?pastesId=${paste?._id}`}
                  className='px-4 py-2 rounded-lg bg-yellow-400 text-white font-semibold hover:bg-yellow-500 transition-colors duration-200 shadow'>Edit</a>
                <a href={`/pastes/${paste?._id}`}
                  className='px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors duration-200 shadow'>View</a>
                <button onClick={() => handleDelete(paste._id)}
                  className='px-4 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors duration-200 shadow'>Delete</button>
                <button onClick={() => {
                  navigator.clipboard.writeText(paste?.content);
                  toast.success("Copied to Clipboard");
                }}
                  className='px-4 py-2 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors duration-200 shadow'>Copy</button>
                <button
                  className='px-4 py-2 rounded-lg bg-purple-500 text-white font-semibold hover:bg-purple-600 transition-colors duration-200 shadow'>Share</button>
              </div>
              <div className='text-xs text-gray-400 mt-2'>Created: {paste.createdAt}</div>
            </div>
          ))
          : <div className='text-gray-400 text-center mt-8'>No pastes found.</div>
        }
      </div>
    </div>
  )
}

export default Paste
