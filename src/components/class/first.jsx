import React from "react";
import GuessNumberGame from "./guessNumberGame";
class First extends React.Component{
    constructor(props){
        super(props);
        this.state ={
            isVisible:true
        }
    }

     toggleVisibility = () =>{
        this.setState((prev)=>({isVisible    : !prev.isVisible}))
    }

    render(){
        const {isVisible} = this.state;

        return (
            <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
                <button 
                onClick={this.toggleVisibility}
                style={{ marginBottom: '20px', padding: '8px 16px', cursor: 'pointer' }}
                     >{isVisible ? 'Hide Game' : 'Show Game'}
              </button>

              {isVisible ? <GuessNumberGame />:null}
            </div>
        )
    }
    
}
export default First;