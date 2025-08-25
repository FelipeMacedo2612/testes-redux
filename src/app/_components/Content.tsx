import { useDispatch, useSelector } from "react-redux";
import { Rootstate } from "../_redux/root-reducer";
import style from './styles/Content.module.css'
import {IconCheck, IconClock, IconArrow, IconPlus} from './Icon'
import {showEdit} from "../_redux/slices/EditOuTask"

export default function Content() {
  const dispatch = useDispatch()
  const tasks = useSelector((state: Rootstate) => state.tasks)

  
  function renderIndex() {
    // Exibe os títulos (agora múltiplos títulos)
    const titles = [...new Set(tasks.map(t => t.title))];  // Cria um conjunto de títulos únicos
    return (
      <div className={style.title}>
        {titles.map((title, index) => (
          <div key={index}>
            <span className="font-bold text-lg">{title}</span>
            {renderTasks(title)}  {/* Para cada título, renderiza as tarefas associadas */}
          </div>
        ))}
      </div>
    );
  }

  function renderTasks(title: string) {
    const filteredTasks = tasks.filter(task => task.title === title);
    
    return (
      <ul>
        {filteredTasks.map((t) => (
          <li className={style.taskList} key={t.id}>
            <span className="font-semibold flex">
              <button className="mr-6">
                {IconCheck}
              </button>{t.name}
            </span>
            <div className={`flex items-center`}>
              <span className={style.arrow}>{IconArrow}</span>
              <span className={style.hour}>{t.hour}</span>
              <span className={style.clock}>{IconClock}</span>
            </div>
          </li>
        ))}
        <button
          onClick={() => dispatch(showEdit())}
          className="mt-2 text-gray-500 flex">
          <span className="text-orange-600 mr-3">{IconPlus}</span>
          Adicionar Tarefa
        </button>
      </ul>
    );
  }



    return (
      <div style={{ padding: '20px' }}>
        <h1>Minha Lista de Tarefas</h1>
        <p>Este é o conteúdo principal da página. Você pode adicionar mais seções e informações aqui.</p>
        {renderIndex()}
      </div>
    );
  }
  