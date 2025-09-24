import { Component } from "react";

class Count extends Component{
    constructor(props){
        super(props);
    }

    render(){
        return(
            <div className="count">
                Number of todos: {this.props.count}
            </div>
        )
    }
}

export default Count;