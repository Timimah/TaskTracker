import { CheckCircle2, Circle, Edit2, Trash2 } from "lucide-react";
import useTaskStore from "../store/taskStore";

const TaskCard = ({ task, onEdit }) => {
  const { toggleTaskCompletion, deleteTask } = useTaskStore();

  const handleToggle = async () => {
    await toggleTaskCompletion(task.id);
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(task.id);
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className="mt-1 text-gray-400 hover:text-primary-600 transition"
        >
          {task.is_completed ? (
            <CheckCircle2 className="w-6 h-6 text-success-500" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-medium ${
              task.is_completed ? "line-through text-gray-500" : "text-gray-900"
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`mt-1 text-sm ${
                task.is_completed ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {task.description}
            </p>
          )}
          <div className="mt-2 flex items-center space-x-4">
            <span className="text-xs text-gray-500">
              Created {new Date(task.created_at).toLocaleDateString()}
            </span>
            {task.is_completed && (
              <span className="badge badge-success">Completed</span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-gray-400 hover:text-primary-600 transition"
            title="Edit task"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-gray-400 hover:text-red-600 transition"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
