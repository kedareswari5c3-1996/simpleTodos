// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo} = props
  const {id, title} = todoDetails

  const onDelete = () => {
    deleteTodo(id)
  }
  return (
    <li className="todo-item">
      <p className="para">{title}</p>
      <button type="button" className="delete-icon" onClick={onDelete}>
        Delete
      </button>
    </li>
  )
}
export default TodoItem
