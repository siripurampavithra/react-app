import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alerts from './components/Alerts';
import { BrowserRouter as Router,Route,Link,Routes } from 'react-router-dom';
function App() {
  const [mode,setMode] = useState('light')
  const [alert,setAlert]=useState(null)
  const showAlert=(message,type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(()=>{
      setAlert(null)
    },3000)
  }
  const toggleMode=()=>{
    if(mode=='light'){
      setMode('dark')
      document.body.style.backgroundColor='#0c4177'
      showAlert("Dark mode has been enabledd","success")
    }else
    {
      setMode('light')
      document.body.style.backgroundColor='white'
      showAlert("Ligth mode has been enabled","success")
    }
  }
  return (
    <>
    {/* <Navbar></Navbar> */}
  
    {/* <About></About> */}
    <Router>
      <Navbar title="Nav bar" aboutText="About text" mode={mode} toggleMode={toggleMode}></Navbar>
     <Alerts alert={alert}></Alerts>
     <div className='container my-3'>
      <Routes>
         <Route path="/about" element={<About />} />
          <Route path="/" element={<TextForm heading={"Enter the text in below area"} mode={mode} showAlert={showAlert}></TextForm>} />
        
      </Routes>
       
     </div>
    </Router>
     
    </>
  );
}

export default App;
