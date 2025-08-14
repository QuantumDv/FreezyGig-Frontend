import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/Login/loginPage';
import RegisterPage from './pages/Register/registerPage';

function App() {

  return (
    <Routes>
      <Route path="/login" element={<LoginPage/>} />
      <Route path="/signup" element={<RegisterPage/>} />
    </Routes>
  )
}

export default App;