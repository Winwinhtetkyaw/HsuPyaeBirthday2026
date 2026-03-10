import StarBackground from "./components/StarBackground.jsx";
import Message from "./components/Message.jsx";
import StarClick from "./components/StarClick.jsx";
import "./App.css";

function App() {
  return (
    <div className="App">

      <StarBackground />

      <div className="content">
        <Message />
        <StarClick />
      </div>

    </div>
  );
}

export default App;