import Image from "next/image";
import styles from "./page.module.css";
import TicTacToe from './components/TicTacToe/TicTacToe';

function Home() {
  return (
    <div>
      <TicTacToe />
    </div>
);
}

export default Home;