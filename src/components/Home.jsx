import React, { use, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';



const Home = () => {

  const[title,setTitle]=useState("");
  const[value,setValue]=useState("");
  const[searchParams,setSearchParams]=useSearchParams();
  const pasteId=searchParams.get("pasteId")
  const dispatch=useDispatch();
  const allPastes=useSelector((state)=>state.paste.pastes)


  useEffect(() => {
      console.log("inside useefect")
     if(pasteId){
      const paste=allPastes.find((p)=>p._id===pasteId)
      console.log("page found")
        setTitle(paste.title)
        setValue(paste.content)
     }
   
    }, [pasteId])

  function createPaste(){
    const paste={
      title:title,
      content:value,
      _id:pasteId || 
      Date.now().toString(36),                       
      createdAt:new Date().toISOString(),                          /*So in simple terms:
                                                                     
                                                                       _id: "m9x0z4",
                                                                     createdAt: "2025-10-25T14:30:10.123Z"

                                                                    _id = a unique ID for your paste or note.
                                                                    createdAt = the date and time when it was created.
                                                                    
                                                                   */


    }

    
    

    if(pasteId){
    //update
    dispatch(updateToPastes(paste));
    }
    else{
    // create
    dispatch(addToPastes(paste))  /*here paste is payload*/
    }

    // after creation or updation 
    setTitle("");
    setValue("");
    setSearchParams("");
  }

  return (
    <div className="flex justify-center items-center min-h-[60vh] bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl shadow-lg p-8">
      <div className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-md p-8">
        <div className='flex flex-row gap-4 mb-6'>
          <input
            className='flex-1 p-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-lg transition-all bg-blue-50 text-black placeholder:text-blue-400'
            type='text'
            placeholder='Enter title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={createPaste}
            className='px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-colors duration-200 mt-0.5'
          >
            {pasteId ? "Update My Paste" : "Create My Paste"}
          </button>
        </div>
        <div>
          <textarea
            className='w-full rounded-xl min-h-[200px] p-4 border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-base transition-all bg-white text-black placeholder:text-blue-400 resize-none'
            value={value}
            placeholder='Enter Content Here'
            onChange={(e) => setValue(e.target.value)}
            rows={12}
          />
        </div>
      </div>
    </div>
  )
}

export default Home
