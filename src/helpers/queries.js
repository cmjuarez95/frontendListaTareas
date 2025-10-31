const tareasBackend = import.meta.env.VITE_API_TAREAS;

export const listarTareas = async () => {
  try {
    const respuesta = await fetch(tareasBackend);
    const data = await respuesta.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const crearTarea = async (tarea) => {
  try {
    const respuesta = await fetch(tareasBackend, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tarea),
    });
    const data = await respuesta.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const editarTarea = async (id, tarea) => {
  try {
    const respuesta = await fetch(`${tareasBackend}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tarea),
    });
    const data = await respuesta.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const borrarTarea = async (id) => {
  try {
    const respuesta = await fetch(`${tareasBackend}/${id}`, {
      method: "DELETE",
    });
    const data = await respuesta.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};