import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import ProfileCard from './components/ProfileCard'
import ProgressCounter from './components/ProgressCounter'
import TaskList from './components/TaskList'

const initialTasks = [
  { id: 1, text: 'Crear el proyecto con Vite + React', done: true },
  { id: 2, text: 'Practicar componentes y props', done: true },
  { id: 3, text: 'Usar estado con useState', done: false },
  { id: 4, text: 'Renderizar una lista con map()', done: false },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)

  const completedTasks = tasks.filter((task) => task.done).length

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  return (
    <main className="app-shell">
      <Header />

      <section className="dashboard" aria-label="Resumen del proyecto">
        <ProfileCard
          name="Estudiante React"
          role="Frontend beginner"
          goal="Construir y desplegar mi primera mini aplicacion con React."
        />

        <ProgressCounter completed={completedTasks} total={tasks.length} />
      </section>

      <TaskList tasks={tasks} onToggleTask={toggleTask} />
    </main>
  )
}

export default App
