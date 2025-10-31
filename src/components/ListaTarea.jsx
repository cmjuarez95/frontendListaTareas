import ListGroup from "react-bootstrap/ListGroup";
import ItemTarea from "./ItemTarea";

const ListaTarea = ({ tareas, borrarTarea, editarTarea }) => {
  return (
    <ListGroup className="mt-5">
      {tareas.map((t) => (
        <ItemTarea
          key={t._id}
          tarea={t}
          borrarTarea={borrarTarea}
          editarTarea={editarTarea}
        />
      ))}
    </ListGroup>
  );
};

export default ListaTarea;