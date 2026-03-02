import Input from "./Input";
import NewTask from "./NewTask";
import Tasks from "./Tasks";

const ProjectDetail = ({ project, tasks = [],handleAddTask,handleDeleteTask,handleDeleteProject }) => {
  return (
    <div className="p-4 flex flex-1 flex-col  ml-20">
      <div className="flex gap-20"> 
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold">{project.title}</h2>
          <p className="text-gray-500">{project.description}</p>
        </div>
        <button className="bg-gray-400 text-white p-2 rounded" onClick={()=>handleDeleteProject(project.id)}>Delete Project</button>
      </div>
      <div>
        <h3 className="text-xl font-semibold mt-4">Tasks</h3>
        {tasks?.length > 0 ? <Tasks tasks={tasks} handleDeleteTask={handleDeleteTask} /> : <p>No tasks available.</p>}
        <NewTask handleAddTask={handleAddTask} project={project} />
      </div>
    </div>
  );
};

export default ProjectDetail;
