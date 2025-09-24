import React, { useState } from 'react';
import Count from './Count'

// eslint-disable-next-line react/function-component-definition, react/prop-types
const FunctionalInput = ({ name }) => {
  /*
    We declare two state variables and their setters,
    one to store the To-Do's
    and the other to store the value of the input field
  */
  const [todos, setTodos] = useState([{id: crypto.randomUUID(), text:'Just some demo tasks', isEditing: false}, {id: crypto.randomUUID(), text: 'As an example', isEditing: false}]);
  const [inputVal, setInputVal] = useState('');

  const handleInputChange = (e) => {
    setInputVal(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodos((todo) => [...todo, {id: crypto.randomUUID(),text: inputVal}]);
    setInputVal('');
  };

  const handleDelete = (id) =>{
    setTodos((prevTodos => prevTodos.filter((todo) => todo.id !== id)));
  }

    const handleResubmit = (event, id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
            todo.id === id
                ? { ...todo, text: event.target.value}
                : todo
            )
        );
    };

    const toggleEditing = (id) =>{
        setTodos(prevTodos =>
            prevTodos.map(todo =>
            todo.id === id
                ? { ...todo, isEditing: !todo.isEditing}
                : todo
            )
        );
    }

  return (
    <section>
      <h3>{name}</h3>
      <Count count={todos.length}/>
      {/* The input field to enter To-Do's */}
      <form onSubmit={handleSubmit}>
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
        <label htmlFor="task-entry">Enter a task: </label>
        <input
          type="text"
          name="task-entry"
          value={inputVal}
          onChange={handleInputChange}
        />
        <button type="submit">Submit</button>
      </form>
      <h4>All the tasks!</h4>
      {/* The list of all the To-Do's, displayed */}
      <ul>
        {todos.map((todo) => {
          return (
            todo.isEditing ?
            (
                <li key={todo.id}>
                    <input type="text" value={todo.text} onChange={(e) => handleResubmit(e, todo.id)}/>
                    <button onClick={()=> toggleEditing(todo.id)}>Resubmit</button>
                </li>
            )
            : (<li key={todo.id}>
                {todo.text}
                <button onClick={() => handleDelete(todo.id)}>Delete</button>
                <button onClick={() => toggleEditing(todo.id)}>Edit</button>
            </li>)
            
          )})}
      </ul>
    </section>
  );
};

export default FunctionalInput;
