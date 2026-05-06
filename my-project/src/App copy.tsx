import SendPage from "./components/SendPage";
import Sidebar from "./components/Sidebar";



function App(){
  return (
    <div className="flex h-screen w-screen flex-col bg-white">
      <header className="px-6 py-4 shrink-0">
        <h1 className="font-bold text-xl text-blue-600">HENNGE Secret</h1>
      </header>

      <div className="flex overflow-hidden">
      <Sidebar  />
      <SendPage />
      </div>
    </div>
  );
}

export default App;
