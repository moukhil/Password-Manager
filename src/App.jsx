import './App.css'
import NavBar from './component/NavBar'
import { useState, useEffect } from 'react';
function App() {
  const [show, setShow] = useState(false);
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [array, setArray] = useState([])

  useEffect(() => {
    const savedForm = localStorage.getItem("formArray");
    if (savedForm) {
      setArray(JSON.parse(savedForm))
    }
  }, []);

  const saveForm = () => {
    setArray([...array, form]);
    localStorage.setItem("formArray", JSON.stringify([...array, form]));
    setform({ site: "", username: "", password: "" });
  }

  const showPassword = () => {
    return setShow(!show)
  }


  const handleValue = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  const getItems = (index) => {
    setform(array[index]);
    const updatedArray = array.filter((_, i) => i !== index);
    setArray(updatedArray);
    localStorage.setItem("formArray", JSON.stringify(updatedArray));
  };

  const deleteItems = (index) => {
    const updatedArray = array.filter((_, i) => i !== index);
    setArray(updatedArray);
    localStorage.setItem("formArray", JSON.stringify(updatedArray));
  }


  return (
    <>
      <NavBar />
      <div className="conatainer w-full flex justify-center items-center p-16">

        <div className='w-1/2 flex justify-center items-center flex-col gap-5'>

          <div className="logo font-bold text-2xl">
            <p><span className='text-green-600'>&lt;</span>Pass<span className='text-green-600'>OP/&gt;</span></p>
          </div>

          <p className="font-bold text-lg">Your own Password Manager</p>

          <input name='site' value={form.site} onChange={handleValue} className='w-full rounded-full border border-gray-900 p-1 px-5' placeholder='Enter URL' type="text" />

          <div className="flex w-full gap-5">

            <input name='username' value={form.username} onChange={handleValue} className='w-full rounded-full border border-gray-900 p-1 px-5' placeholder='Enter Username' type="text" />
            <div className="relative ">
              <input name='password' value={form.password} onChange={handleValue} className='rounded-full border border-gray-900 p-1 px-5' placeholder='Enter Password' type={show ? "text" : "password"} />
              <span id='eye' className="material-symbols-outlined absolute right-3 top-1.5 cursor-pointer" onClick={() => showPassword()}>
                {show ? "visibility_off" : "visibility"}
              </span>
            </div>

          </div>
          <button className='font-bold bg-gray-600 text-gray-300 border border-gray-900 rounded-full px-9 py-2 hover:bg-gray-400 hover:text-black' onClick={() => saveForm()}>
            Add Password
          </button>

          <div className="passwords w-full">
            <h1 className='text-xl font-bold'>Password Table :</h1>
            {array.length === 0 && <div className='font-bold text-2xl flex justify-center items-center text-gray-800 pt-36'>There are no passwords !</div>}
            {array.length != 0 &&
              <table className="table-auto w-full mt-10 border rounded-md overflow-hidden">
                <thead className='bg-gray-800 text-white'>
                  <tr>
                    <th>Site</th>
                    <th>Username</th>
                    <th>Password</th>
                    <th>Icons</th>
                  </tr>
                </thead>
                <tbody className='bg-gray-400'>
                  {array.map((items, index) => (
                    <tr key={index} className='border border-y-gray-800'>
                      <td className='max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap text-center'><a href={items.site} target='_blank'>{items.site}</a></td>
                      <td className='text-center w-32'>{items.username}</td>
                      <td className='text-center w-32'>{items.password}</td>
                      <td className='text-center w-32'>
                        <span className="material-symbols-outlined cursor-pointer" onClick={() => getItems(index)}>
                          edit
                        </span>
                        <span className="material-symbols-outlined cursor-pointer" onClick={() => deleteItems(index)}>
                          delete
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
