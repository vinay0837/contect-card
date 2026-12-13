import React, { useState } from "react";
import Card from "./Card";

const App = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [role, setRole] = useState("");


  const [allUser, setAllUser] = useState([]);

  

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("form submited");

  setAllUser((prev) => [...prev, {name, image, role}]);

    setName("");
    setImage("");
    setRole("");
  };

  const deleteHandler = (idx)=>{
    
  setAllUser(prev => prev.filter((elem, index)=>{
    return index !== idx
  }))
}
  
  

  return (
    <div className="">
      <form className="flex justify-evenly px-5 mt-5 text-2xl"
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input className="border rounded-md text-center"
          onChange={(e) => {
            setName(e.target.value);
          }}
          type="text"
          value={name}
          placeholder="Enter name"
        />
        <input className="border rounded-md text-center"
          onChange={(e) => {
            setImage(e.target.value);
          }}
          type="text"
          value={image}
          placeholder="Enter Image URL"
        />
        <input className="border rounded-md text-center"
          onChange={(e) => {
            setRole(e.target.value);
          }}
          type="text"
          value={role}
          placeholder="Your Role"
        />
    
        <button className="bg-blue-600 px-4 py-3 rounded-2xl font-semibold cursor-pointer">Create User</button>
      </form>

 <div className="px-2 py-8 gap-1 flex flex-wrap">
  {allUser.map((elem,idx)=>{
    return <Card idx={idx} elem={elem} deleteHandler={deleteHandler}/>
  })}
 </div>
    </div>
  );
};

export default App;
