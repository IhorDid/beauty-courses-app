import { Route, Routes } from 'react-router-dom';
import './App.css';
import SharedLayout from './components/SharedLayout/SharedLayout';
import Header from './components/Header/Header';

function App() {
  return (
    <>
      <SharedLayout>
        <Header />
        <Routes>
          <Route path="/" element={<div>Home page</div>} />
          <Route path="/about" element={<div>About page</div>} />
          <Route path="/reviews" element={<div>Reviews page</div>} />
          <Route path="/courses" element={<div>Courses page</div>} />
        </Routes>
      </SharedLayout>
    </>
  );
}

export default App;
