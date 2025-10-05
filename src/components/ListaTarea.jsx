import ListGroup from "react-bootstrap/ListGroup";
import ItemTarea from "./ItemTarea";

const ListaTarea = ({ tareas, borrarTarea, editarTarea }) => {
  return (
    <ListGroup className="mt-5">
      {tareas.map((tarea, indice) => (
        <ItemTarea
          key={indice}
          tarea={tarea}
          borrarTarea={borrarTarea}
          editarTarea={() => editarTarea(tarea, indice)}
        />
      ))}
    </ListGroup>
  );
};

export default ListaTarea;
