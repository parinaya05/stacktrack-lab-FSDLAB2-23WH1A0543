
import React,{useState,useEffect} from 'react';

// TODO: Import any API functions you need from '../../api/client'
// Example: import { get, post } from '../../api/client';

function QuestionComponent() {
  // TODO: Define state variables needed for your question set
  const[tasks,setTasks] = useState([]);
  useEffect(() =>{
    fetch("http://bvrithcloud.com/api/tasks?status=pending",{
      method:"GET",
      headers:{"x-student-id":"23WH1A0543"}
    })
    .then(res => res.json())
    .then(resData => setTasks(resData,data || []));
  },[]);
  

  // TODO: Implement data fetching inside a useEffect hook
  

  // TODO: Implement any event handlers required by your question set
  

  return(<div>Tasks Loading...</div>);
}

export default QuestionComponent;
