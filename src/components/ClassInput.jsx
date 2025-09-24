/* eslint-disable react/destructuring-assignment */
import React, { Component } from 'react';
import Count from './Count';

class ClassInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: [{id: crypto.randomUUID(), text:'Just some demo tasks', isEditing: false}, {id: crypto.randomUUID(), text: 'As an example', isEditing: false}],
      inputVal: '',
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleResubmit = this.handleResubmit.bind(this);
    this.toggleEditing = this.toggleEditing.bind(this);
  }

  handleInputChange(e) {
    this.setState((state) => ({
      ...state,
      inputVal: e.target.value,
    }));
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState((state) => ({
      todos: state.todos.concat({id: crypto.randomUUID(), text: state.inputVal}),
      inputVal: '',
    }));
  }

  handleDelete(id){
    this.setState((state)=> ({
        todos: (state.todos.filter((todo) => todo.id !== id))
    }));
  }

    handleResubmit(event, id){
        this.setState(state => ({
            todos: state.todos.map(todo =>
            todo.id === id
                ? { ...todo, text: event.target.value}
                : todo
            ),  
        }));
    };

    toggleEditing(id){
        this.setState(state => ({
            todos: this.state.todos.map(todo =>
            todo.id === id
                ? { ...todo, isEditing: !todo.isEditing}
                : todo
            )
        }));
    }
  

  render() {
    return (
      <section>
        {/* eslint-disable-next-line react/prop-types */}
        <h3>{this.props.name}</h3>
        <Count count={this.state.todos.length}/>
        {/* The input field to enter To-Do's */}
        <form onSubmit={this.handleSubmit}>
          {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>
        <h4>All the tasks!</h4>
        {/* The list of all the To-Do's, displayed */}
        <ul>
          {this.state.todos.map((todo) => (
            todo.isEditing ? (
                <li key={todo.id}>
                    <input type="text" value={todo.text} onChange={(e) => this.handleResubmit(e, todo.id)}/>
                    <button onClick={()=> this.toggleEditing(todo.id)}>Resubmit</button>
                </li>
            ) :
            (<li key={todo.id}>
                {todo.text}
                <button onClick={()=> this.handleDelete(todo.id)}>Delete</button>
                <button onClick={() => this.toggleEditing(todo.id)}>Edit</button>
            </li>)
          ))}
        </ul>
      </section>
    );
  }
}

export default ClassInput;
