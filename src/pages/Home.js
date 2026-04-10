import React from 'react';
const STUDENT_ID ='23WH1A0543'; 
const LAB_ID= 'FSD-INTERNAL-2' ;

function Home() {
  return (
    <div style={{     padding: '20px' }}>
      <h1>Stack Track Lab </h1>
      <p>Student ID: {STUDENT_ID}</p>
      <p>Lab ID: {LAB_ID}</p>
      <hr  />
      <a href="/question">Go to Task Explorer</a>
    </div>
  );
}
export default Home;