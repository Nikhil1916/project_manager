import { useState } from "react";
import AddProject from "./AddProject";
import Sidebar from "./Sidebar";
import ProjectDetail from "./ProjectDetail";

const Body = () => {
    const [showProjectDetails, setShowProjectDetails] = useState(false);
    const [showAddProject, setShowAddProject] = useState({
        isAddition: false,
        projects: [
            {
                id:1,
                title: "Project 1",
                description: "This is the description for project 1",
                date: "2024-06-01",
              
            },
            {
                id:2,
                title: "Project 2",
                description: "This is the description for project 2",
                date: "2024-06-02",
            }
        ],
        selectedId: null,
        tasks: []
    });
    const handleShowProject = () => {
        setShowAddProject(prev => ({...prev, isAddition: true}));
    }

    const handleAddProject = (project) => {
        setShowAddProject(prev=>({...prev, projects: [ ...prev.projects, project], isAddition: false}));
    }

    const cancelShowProject = () => {
        setShowAddProject(prev => ({...prev, isAddition: false}));
    }

    const handleProjectSelect = (e) => {
        setShowAddProject(prev=>{
            return {
                ...prev,
                selectedId: e
            }
        });
    }

    const handleAddTask = (task) => {
        setShowAddProject(prev=>{
            return {
                ...prev,
                tasks: [...prev.tasks, task]
            }
        })
    }

    const handleDeleteTask = (taskId) => {
        setShowAddProject(prev=>{
            return {
                ...prev,
                tasks: prev.tasks.filter(task=>task.id !== taskId)
            }
        })
    }

    const handleDeleteProject = (projectId) => {
        setShowAddProject(prev=>{
            return {
                ...prev,
                projects: prev.projects.filter(project=>project.id !== projectId),
                selectedId: prev.selectedId === projectId ? null : prev.selectedId,
                tasks: prev.tasks.filter(task=>task.projectId !== projectId)
            }
        })
    }

    return (
        <div className="flex h-screen">
            {/* sidebar */}
            <Sidebar className="w-64" showAddProject={showAddProject} handleProjectSelect={handleProjectSelect} />

            {/* main content area */}
            {
                showAddProject?.selectedId ? <ProjectDetail project={showAddProject.projects.find(p => p.id === showAddProject.selectedId)} handleAddTask={handleAddTask} tasks={showAddProject.tasks.filter(_=>_.projectId==showAddProject.selectedId)} handleDeleteTask={handleDeleteTask} handleDeleteProject={handleDeleteProject} /> :  <AddProject showAddProject={showAddProject} handleShowProject={handleShowProject} handleAddProject={handleAddProject} cancelShowProject={cancelShowProject} />
            }
        </div>
    )
}

export default Body;