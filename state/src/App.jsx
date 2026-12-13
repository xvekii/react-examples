import { useState } from 'react';
import './App.css';

const COLORS = ['pink', 'green', 'blue', 'yellow', 'purple'];

function DisplayChangesCount({ changesCount }) {
  return (
    <div>
      <span>{changesCount}</span>
    </div>
  );
}

function App() {
  const [backgroundColor, setBackgroundColor] = useState(COLORS[0]);
  const [changesNumber, setChangesNumber] = useState(0);

  const onButtonClick = (color) => () => {
    setBackgroundColor(color);
    incrementChangesCount();
  };

  const incrementChangesCount = () => {
    setChangesNumber(changesNumber + 1);
  }

  return (
    <div
      className="App"
      style={{
        backgroundColor,
      }}
    >
      <DisplayChangesCount changesCount={changesNumber} />
      {COLORS.map((color) => (
        <button
          type="button"
          key={color}
          onClick={onButtonClick(color)}
          className={backgroundColor === color ? 'selected' : ''}
        >
          {color}
        </button>
      ))}
    </div>
  );
}

export default App;
