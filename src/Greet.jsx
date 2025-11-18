import React from "react";
export default function LoginForm(){
  const [email, setEmail] = React.useState('');
  const [password, setPassword] =React.useState('');
  function handleSubmit(event){
    alert(`Email: ${email}\npassword:${password}`);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onchange={(e)=>setEmail(e.target.value)} placeholder="enter email"/>
      <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter password here"/>
      <button type="submit">submit</button>
      </form>
      );
      
  
    }