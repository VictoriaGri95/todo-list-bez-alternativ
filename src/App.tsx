import s from './App.module.scss'
import {useState} from "react";

const tasks = [
  {
    id: 1,
    title: "Купить продукты на неделю",
    isDone: false,
    addedAt: "1 сентября",
    priority: 2,
  },
  {
    id: 2,
    title: "Полить цветы",
    isDone: true,
    addedAt: "2 сентября",
    priority: 0,
  },
  {
    id: 3,
    title: "Сходить на тренировку",
    isDone: false,
    addedAt: "3 сентября",
    priority: 1,
  },
  {
    id: 4,
    title: "Срочно отправить рабочий отчет",
    isDone: false,
    addedAt: "4 сентября",
    priority: 4,
  },
  {
    id: 5,
    title: "Заплатить за коммунальные услуги",
    isDone: false,
    addedAt: "3 сентября",
    priority: 3,
  },
]

const priorityClasses = [
  s.priority0,
  s.priority1,
  s.priority2,
  s.priority3,
  s.priority4,
]

function App() {
  const [selectedTaskId, setSelectedTaskId] = useState(null)
  
  
  return (
    <div className={s.root}>
      <button onClick={() => {setSelectedTaskId(null)}}>Сбросить выделение</button>
      <ul className={s.list}>
        {tasks.map(task => (
          <li
            className={`${s.listItem} ${priorityClasses[task.priority]} ${selectedTaskId === task.id ? s.selected : ""}`}
            key={task.id}
            onClick={() => {setSelectedTaskId(task.id)}}
          >
            <div className={s.itemName} >
              <span className={s.label}>Заголовок:</span>
              <span className={`${s.value} ${task.isDone ? s.isDone : ''}`}>
                {task.title}
              </span>
            </div>

            <div className={s.itemName}>
              <span className={s.label}>Статус:</span>
              <div className={s.checkboxWrapper}>
                <input
                  checked={task.isDone}
                  type="checkbox"
                  readOnly
                  className={s.checkbox}
                />
                <span className={s.statusText}>
                  {task.isDone ? 'Выполнено' : 'В работе'}
                </span>
              </div>
            </div>

            <div className={s.itemName}>
              <span className={s.label}>Дата создания:</span>
              <span className={s.value}>{task.addedAt}</span>
            </div>

            <div className={s.itemName}>
              <span className={s.label}>Приоритет:</span>
              <span className={s.priorityValue}>
                {task.priority}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App