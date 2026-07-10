function TaskList({ tasks, onToggleTask }) {
  return (
    <section className="task-section">
      <div>
        <p className="label">Lista dinamica con map()</p>
        <h2>Checklist de aprendizaje</h2>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggleTask(task.id)}
              />
              <span>{task.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TaskList
