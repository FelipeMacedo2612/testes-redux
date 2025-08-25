import styles from './styles/Menu.module.css';
import Button from './Button';

interface MenuProps {
  onAddTaskClick?: () => void;
}

export default function Menu(props: MenuProps) {
  return (
    <nav className={styles.menu}>
      <ul>
        <li className={styles.menuButton}>
          <Button onClick={props.onAddTaskClick} type="add">
            <span className="ml-2">Adicionar Tarefa</span>
          </Button>
        </li>

        <li className={styles.menuButton}>
          <Button type="mail">
            <span className="ml-2">Entrada</span>
          </Button>
        </li>

        <li className={styles.menuButton}>
          <Button type="today">
            <span className="ml-2">Hoje</span>
          </Button>
        </li>
      </ul>
    </nav>
  );
}
