import React from 'react';
import Title from './Title';
import Subtitle from './Subtitle';

function App() {
  return (
    <div className="container">
      <Title />
      <Subtitle text="Este é um subtítulo renderizado via props!" />
    </div>
  );
}

export default App;
