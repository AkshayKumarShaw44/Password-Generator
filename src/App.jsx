import { useState, useCallback, useEffect, useRef } from "react"

function App() {
  const [color, setColor] = useState("bg-amber-600")
  const [fontcolor, setfontcolor] = useState("text-amber-600")
  const [accent, setaccent] = useState("accent-amber-600")
  const [length, setlength] = useState(6)
  const [numberAllowed, setnumberAllowed] = useState(false)
  const [characterAllowed, setcharacterAllowed] = useState(false)
  const [password, setpassword] = useState("")
  const passwordRef = useRef(null);
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) {
      str += "1234567890";
    }
    if (characterAllowed) {
      str += "!@#$%^&*()_-+={}|[]\:;<>?,./";
    }
    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length);
      pass += str[index];
    }
    setpassword(pass)
  }, [length, numberAllowed, characterAllowed,setpassword]);

  const copyFromClipBoard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 100);
    window.navigator.clipboard.writeText(password);
  },[password]);


  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, characterAllowed, passwordGenerator]);
  return (
    <div className={`h-screen w-screen flex flex-col flex-wrap justify-center items-center ${color}`}>
      <div className="flex-1 flex justify-center items-center w-full ">
        <div className="w-xl h-64 rounded-3xl backdrop-blur-md bg-white/50 border border-white/30 shadow-xl flex flex-col overflow-hidden">
          <div className="h-1/2 w-full rounded-t-3xl flex justify-center items-center">
            <input
              type="text" ref={passwordRef} value={password} placeholder="Password" readOnly className={`w-[70%] h-10 bg-white rounded-l-2xl text-center outline-none ${fontcolor} font-bold`}/>
              <button  className={`w-[20%] h-10 ${color} rounded-r-2xl text-white`} onClick={copyFromClipBoard} >Copy</button>
          </div>
          <div className="h-1/2 w-full  rounded-b-3xl flex justify-center items-center">
            <input type="range" name="rng " value={length} min={6} max={100} className={`${accent} cursor-pointer`} onChange={(element)=>{setlength(element.target.value)}}/>
            <label htmlFor="rng" className="mx-6"><p className="font-extrabold">Length: ({length})</p></label>
            <input type="checkbox" name="cbox1" defaultChecked={numberAllowed} className={`${accent}`} onChange={(element)=>{setnumberAllowed((prev)=> !prev);}} />
            <label htmlFor="cbox1" className="mx-4"><p className="font-extrabold">Numbers</p></label>
            <input type="checkbox" name="cbox2" defaultChecked={characterAllowed}  className={`${accent}`} onChange={(element)=>{setcharacterAllowed((prev)=> !prev);}} />
            <label htmlFor="cbox2" className="mx-4"><p className="font-extrabold">Characters</p></label>
          </div>
        </div>
      </div>
      <div className="backdrop-blur-md bg-white/40 border border-white/30 mb-15 rounded-3xl flex flex-wrap gap-4 p-3">
        <button className="bg-red-600 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-red-600"); setfontcolor("text-red-600"); setaccent("accent-red-600")}}>Red</button>
        <button className="bg-green-600 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-green-600"); setfontcolor("text-green-600"); setaccent("accent-green-600")}}>Green</button>
        <button className="bg-yellow-500 text-black py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-yellow-500"); setfontcolor("text-yellow-500"); setaccent("accent-yellow-600")}}>Yellow</button>
        <button className="bg-blue-600 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-blue-600"); setfontcolor("text-blue-600"); setaccent("accent-blue-600")}}>Blue</button>
        <button className="bg-purple-600 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-purple-600"); setfontcolor("text-purple-600"); setaccent("accent-purple-600")}}>Purple</button>
        <button className="bg-pink-500 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-pink-500"); setfontcolor("text-pink-500"); setaccent("accent-pink-600")}}>Pink</button>
        <button className="bg-orange-500 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-orange-500"); setfontcolor("text-orange-500"); setaccent("accent-orange-600")}}>Orange</button>
        <button className="bg-teal-500 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-teal-500"); setfontcolor("text-teal-500"); setaccent("accent-teal-600")}}>Teal</button>
        <button className="bg-gray-600 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-gray-600"); setfontcolor("text-gray-600"); setaccent("accent-gray-600")}}>Gray</button>
        <button className="bg-lime-500 text-black py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-lime-500"); setfontcolor("text-lime-500"); setaccent("accent-lime-600")}}>Lime</button>
        <button className="bg-indigo-600 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-indigo-600"); setfontcolor("text-indigo-600"); setaccent("accent-indigo-600")}}>Indigo</button>
        <button className="bg-cyan-500 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-cyan-500"); setfontcolor("text-cyan-500"); setaccent("accent-cyan-600")}}>Cyan</button>
        <button className="bg-amber-600 text-white py-2 px-4 shadow-2xl rounded-2xl" onClick={() => { setColor("bg-amber-600"); setfontcolor("text-amber-600"); setaccent("accent-amber-600")}}>Amber</button>
      </div>
    </div>
  )
}

export default App
