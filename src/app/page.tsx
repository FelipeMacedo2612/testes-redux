'use client'

import Menu from './_components/Menu';
import Content from './_components/Content';
import styles from '../styles/Layout.module.css';
import { useDispatch, useSelector } from 'react-redux';
import AddTasks from './_components/AddTasks';
import { Rootstate } from './_redux/root-reducer';
import {showEdit, showTask} from './_redux/slices/EditOuTask'

export default function Home() {

  const dispatch = useDispatch()

  const {editVisible} = useSelector((state: Rootstate) => state.editOrTask)


  return (
      <div className={styles.container}>
        <Menu onAddTaskClick={() => dispatch(showEdit())}/>
        <div className={styles.content}>
          {editVisible ? <AddTasks cancel={() => dispatch(showTask())} /> : <Content />}
        </div>
      </div>
  );
}
