import {useState} from 'react'

import styles from "./Todolist.module.css"

const Todolist = () => {

    const [task, setTask] = useState("")

    const [tasks, setTasks] = useState([])

    const addTask = () => {
        if(task.trim() === "") return;
        setTasks([...tasks, task])
        setTask("")

        console.log("Task adicionada!")
        console.log("Tasks adicionadas:", {tasks})
    }

    const removeTask = (removeIndex) => {
        const newTasks = tasks.filter((taskItem, index) => index != removeIndex)

        setTasks(newTasks)
        console.log("Task removida!")
        console.log("Tasks removidas:", {tasks})
    }

  return (
    <div className={styles.container}>
        <h2 className={styles.title}>Lista de Tarefas</h2>
        <div className={styles.inputContainer}>
            <input 
                type="text" 
                placeholder='Adicione uma tarefa'
                className={styles.input}
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />
            <button onClick={addTask} className={styles.button}>Adicionar</button>
        </div>
        <ul className={styles.taskList}>
            {tasks.map((taskItem, index) => (
                <div key={index} className={styles.taskListLi}>
                    <li className={styles.taskItem}>{taskItem}</li>
                    <button onClick={() => removeTask(index)} className={styles.removeTask}>X</button>
                </div>
                
            ))}
        </ul>
    </div>
  )
}

export default Todolist