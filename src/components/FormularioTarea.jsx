import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import ListaTarea from "./ListaTarea";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { crearTarea, editarTarea, listarTareas, borrarTarea as borrarTareaAPI } from "../helpers/queries";

const FormularioTarea = () => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [tareas, setTareas] = useState([]);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [tareaEditando, setTareaEditando] = useState(null);

  useEffect(() => {
    obtenerTareas();
  }, []);

  const obtenerTareas = async () => {
    const data = await listarTareas();
    if (data) setTareas(data);
  };

  const onSubmit = async (data) => {
    if (modoEdicion && tareaEditando) {
      const respuesta = await editarTarea(tareaEditando._id, data);
      if (respuesta) {
        await obtenerTareas(); // 🔄 vuelve a listar tras editar
        setModoEdicion(false);
        setTareaEditando(null);
      }
    } else {
      const respuesta = await crearTarea(data);
      if (respuesta) {
        await obtenerTareas(); // 🔄 vuelve a listar tras crear
      }
    }
    reset();
  };

  const borrarTarea = async (idTarea) => {
  const respuesta = await borrarTareaAPI(idTarea);
  if (respuesta) {
    await obtenerTareas(); // 🔄 vuelve a listar desde la base de datos
  }
};

  const iniciarEdicion = (tarea) => {
    setModoEdicion(true);
    setTareaEditando(tarea);
    setValue("tarea", tarea.tarea);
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
        editarTarea={iniciarEdicion}
      />
    </section>
  );
};

export default FormularioTarea;