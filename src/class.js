import React from "react";

class Counter extends React.Component {
  constructor() {
    super();
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <>
        <h3>Count: {this.state.count}</h3>
        <button onClick={this.increment}>+</button>
      </>
    );
  }
}

export default Counter;
