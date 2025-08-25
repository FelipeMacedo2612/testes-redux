import { useState } from "react"
import { useDispatch } from "react-redux"
import { setNewTasks } from '../_redux/slices/tasks'
import { showTask } from '../_redux/slices/EditOuTask'
import {setTitle} from '../_redux/slices/Title'


interface PropsAdd {
    cancel?: () => void
}

export default function AddTasks(props: PropsAdd) {

    const dispatch = useDispatch()


    const [name, setName] = useState('')
    const [hour, setHour] = useState('')
    const [localTitle, setLocalTitle] = useState('')

    function addNewTask() {
        const newTask = { name, hour, title: localTitle }
        dispatch(setNewTasks(newTask))
        dispatch(showTask())
        setName('')
        setHour('')
    }

    function handleTitleChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const selectedTitle = e.target.value
        setLocalTitle(selectedTitle)
        dispatch(setTitle(selectedTitle))
    }

    function renderForm() {
        return (
            <div>
                <h1>Minha Nova Tarefa</h1>
                <p>Insira a tarefa e horário que ela deverá ser realizada</p>

                <div className="input-group mb-3">
                    <div className="input-group-prepend">
                        <span className="input-group-text" id="inputGroup-sizing-default">Tarefa</span>
                    </div>
                    <input
                        onChange={(e) => setName(e.target.value)}
                        type="text"
                        className="form-control" />
                </div>
                <div className="input-group mb-3">
                    <div className="input-group-prepend">
                        <span className="input-group-text" id="inputGroup-sizing-default">Hora</span>
                    </div>
                    <input
                        onChange={(e) => setHour(e.target.value)}
                        type="text"
                        className="form-control" />
                </div>
                <div className="input-group mb-3">

                    <div className="input-group-prepend">
                        <button 
                        className="btn btn-outline-secondary mr-3" 
                        type="button">Selecione o Tipo de Tarefa</button>
                    </div>

                    <select 
                    onChange={handleTitleChange}
                    value={localTitle}
                    className={`custom-select border-[1px] border-black rounded pl-2`} id="inputGroupSelect03" aria-label="Exemplo de select com botão addon">
                        <option value="" >Escolher...</option>
                        <option value="Trabalho">Trabalho</option>
                        <option value="Treino">Treino</option>
                        <option value="Estudo">Estudo</option>
                    </select>
                </div>

                <button
                    onClick={addNewTask}
                    type="button"
                    className="btn btn-primary mr-3">Adicionar</button>
                <button
                    onClick={props.cancel}
                    type="button"
                    className="btn btn-secondary">Cancelar</button>
            </div>
        )
    }

    return (
        <div>
            {renderForm()}
        </div>
    )
}