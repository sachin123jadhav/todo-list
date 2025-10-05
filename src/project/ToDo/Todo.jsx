import "./Todo.css";


export const Todo = () => {
  
  return (
    <section className="todo-container">
      <header>
        <h1>Todo List</h1>        
      </header>    

      <section className="myUnOrdList">
        <ul>
         <li></li>
        </ul>
      </section>
      <section>
        <button className="clear-btn">
          Clear all
        </button>
      </section>
    </section>
  );
};
