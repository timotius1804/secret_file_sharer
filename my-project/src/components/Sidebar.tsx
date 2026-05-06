import { Link } from 'react-router-dom';


function Sidebar() {
    return (
        <aside className="border-r bg-gray flex-col p-4 shrink-0">
          <nav className="space-y-2 center-items">
            <button className="w-full text-middle rounded-lg bg-blue-100 text-blue-700 font-medium">
              <Link to="/send">Send Secret</Link>
            </button>
            <button className="w-full text-middle rounded-lg hover:bg-gray-200">
              <Link to="/history">Audit History</Link>
            </button>
            <button className="w-full text-middle rounded-lg hover:bg-gray-200">
              <Link to="/upload">Upload File</Link>
            </button>
            <button className="w-full text-middle rounded-lg hover:bg-gray-200">
              <Link to="/receive">Receive File</Link>
            </button>
          </nav>
        </aside>
    );
}

export default Sidebar;