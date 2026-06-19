import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export default function Register() {

const [username,setUsername]=useState('');

const [email,setEmail]=useState('');

const [password,setPassword]=useState('');

const {register}=useAuth();

const navigate=useNavigate();

const handleSubmit=async(e)=>{

e.preventDefault();

try{

await register(username,email,password);

navigate('/');

}

catch{

alert('Registration failed');

}

};

return(

<div>

<h2>Register</h2>

<form onSubmit={handleSubmit}>

<input
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
/>

<br/>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<br/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<br/>

<button type="submit">

Register

</button>

</form>

</div>

);

}