import React ,{ useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import CreateTask from '../modals/createTask';
import CardDemo from './CardDemo';

const Home = () => {
    //Logout
    const navigate = useNavigate();
    const logout = () =>{
        localStorage.removeItem("user");
        navigate("/")
    }
    //ToDoList
     const [modal, setModal] = useState(false);
    const[taskList, setTaskList]=useState([]);

    useEffect(()=>{
        let arr=localStorage.getItem("taskList")
      
        if(arr){
            let obj=JSON.parse(arr)
            setTaskList(obj)
        }
    },[])

    const deleteTask=(index)=>{
            let tempList=taskList
            tempList.splice(index,1)
            localStorage.setItem("taskList",JSON.stringify(tempList))
            setTaskList(tempList)
            window.location.reload()
            
    }
    const updateListArray = (obj, index)=>{
           let tempList=taskList
           tempList[index]=obj
           localStorage.setItem("taskList",JSON.stringify(tempList))
           setTaskList(tempList)
           window.location.reload()
    }

    const toggle = () =>{ 
        setModal(!modal);
    }

    const saveTask=(taskObj)=>{
        let tempList=taskList
        tempList.push(taskObj)
        localStorage.setItem("taskList",JSON.stringify(tempList))
        setTaskList(tempList)
        setModal(false)
    }
  return (
    <div>
        <div className='home'>
            <h2>Welcome to  ToDo List App ! </h2>
            <button onClick={logout}>Lagout</button>
        </div>
         <div className='text-center h-60 w-full bg-purple-300 justify-center items-center p-14'>
          
            <Button variant="outline-dark" className=' mt-3' onClick={()=>setModal(true)}>Create Tasks</Button>
            
            
        </div>
      
        <div className='task-container '>
              {
                
                 taskList.map((obj,index)=>
                 <CardDemo taskObj={obj} index={index} deleteTask={deleteTask} updateListArray={updateListArray} />
                
                )
               
              }
        </div>
        <CreateTask toggle={toggle} modal={modal} save={saveTask}/>
    </div>
  )
}

export default Home