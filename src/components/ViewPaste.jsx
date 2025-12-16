import React from 'react'
import  { use, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const ViewPaste = () => {
   const { id } = useParams();
   
  const pastes = useSelector((state) => state.paste.pastes);

  // Filter pastes based on search term (by title or content)
  const paste = pastes.filter((paste) => paste._id === id)[0];

  return (
    <div className="flex justify-center items-center min-h-[60vh] bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl shadow-lg p-8">
      <div className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-md p-8">
        <div className='mb-6'>
          <input
            className='w-full p-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-lg transition-all bg-blue-50 placeholder:text-blue-400 mb-2'
            type='text'
            placeholder='Paste Title'
            value={paste.title}
            disabled
            readOnly
          />
        </div>
        <div>
          <textarea
            className='w-full rounded-xl min-h-[200px] p-4 border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-base transition-all bg-blue-50 placeholder:text-blue-400 resize-none'
            value={paste.content}
            placeholder='Paste Content'
            disabled
            readOnly
            rows={12}
          />
        </div>
        <div className='text-xs text-gray-400 mt-4 text-right'>Created: {paste.createdAt}</div>
      </div>
    </div>
  )
}

export default ViewPaste
