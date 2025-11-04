import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import ViewAudience from './view/pages/audience/viewAudience';
import Header from './view/common/header/header';

function App() {
  return (
    <div className="App">
      <Header title='View Audience'/>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<ViewAudience />} /> 
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
