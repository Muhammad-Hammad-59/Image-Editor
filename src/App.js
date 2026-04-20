import { useContext } from 'react';
import './App.css';
import Imagespace from './component/Imagespace.js';
import Tools from './component/Tools.js';
import { FilterContext } from './context/context.js';


function App() {
  const filterState=useContext(FilterContext);
  return (
    <div className="app">
       <Tools/>
       <Imagespace/> 
    </div>
  );
}

export default App;

