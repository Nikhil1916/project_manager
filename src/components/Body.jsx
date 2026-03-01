import { useState } from "react";
import AddProject from "./AddProject";
import Sidebar from "./Sidebar";

const Body = () => {
    const [showAddProject, setShowAddProject] = useState(false);
    const handleShowProject = () => {
        setShowAddProject(true);
    }

    const cancelShowProject = () => {
        setShowAddProject(false);
    }

    return (
        <div className="flex h-screen">
            {/* sidebar */}
            <Sidebar className="w-64"/>

            {/* main content area */}
            <AddProject showAddProject={showAddProject} handleShowProject={handleShowProject} cancelShowProject={cancelShowProject} />
        </div>
    )
}

export default Body;