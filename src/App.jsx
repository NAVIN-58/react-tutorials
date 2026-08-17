import React from 'react'
import ProductCard from './Components/ProductCard';
import ProductCard1 from './Components/ProductCard1';
import {useState} from 'react'

const App = () => {
  const [count,setCount]= useState(0);
  const [username,setusername]=useState("")
  const [password,setpassword]=useState("")
  const name="demo name"
  const isLoggedIn = true;
  const courses=["react","javascript","html"]
  return (
    <>
    <div className='container'>{name}</div>
    <p>{isLoggedIn ? "Logged In" : "Logged Out"}</p>
    <ul>
      {courses.map((course, index) => (
        <li key={index}>{course}</li>
      ))}
    </ul>
    <ProductCard title="Product 1" description="This is a great product."/>
    <ProductCard title="Product 2" description="This is another great product."/>
    <ProductCard1 title1="Product 3" description1="This is a good product."/>
    <ProductCard1 title1="Product 4" description1="This is another good product."/>
    <h1>{count}</h1>
    <button onClick ={ ()=> setCount(count + 1)}>Increase</button>
    <button onClick ={ ()=> {if(count > 0){setCount(count - 1)}}}>Decrease</button>
    <button onClick ={ ()=> setCount(0)}>Reset</button>
    <h1>Hello {username}</h1>
    <p>Your password {password}</p>

    <form className='form-container'onSubmit={(e) => {
      e.preventDefault();
      console.log("Username:", username);
      console.log("Password:", password);
      setusername("")
      setpassword("")
    }}>
      <input type="text" placeholder="Username" value={username} onChange={(e) => setusername(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setpassword(e.target.value)} />
      <button type="submit" disabled ={!username || !password}>Submit</button>
    </form>

    </>
  )
}

export default App