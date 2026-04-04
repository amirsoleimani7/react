// importing icons from [react-icons]
// import {GiAbstract009} from 'react-icons/gi'
// import {FaEye} from 'react-icons/fa'
// import {FaEyeSlash} from 'react-icons/fa'

// importing icons from [react-icons-kit]
import {Icon} from 'react-icons-kit'
import {eye} from 'react-icons-kit/feather/eye'
import {eyeOff} from 'react-icons-kit/feather/eyeOff'
import React ,{useState}  from 'react';




function App() {

  const [type, setType] = useState("password");
  const [current_icon, setIcon] = useState(eyeOff);
  
  const handleClick = () => {
    if (type === 'password'){
      // setType has control over the type 
      setType('text');
      setIcon(eye);
    }
    else {
      setType('password');
      setIcon(eyeOff);
    }
  }
  
  
  return (
    <div className='wrapper'>
      <div className='input-fields'>
        <input type={type}/>
        <span onClick={handleClick}>         
          <Icon size={25} icon={current_icon} />
        </span>
      </div>
    </div>    
  );
}

export default App;
