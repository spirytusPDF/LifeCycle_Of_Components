import React from "react";

const messages = [
    "message1",
    "message2",
    "message3",
    "message4",
    "message5",
    "message6",
    "message7",
    "message8",
]


class ChatSimulator extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            displaymsgs:[],
            index:0
        }
    }

    componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => {
        if (prevState.index >= messages.length) {
          clearInterval(this.intervalId);
          return null;
        }
        return {
          displaymsgs: [...prevState.displaymsgs, messages[prevState.index]],
          index: prevState.index + 1,
        };
      });
    }, 3000);
  }

    componentWillUnmount() {
    clearInterval(this.intervalId);
  }
  render() {
    return (
      <div >
        {this.state.displaymsgs.map(item=>(
            <div key={item}>
                <p>Message : {item}</p>
            </div>
        ))}
      </div>
    );
  }
}

export default ChatSimulator