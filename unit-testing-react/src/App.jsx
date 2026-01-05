import Counter from "./components/Counter/Counter";
import Greeting from "./components/Greeting/Greeting";
import UserProfile from "./components/UserProfile/UserProfile";

function App() {
  return (
    <>
      <Greeting name={"Ankush"} />
      <Counter />
      <UserProfile userId={4} />
    </>
  );
}

export default App;
