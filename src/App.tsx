import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TaskCard from "./components/TaskCard";

function App() {
  return (
    <>

    <Navbar />
    <main>
      <h1>Personal Task Manager</h1>
      <TaskCard 
        title = "create task manager"
        description = "description"
        priority="high"
      />
      </main>
      <Footer />
    </>
  );
}
export default App;