import { Routes, Route } from "react-router-dom";
import NavegationMenu from "./components/NavegationMenu";
import Home from "./components/Home";
import About from "./components/About";
import UsersList from "./components/UsersList";
import UserProfile from "./components/UserProfile";

function App() {
  return (
    <section className="min-w-screen min-h-screen bg-neutral-50 font-family-inter text-neutral-900 grid grid-rows-[auto_1fr]">
      <NavegationMenu />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/users/:id" element={<UserProfile />} />
      </Routes>
    </section>
  );
}

export default App;
