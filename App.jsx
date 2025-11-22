import { X } from 'lucide-react';    
import React, { useState } from 'react'

const App = () => {
  
  const [text, setText] = useState('');
  const [notes, setNotes] = useState('');

  const [task, setTask] = useState([])

  const  submitHandler = (e) =>
  {
    e.preventDefault(); 

    const CopyTask = [...task];
    CopyTask.push({
      text,notes
    })
    setTask(CopyTask);
    // console.log(CopyTask)
    

    setText('')
    setNotes('')
  }

  const deleteNote = (e) =>
  {
    const CopyTask = [...task];
    CopyTask.splice(0,1);
    setTask(CopyTask);
  }

  return (

    <div className='h-screen lg:flex bg-black text-white'>

     <form onSubmit={(e) =>
      {
        submitHandler(e);
      }
     } className='flex items-start lg:w-1/2 gap-4 flex-col  p-10'>

      <h1 className='text-4xl font-bold'>Add Notes</h1> 

      <input type="text" placeholder='Enter Notes Heading' 
      className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
      value={text}
      onChange={(e) =>
      {
        setText(e.target.value)
      }
      }
      />

    <textarea type="text" className='px-5 w-full flex items-start flex-row outline-none h-32 font-medium py-2 border-2 rounded ' placeholder='Write Details'
    value={notes}
    onChange={(e) =>
    {
      setNotes(e.target.value)
    }
    }
    />

    <button className='bg-white w-full font-medium outline-none text-black px-5 py-2 rounded active:bg-gray-300'>Add Notes</button>
     </form>

     <div className=' p-10 lg:w-1/2 lg:border-l-2'>
     <h1 className='text-4xl font-bold'>Recent Notes</h1>

      <div className="flex flex-wrap items-start justify-start gap-5 h-[90%] mt-5 overflow-auto">
       {task.map(function(ele,idx) {
        return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 rounded-xl p-4 text-black bg-white bg-[url(https://static.vecteezy.com/system/resources/previews/022/354/042/non_2x/sticky-note-yellow-free-png.png)] bg-cover shadow-lg">
         
<div>
   <h3 className='leading-tight text-xl font-bold'>{ele.text}</h3>
          <p className='mt-4 leading-tight font-medium text-gray-500'>{ele.notes}</p>
</div>
         <button onClick={deleteNote} className='w-full bg-red-500 py-1 cursor-pointer active:scale-95 text-xs rounded font-bold text-white'>Delete</button>
        </div>
       })}
      </div>
     </div>
    </div>
  )
}

export default App














  //  <img className='h-52 ' src="https://static.vecteezy.com/system/resources/previews/022/354/042/non_2x/sticky-note-yellow-free-png.png" alt="" />