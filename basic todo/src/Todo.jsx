import React, { useEffect, useState } from 'react'

const Todo = () => {

            const[task,setTask]=useState('')
             
           const [tasks,setTasks]=useState(JSON.parse(localStorage.getItem('tasks'))||[])

           const [editIndex,setEditIndex]=useState("")
           const [editTask,setEditTask]=useState("")

           useEffect(()=>{
            localStorage.setItem('tasks',JSON.stringify(tasks))
           },[tasks])

           const addTask=()=>{
            setTasks([...tasks,{task:task,completed:false}])
            setTask('')
           }

           const deleteTask=(index)=>{
               const newTasks=tasks.filter((_,i)=>i!=index)
               setTasks(newTasks)
           }

           const clearAll=()=>{
            setTasks([])
           }

          const clearCompleted=()=>{
            const newTasks=tasks.filter((ele,index)=>ele.completed!=true);
            setTasks(newTasks);
          }

          const editingTask=(index)=>{
            if (editIndex===index) {
              tasks[editIndex].task=editTask
              setEditTask("");
              setEditIndex('')
            }else{
              setEditTask(tasks[index].task)
              setEditIndex(index)
            }
          }

          const toggelTask=(index)=>{
              setTasks(
                tasks.map((ele,i)=>(
                  i==index?{task:ele.task,completed:!ele.completed}:ele
                ))
              )
          }
  return (
    <div className='h-screen bg-black text-white pt-20'>
        <div className='bg-[#111] rounded-2xl p-5 max-w-[600px] m-auto flex flex-col gap-5'>
          {/* logo */}
        <div className='text-green-400 text-3xl font-semibold'>TODO APP</div>
        {/* input and button section */}
        <div className='flex gap-2'>
            <input
             value={task}
             onChange={(e)=>{setTask(e.target.value)}}
             onKeyDown={(e)=>{e.key==='Enter' && addTask()}}
             className='px-5 py-3 bg-[#222] rounded-lg outline-none w-full'
             type="text"
              placeholder='enter your task...' />
            <button onClick={addTask} 
            className='px-5 py-3 bg-green-400 rounded-lg text-[#222]'>Add</button>
        </div>
        {/* filter section */}
         <div className='flex justify-between items-center'>
         
         <span className='text-xl'>{tasks.length}</span>
         </div>
       {/* ----------- */}
         <div className='flex flex-col gap-3 h-[250px] overflow-scroll hide-scrollbar'>
           {tasks.map((ele,index)=>(
              <div className='flex justify-between bg-[#333] px-4 py-3 rounded-lg'>

                {
                  editIndex===index?
                  <input autoFocus={true} value={editTask}
                  onChange={(e)=>setEditTask(e.target.value)}
                  onKeyDown={(e)=>e.key=='Enter' && editingTask(index)}
                  className='outline-none border-b-1 border-green-400 w-full'/>:
                  <div className='flex gap-2' >
                <input className='accent-green-400' type="checkbox"  id={index} checked={ele.completed}
                onChange={()=>toggelTask(index)} />
                <label for={index} className='text-lg cursor-pointer select-none'>{ele.task}</label>
                </div>
                }

                <div className='flex gap-1'>
                <span onClick={()=>deleteTask(index)} className='h-5 w-5 bg-red-400 rounded-full'/>
                <span onClick={()=>editingTask(index)} className='h-5 w-5 bg-yellow-400 rounded-full'/>
                </div>
                
              </div>

            ))
           }
         </div>
           

        <div className='flex gap-3'>
          <button onClick={clearCompleted}  className='px-3 py-2 rounded-lg bg-red-400'>Clear Completed</button>
          <button onClick={clearAll} className='px-3 py-2 rounded-lg bg-[#222]'>Clear All</button>
          
        </div>

        </div>
         
    </div>
  )
}

export default Todo
