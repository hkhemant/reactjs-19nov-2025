import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';


//Let create another RFC

function Contact(){
  return(
    <span>+91-7999452711</span>

  );
}


// let crate a first RFC = F = function

function Course({mentor}){
  return(
    <span className='a'>Join Oklabs training For Reactjs{mentor} <Contact /> </span>

  );
}







const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <h1>Welcome to reactjs <Course mentor={'ANIL DOLLAR'}/> </h1>
  </React.StrictMode>
);

reportWebVitals();
