
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './LoginSignup/Home';
import Login from './LoginSignup/Login';
import Navbar from './LoginSignup/Navbar';
import Signup from './LoginSignup/Signup';
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>



      </Routes>
    </Router>
  );
}

export default App;
