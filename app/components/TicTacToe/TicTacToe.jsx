"use client";
import React, { useState } from "react";
import "./tic-style.css";
import X__icon from "../Assessts/X__icon.png";
import O__icon from "../Assessts/O__icon.png";

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null)); //  track moves
  const [counter, setCounter] = useState(0);
  const [locker, setLocker] = useState(false);
  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // cols

    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  const Toggle = (e, num) => {
    if (locker || board[num]) return; //  stop if game is over or square is filled

    const newBoard = [...board];

    if (counter % 2 === 0) {
      e.target.innerHTML = `<span class="X__icon">X</span>`;
      newBoard[num] = "X";
    } else {
      e.target.innerHTML = `<span class="O__icon">O</span>`;
      newBoard[num] = "O";
    }

    setBoard(newBoard);
    setCounter(counter + 1);

    checkWin(newBoard); //  check winner after every move
  };

  const checkWin = (newBoard) => {
    for (let [a, b, c] of winningPatterns) {
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        isWon(newBoard[a]);
        return;
      }
    }

    if (!newBoard.includes(null)) {
      setTimeout(() => alert("It's a Draw! "), 100);
      setLocker(true);
    }
  };

  const isWon = (winner) => {
    setLocker(true);
    setTimeout(() => alert(`${winner} Wins! `), 100);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCounter(0);
    setLocker(false);
    document.querySelectorAll(".boxes").forEach((box) => (box.innerHTML = ""));
  };


  
  return (
    <div className="container">
      <h1 className="title">
        Tic Tac Toe <span> in React</span>
      </h1>
      <div className="board">
        {/**first row */}
        <div className="row1">
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 0);
            }}
          ></div>
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 1);
            }}
          ></div>
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 2);
            }}
          ></div>
        </div>
        {/**second row */}
        <div className="row2">
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 3);
            }}
          ></div>
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 4);
            }}
          ></div>
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 5);
            }}
          ></div>
        </div>
        {/**third row */}
        <div className="row3">
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 6);
            }}
          ></div>
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 7);
            }}
          ></div>
          <div
            className="boxes"
            onClick={(e) => {
              Toggle(e, 8);
            }}
          ></div>
        </div>
      </div>
      <button className="reset" onClick={resetGame}>
        Reset
      </button>
    </div>
  );
}

export default TicTacToe;
