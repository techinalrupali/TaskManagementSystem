import React, { useState } from 'react';
import EditTask from "../modals/EditTask";

import Card from 'react-bootstrap/Card';

const CardDemo = ({ taskObj, index, deleteTask, updateListArray }) => {

    
    const [modal, setModal] = useState(false);

    const toggle = () => {
      setModal(!modal);
    };
    const updateTask = (obj) => {
      updateListArray(obj, index);
    };
  
    const handleDelete = () => {
      deleteTask(index);
    };
  return (
    
    <div>
    
      
        <Card style={{ width: '18rem' } } className='m-3 mycard'>
  
      <Card.Body>
     
       <Card.Title>{taskObj.Name}</Card.Title>
        <Card.Text>
              {taskObj.Description}
        </Card.Text>
    
          
        
               <i class = "far fa-edit mr-3 m-2" style={{"cursor" : "pointer"}} onClick={()=>setModal(true)} ></i>
                <i class="fas fa-trash-alt" style = {{"cursor" : "pointer"}} onClick={handleDelete} ></i>
          
      </Card.Body>
    
    </Card>
   
    <EditTask
         modal={modal}
         toggle={toggle}
        updateTask={updateTask}
         taskObj={taskObj}
       />
    </div>
  )
}

export default CardDemo;