import { BrowserRouter, Routes, Route} from 'react-router-dom';
import SendPage from "./components/SendPage";
import Sidebar from "./components/Sidebar";
import UploadPage from "./components/UploadPage";
import ReceivePage from './components/ReceivePage';

function App(){
  return (
    <BrowserRouter>
      <div className="flex h-screen w-screen flex-col bg-white">
        <header className="px-6 py-4 shrink-0">
          <h1 className="font-bold text-xl text-blue-600">test</h1>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar  />
          <Routes>
            <Route path="/send" element={<SendPage />} />
            <Route path="/history" element={<div className="p-4 bg-black">Audit History Page</div>} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/receive" element={<ReceivePage />} />
            <Route path="*" element={<SendPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
