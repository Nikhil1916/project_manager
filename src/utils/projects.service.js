export const addProject = (project) => {
    const projects=  JSON.parse(localStorage.getItem('projects')) || [];
    projects.push(project);
    localStorage.setItem('projects', JSON.stringify(projects));
}


export const getProjects = () => {
    return JSON.parse(localStorage.getItem('projects')) || [];
}

export const getProjectById = (id) => {
    const projects = JSON.parse(localStorage.getItem('projects')) || [];
    return projects.find(project => project.id === id);
}