import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

function QuestionComponent() {
  const [tasks, setTasks] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const statusFilter = searchParams.get('status') || 'pending';
  useEffect(() => {
    fetch(`http://bvrithcloud.com/api/tasks?status=${statusFilter}`, {
       method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-student-id": "23WH1A0543" 
      }
    })
     .then(res => res.json())
    .then(resData => {
      if (resData  && Array.isArray(resData.data)) {
        setTasks(resData.data);
      } else {
        setTasks([]);
      }
    })
    .catch(err => {
      console.error("Fetch error:", err);
      setTasks([]);
    });
  },[statusFilter]); 

  return (
    <div style={{padding:'20px',fontFamily: 'Arial,sans-serif' }}>
      <h1>Question Page</h1>
      <h2>Task Explorer  </h2>
      <p>Current Status:   <strong>{statusFilter.toUpperCase()}</strong></p>
      
      <div style={{ marginBottom: '20px' }}>
      <button 
          onClick={()=>setSearchParams({status:'pending' })}
          style={{ padding:'8px 16px',cursor:'pointer' }}
        >
          Pending
         </button>
          <button 
          onClick={()=>setSearchParams({status:'completed'})} 
          style={{marginLeft:'10px', padding:'8px 16px',cursor:'pointer' }}
        >
          Completed
        </button>
      </div>

      <div className="task-container">
        {tasks.length > 0 ? (
           tasks.map(task => (
             <div 
              key={task._id} 
              style={{ 
                border:'1px solid #333', 
                padding:'15px', 
                marginBottom:'15px', 
                borderRadius: '8px',
                maxWidth:'400px',
                backgroundColor:'#f9f9f9'
              }}
            >
              <p style={{margin:'5px 0'}}><strong>Title:</strong>{task.title}</p>
              <p style={{margin: '5px 0'}}><strong>Description:</strong> {task.description}</p>
              <p style={{margin:'5px 0' }}><strong>Status:</strong> {task.status} </p>
            </div>
          ))
        ) : (
          <p>No{statusFilter}tasks found for your ID.</p>
        )}
       </div>
    </div>
  );
}

export default QuestionComponent;