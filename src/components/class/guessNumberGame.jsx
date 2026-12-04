import React from "react";

class GuessNumberGame extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      secretNumber: null,
      userGuess: "",
      message: "Enter number from 0 to 10",
      attempts: 0,
      isGuessed: false,
    };
  }

  generateRandomNumber = () => {
    return Math.floor(Math.random() * 10) + 1;
  };

  componentDidMount() {
    const initialNumber = this.generateRandomNumber();
    this.setState({ secretNumber: initialNumber });
    console.log("Mounted. Number: ", initialNumber);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.attempts != this.state.attempts && this.state.attempts > 0)
      console.log("Updated. Try number ", this.state.attempts);

    if (
      prevState.secretNumber !== this.state.secretNumber &&
      prevState.secretNumber !== null
    )
      console.log("New Game started. New Number: ", this.state.secretNumber);
  }

  componentWillUnmount() {
    console.log("Component is unmounted");
  }

  handleInputChange = (event) => {
    this.setState({ userGuess: event.target.value });
  };

  handleGuessSubmit = (event) => {
    event.preventDefault();
    const { userGuess, secretNumber, attempts } = this.state;
    const parsedGuess = parseInt(userGuess, 10);

    if (isNaN(parsedGuess) || parsedGuess < 1 || parsedGuess > 10) {
      this.setState({ message: "Please, enter number between 1 and 10." });
      return;
    }

    const nextAttempts = attempts + 1;
    if (parsedGuess < secretNumber) {
      this.setState({
        message: "Bigger",
        attempts: nextAttempts,
        userGuess: "",
      });
    } else if (parsedGuess > secretNumber) {
      this.setState({
        message: "Smaller",
        attempts: nextAttempts,
        userGuess: "",
      });
    } else {
      this.setState({
        message: "You guessed!",
        attempts: nextAttempts,
        isGuessed: true,
      });
    }
  };

  handleNewGame = () => {
    this.setState({
      secretNumber: this.generateRandomNumber(),
      userGuess: "",
      message: "New game!",
      attempts: 0,
      isGuessed: false,
    });
  };


  render(){
     const { userGuess, message, attempts, isGuessed } = this.state;

     return(
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h2>Game «Guess the number»</h2>
        <p><strong>Help:</strong> {message}</p>
        <p><strong>Tries:</strong> {attempts}</p>

        {!isGuessed? (
            <form onSubmit={this.handleGuessSubmit}>
            <input
              type="number"
              min="1"
              max="10"
              value={userGuess}
              onChange={this.handleInputChange}
              placeholder="1 - 10"
              style={{ padding: '6px', marginRight: '10px', width: '80px' }}
              required
            />
            <button type="submit" style={{ padding: '6px 12px', cursor: 'pointer' }}>
              Check
            </button>
          </form>
        ) : 
        (
          <button 
            onClick={this.handleNewGame} 
            style={{ padding: '8px 16px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
           New Game
          </button>
        )}
    </div>
     )

      
  }
}
export default GuessNumberGame;