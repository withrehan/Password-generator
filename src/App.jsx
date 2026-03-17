 import { useRef } from "react";
import { useState, useEffect } from "react";

function App() {
  const [password, setpassword] = useState("");
  const [lenght, setLenght] = useState(9);
  const [isnumber, setisnumber] = useState(false);
  const [ischaracter, setischaracter] = useState(false);
  const [savepassword,setsavepassword] =useState([]);
  const Passwordref=useRef(null)

  const newpassword = () => {
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let pass = "";

    if (isnumber) str += "0123456789";
    if (ischaracter) str += "@#%^&*!";

    for (let i = 0; i < lenght; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str[randomIndex];
    }

    console.log(pass);  // password console me bhi show hoga
    setpassword(pass);  // input me show hoga
  };

  // Generate password on load and whenever options change
  useEffect(() => {
    newpassword();
  }, [lenght, isnumber, ischaracter]);

  return (
    <div className="flex flex-col gap-7 items-center justify-center">
      <h1 className="text-center mt-7 font-bold text-3xl">Password generator</h1>

      <input
        className="outline-none border-none bg-red-600 text-2xl text-white px-3 py-2 w-105 rounded-xl"
        type="text"
        placeholder="Password"
        readOnly={true}
        value={password}
        ref={Passwordref}
      />

      <input
        type="range"
        min={1}
        max={20}
        value={lenght}
        onChange={(e) => setLenght(Number(e.target.value))}
      />

      <label htmlFor="number">
        <input
          type="checkbox"
          id="number"
          checked={isnumber}
          onChange={(e) => setisnumber(e.target.checked)}
        />
        Number allowed
      </label>

      <label htmlFor="character">
        <input
          type="checkbox"
          id="character"
          checked={ischaracter}
          onChange={(e) => setischaracter(e.target.checked)}
        />
        Character allowed
      </label>

      <button
        className="bg-amber-400 px-39 py-2 text-white rounded-2xl hover:bg-amber-600"
        onClick={() => navigator.clipboard.writeText(password)}
      >
        Copy Password
      </button>

      <button
        className="bg-amber-700 px-39 py-2 text-white rounded-2xl hover:bg-amber-900"
        onClick={() => setpassword("")}
      >
        Reset Password
      </button>

      <button
        className="bg-amber-600 px-39 py-2 text-white rounded-2xl hover:bg-amber-800"
        onClick={() =>setsavepassword([...savepassword,password])}
      >
        Save Password
      </button>
      {savepassword.map((item)=>{
        return(
          <h1 className="text-3xl text-green-700 font-bold">{item}</h1>
        )
      })}
    </div>
  );
}

export default App;
