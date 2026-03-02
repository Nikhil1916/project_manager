import { useState } from "react";

const NewTask = ({handleAddTask, project}) => {
    const [tasks, setTasks] = useState("");
    const addTasks = () => {
        if(tasks.trim() !== "") {
            handleAddTask({
                id: Date.now(),
                title: tasks,
                projectId: project.id
            });
            setTasks("");
        }
    }
    return (
        <div className="flex">
            <input type="text" className="border p-2 flex-1" placeholder="Enter task title" value={tasks} onChange={(e)=>setTasks(e.target.value)} />
            <button className="bg-black text-white p-2 rounded ml-2" onClick={addTasks}>Add Task</button>
        </div>
    )
}

export default NewTask;