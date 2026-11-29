import React from "react";

class Hello extends React.Component {
  state = {
    text: "Hello",
    btnText: "Перевести",
  };
  translale = () => {
    this.setState({
      text: this.state.text === "Привет" ? "Hello" : "Привет",
      btnText: this.state.text === "Hello" ? "Translate" : "Перевести",
    });
    //this.setState({ text: this.state.text === "Привет" ? "Hello" : "Привет" });
    //this.setState({
    //  btnText: this.state.text === "Hello" ? "Translate" : "Перевести",
    //});
  };
  render() {
    return (
      <div>
        <h1>{this.state.text}</h1>
        <button onClick={this.translale}>{this.state.btnText}</button>
      </div>
    );
  }
}
export default Hello;
