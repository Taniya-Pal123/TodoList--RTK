import Navbar from "./components/Navbar";
import TodoPage from "./pages/TodoPage";

const App = () => {
  return (
    <>
      <Navbar />
      <main className="mx-3 md:container md:mx-auto my-5">
        <TodoPage />
      </main>
    </>
  );
};

export default App;
