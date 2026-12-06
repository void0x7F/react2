import "./App.css";
import React from "react";
import Header from "./components/Header";
import Hello from "./components/Hello";
import Form from "./components/Form";
import Range from "./components/Range";
import PostList from "./components/PostList";

class App extends React.Component {
  state = {
    programs: [
      {
        id: "0",
        name: "Rust Basics",
        description: "Процедурное программирование на языке Rust",
      },
      {
        id: "1",
        name: "Rust OOP",
        description: "Объекто-ориентированное программирование на Rust",
      },
      {
        id: "2",
        name: "Linux via Rust",
        description: "Разработка консольных Linux-приложений на Rust",
      },
    ],
  };
  render() {
    return (
      <div className="App">
        <Header />
        <PostList programs={this.state.programs} />
        <Hello />
        <Form />
        <Range />
      </div>
    );
  }
}

export default App;
