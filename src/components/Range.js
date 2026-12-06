import React from "react";

class Range extends React.Component {
  state = {
    value: "0",
  };
  range = (event) => {
    this.setState({ value: event.target.value });
  };
  render() {
    return (
      <>
        <input
          type="range"
          min={0}
          max={1}
          step={0.001}
          style={{ width: "43.8%" }}
          value={this.state.value}
          onChange={this.range}
        />
        <h3>{this.state.value}</h3>
      </>
    );
  }
}
export default Range;
