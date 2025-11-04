import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Game from "./pages/Game";
import Table from "./pages/Table";
import ContactManager from "./pages/ContactManager";
import Note from "./pages/Note";
import Weather from "./pages/Weather";
import LendersPage from "./pages/LendersPage";
import EmployeesPage from "./pages/EmployeesPage";
import AmortizationSchedule from "./pages/AmortizationSchedule";
import amortizationScheduleData from "./Data/amortizationScheduleData.json";
import UserRolePermissions from "./pages/UserRolePermission";

const appRoutes = [
  { id: 1, title: "Table", path: "/", element: <Table /> },
  { id: 2, title: "Game", path: "/game", element: <Game /> },
  { id: 3, title: "Contact Manager", path: "/contact", element: <ContactManager /> },
  { id: 4, title: "NoteBook", path: "/notes", element: <Note /> },
  { id: 5, title: "Weather App", path: "/weather", element: <Weather /> },
  { id: 6, title: "Lenders & Users", path: "/users", element: <LendersPage /> },
  { id: 7, title: "Lenders & Employees", path: "/employees", element: <EmployeesPage /> },
  { id: 8, title: "Amortization Schedule", path: "/schedule",
    element: (
      <AmortizationSchedule
        amortizationSchedule={amortizationScheduleData}
        aprValue={5.0}
      />
    ),
  },
  { id: 9, title: "User Roles & Permissions", path: "/userpermission", element: <UserRolePermissions /> },
];


export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen ">
        <aside className="fixed top-0 left-[-240px] md:left-0 h-screen w-60 border-r border-gray-700 text-white  flex flex-col">
          <h2 className="text-center text-lg font-semibold py-3 border-b border-gray-700 mb-3">
            Dashboard
          </h2>
          <ul className="flex-1 overflow-y-auto space-y-2 ">
            {appRoutes.map((link) => (
              <li
                key={link.id}
                className="w-full text-left py-1 px-2 hover:bg-black hover:font-white rounded-lg"
              >
                <Link to={link.path}>{link.title}</Link>
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex-1 bg-gray-100 overflow-auto sm:ml-60">
          <Routes>
           {appRoutes.map((route)=>(
            <Route 
               key={route.id}
               path={route.path}
               element={route.element} /> ))}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
