import { useState } from 'react';
import CrossIcon from './assets/x.png';
import CirclIcon from './assets/o.png';
import './style.css'

function TicTacToe() {
  const [data, setData] = useState(Array(9).fill(''));
  const [count, setCount] = useState(0);
  const [winner, setWinner] = useState(null);

  const toggle = (num) => {
    if (data[num] !== '' || winner) return; // case remplie ou partie terminée

    const newData = [...data];
    newData[num] = count % 2 === 0 ? 'x' : 'o';
    setData(newData);
    setCount(count + 1);

    // Vérification simple du gagnant
    if (newData[0] && newData[0] === newData[1] && newData[1] === newData[2]) setWinner(newData[0]);
    else if (newData[3] && newData[3] === newData[4] && newData[4] === newData[5]) setWinner(newData[3]);
    else if (newData[6] && newData[6] === newData[7] && newData[7] === newData[8]) setWinner(newData[6]);
    else if (newData[0] && newData[0] === newData[3] && newData[3] === newData[6]) setWinner(newData[0]);
    else if (newData[1] && newData[1] === newData[4] && newData[4] === newData[7]) setWinner(newData[1]);
    else if (newData[2] && newData[2] === newData[5] && newData[5] === newData[8]) setWinner(newData[2]);
    else if (newData[0] && newData[0] === newData[4] && newData[4] === newData[8]) setWinner(newData[0]);
    else if (newData[2] && newData[2] === newData[4] && newData[4] === newData[6]) setWinner(newData[2]);
  };

  const resetGame = () => {
    setData(Array(9).fill(''));
    setCount(0);
    setWinner(null);
  };

  const renderBox = (num) => {
    if (data[num] === 'x') return <img src={CrossIcon} alt="X" />;
    if (data[num] === 'o') return <img src={CirclIcon} alt="O" />;
    return null;
  };

  return (
    <div className="container">
      <h1 className="title">Tic Tac Toe</h1>
      {winner && <h2 className="winner">{winner.toUpperCase()} gagne !</h2>}
      <div className="board">
        <div className="row">
          <div className="boxes" onClick={() => toggle(0)}>{renderBox(0)}</div>
          <div className="boxes" onClick={() => toggle(1)}>{renderBox(1)}</div>
          <div className="boxes" onClick={() => toggle(2)}>{renderBox(2)}</div>
        </div>
        <div className="row">
          <div className="boxes" onClick={() => toggle(3)}>{renderBox(3)}</div>
          <div className="boxes" onClick={() => toggle(4)}>{renderBox(4)}</div>
          <div className="boxes" onClick={() => toggle(5)}>{renderBox(5)}</div>
        </div>
        <div className="row">
          <div className="boxes" onClick={() => toggle(6)}>{renderBox(6)}</div>
          <div className="boxes" onClick={() => toggle(7)}>{renderBox(7)}</div>
          <div className="boxes" onClick={() => toggle(8)}>{renderBox(8)}</div>
        </div>
      </div>
      <button className="reset" onClick={resetGame}>Reset</button>
    </div>
  );
}

export default TicTacToe;
