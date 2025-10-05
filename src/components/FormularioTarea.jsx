import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import ListaTarea from "./ListaTarea";
import { useForm } from "react-hook-form";
import { useState } from "react";

const FormularioTarea = () => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [tareas, setTareas] = useState([]); // sin localStorage
  const [modoEdicion, setModoEdicion] = useState(false);
  const [indiceEdicion, setIndiceEdicion] = useState(null);

  const onSubmit = (data) => {
    if (modoEdicion) {
      // actualizar tarea existente
      const nuevasTareas = [...tareas];
      nuevasTareas[indiceEdicion] = data.tarea;
      setTareas(nuevasTareas);
      setModoEdicion(false);
      setIndiceEdicion(null);
    } else {
      // agregar nueva tarea
      setTareas([...tareas, data.tarea]);
    }

    reset();
  };

  const borrarTarea = (nombreTarea) => {
    const tareasFiltradas = tareas.filter((t) => t !== nombreTarea);
    setTareas(tareasFiltradas);
  };

  const editarTarea = (nombreTarea, index) => {
    setModoEdicion(true);
    setIndiceEdicion(index);
    setValue("tarea", nombreTarea); // carga la tarea en el input
  };

  return (
    <section>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3 d-flex justify-content-between">
          <Form.Control
            type="text"
            placeholder="Ingresa una tarea"
            {...register("tarea", {
              required: "La tarea es un dato obligatorio",
              minLength: {
                value: 2,
                message: "Debe tener al menos 2 caracteres",
              },
              maxLength: {
                value: 50,
                message: "Debe tener como máximo 50 caracteres",
              },
            })}
          />
          <Button variant={modoEdicion ? "success" : "primary"} type="submit">
            {modoEdicion ? "💾" : "➕"}
          </Button>
        </Form.Group>
        <Form.Text className="text-danger">{errors.tarea?.message}</Form.Text>
      </Form>

      <ListaTarea
        tareas={tareas}
        borrarTarea={borrarTarea}
        editarTarea={editarTarea}
      />
    </section>
  );
};

export default FormularioTarea;
