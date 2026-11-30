import { Draggable } from "@hello-pangea/dnd";

export default function TaskCard({ task, index, moveTask, deleteTask, openEditModal }) {

  return(
    <Draggable draggableId={String(task.id)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`taskCard ${snapshot.isDragging ? "dragging" : ""}`}
        >

        <p onClick={() => openEditModal(task)}
            style={{ cursor: "pointer" }}
            >
            {task.title}
        </p>

        <div className="taskActions">
          <button
            className="taskButton"
            onClick={() => moveTask(task.id, "back")}
            aria-label="Move task back"
            title="Move back"
          >
            ◀
          </button>

          <button
            className="taskButton"
            onClick={() => moveTask(task.id, "forward")}
            aria-label="Move task forward"
            title="Move forward"
          >
            ▶
          </button>

          <button
            className="taskButton delete"
            onClick={() => deleteTask(task.id)}
            aria-label="Delete task"
            title="Delete"
          >
            🗑
          </button>
        </div>

        </div>
      )}
    </Draggable>
  )
}
