const Tasks = ({tasks,handleDeleteTask}) => {
    return (
        <div>
            {
                tasks.map(task=>{
                    return (
                        <div key={task.id} className="p-2 bg-gray-200 rounded mb-2 flex justify-between items-center">
                            <h3 className="text-lg font-bold">{task.title}</h3>
                            <button className="bg-red-500 text-white p-1 rounded" onClick={()=>{
                                handleDeleteTask(task.id)
                            }}>Delete</button>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default Tasks