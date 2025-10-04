import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Login/Login";
import DashboardComp from "./components/DashboardComp/DashboardComp";
import ProtectedRoute from "./components/protectedRoute";
import NotFound from "./Pages/NotFound/NotFound";
import Profile from "./Pages/Profile/Profile";
import Home from "./Pages/Home/Home";
import NotesHome from "./Pages/Notes/Notes_home";
import NotesType from "./Pages/NotesType/NotesType";
export default function AppRoutes() {
  const routes = [
    { id: 1, href: "/login", element: <Login /> },
    {
      id: 2,
      href: "/",
      element: <Home />,
      protected: true,
      dashboard: true,
    },
    {
      id: 2,
      href: "/profile",
      element: <Profile />,
      protected: true,
      dashboard: true,
    },
    {
      id: 3,
      href: "/notes",
      element: <NotesHome />,
      protected: true,
      dashboard: true,
    },
    {
      id: 4,
      href: "/note_types",
      element: <NotesType />,
      protected: true,
      dashboard: true,
    },

    { id: 404, href: "*", element: <NotFound /> },
  ];

  return (
    <Routes>
      {routes.map((ele) =>
        ele.dashboard ? (
          ele.protected ? (
            <Route
              key={ele.id}
              path={ele.href}
              element={
                <ProtectedRoute>
                  <DashboardComp> {ele.element} </DashboardComp>{" "}
                </ProtectedRoute>
              }
            />
          ) : (
            <Route
              key={ele.id}
              path={ele.href}
              element={<DashboardComp> {ele.element} </DashboardComp>}
            />
          )
        ) : (
          <Route key={ele.id} path={ele.href} element={ele.element} />
        )
      )}
    </Routes>
  );
}
