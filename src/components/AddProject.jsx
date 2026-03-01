import { useRef } from "react";
import logo from "../assets/icons/no-projects.png";
import { addProject } from "../utils/projects.service";

const AddProject = ({ showAddProject, handleShowProject, cancelShowProject }) => {
    // showAddProject = true;
    const title = useRef("");
    const description = useRef("");
    const date = useRef("");
    if(!showAddProject) {
        return <AddProjectPlaceholder handleShowProject={handleShowProject} />
    }

    const addNewProject = () => {
        if(!title.current.value || !description.current.value || !date.current.value) {
            // alert("Please fill all the fields");
            return;
        }
        console.log({
            id: Date.now(),
            title: title.current.value,
            description: description.current.value,
            date: date.current.value
        });
        addProject({
            id: Date.now(),
            title: title.current.value,
            description: description.current.value,
            date: date.current.value
        });
        cancelShowProject();
    }


    return (
        <form className="flex flex-col items-center flex-1 mt-24 ">
            <div className="p-2 m-2 w-9/12 flex justify-end gap-2">
                <button onClick={cancelShowProject} className="p-2">
                    Cancel
                </button>
                <button type="submit" onClick={addNewProject} className="bg-black p-2 text-white rounded">
                    Add
                </button>
            </div>
            <div className="w-9/12">
                <div>
                    <label className="text-gray-500" htmlFor="title">Title</label>
                    <input required ref={title} type="text" placeholder="Title" name="title" className="border p-2 rounded w-full mt-2 bg-gray-300" />
                </div>
                <div className="mt-2">
                    <label className="text-gray-500" htmlFor="description">Description</label>
                    <textarea required ref={description} type="textarea" name="description" placeholder="Project Name" className="border p-2 rounded w-full mt-2 bg-gray-300" />
                </div>
                <div className="mt-2">
                    <label className="text-gray-500" htmlFor="description">Due Date</label>
                    <input required ref={date} type="date" name="date" placeholder="Project Name" className="border p-2 rounded w-full mt-2 bg-gray-300" />
                </div>
            </div>
        </form>
    )
};

const AddProjectPlaceholder = ({handleShowProject}) => {
  return (
    <div className="flex flex-1 flex-col items-center h-screen mt-24">
      <img src={logo} className="w-16 h-16" />
      <h1 className="p-1 text-2xl font-semibold">No Project Selected</h1>
      <p className="text-md p-1">
        Select a project or get started with a new one
      </p>
      <button
        className="bg-black text-gray-400 rounded p-2 mt-2"
        onClick={handleShowProject}
      >
        Create a new Project
      </button>
    </div>
  );
};

export default AddProject;
