import Greeting from './components/Greeting';

function App() {
  return (
    <div>
      {/* Passing prop "name" */}
      <Greeting name="Kowsalya" />
      <Greeting name="Alex" />
      <Greeting name="React Learner" />
    </div>
  );
}

export default App;

