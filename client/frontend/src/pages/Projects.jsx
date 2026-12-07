import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getProjects } from "../projectService";

const Projects = () => {

  const [projectList, setProjectList] = useState([])
  const [projectName, setProjectName] = useState('')
  const [description, setDescription] = useState('')
  const [editingProjectId, setEditingProjectId] = useState(null)
  const [projectStatus, setProjectStatus] = useState('Planning')

   useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjectList(data.projects);
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };
   }, []);
   

  function addProject(event) {
    event.preventDefault();

    if(!projectName.trim()) return;

    const newProject = {
      id: Date.now(),
      name: projectName,
      description: description,
      status: projectStatus,
    };
    
    setProjectList([...projectList, newProject]);

    setProjectName('');
    setDescription('');
  }

  function deleteProject(projectId) {
    setProjectList(projectList.filter((project) => project.id !== projectId))
  }

  function startEditing(project) {
    setEditingProjectId(project.id);
    setProjectName(project.name);
    setDescription(project.description);
    setProjectStatus(project.status)
  }

  function saveChanges(event) {
    event.preventDefault();

    const updatedProjects = projectList.map((project) => project.id === editingProjectId ?{ 
      ...project,
      name: projectName,
      description: description,
      status: projectStatus,
    }: project);

    setProjectList(updatedProjects);
    setEditingProjectId(null);
    setProjectName('');
    setDescription('');
  };

  return (
    <DashboardLayout>
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-[#625e56]">The Projects Register</p>
        <h1 className="headline mt-2 text-4xl font-bold">All Projects</h1>
        <p className="mt-3 text-sm text-[#625e56]">A record of every undertaking currently in progress.</p>
      </section>

      <section className="mt-10 border border-[#aaa397] p-6">
        <h2 className="headline text-2xl font-bold">Register a New Project</h2>
        <form onSubmit={editingProjectId !== null ? saveChanges : addProject} className="mt-5 space-y-4">
          <input className="w-full border border-[#aaa397] bg-transparent p-3 text-sm outline-none" type="text" placeholder="Project name" value={projectName} onChange={(event) => setProjectName(event.target.value)} />
          <textarea placeholder="Project description" value={description} onChange={(event) => setDescription(event.target.value)} className="w-full border border-[#aaa397] bg-transparent p-3 text-sm outline-none" rows="3"/>
          <select value={projectStatus} onChange={(event) => setProjectStatus(event.target.value)} className="w-full border border-[#aaa397] bg-transparent p-3 text-sm">
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>
          <button className="bg-[#25231f] px-6 py-3 text-xs uppercase tracking-widest text-[#f5f1e8] hover:bg-[#49443b]" type="submit">{editingProjectId !== null ? 'Save Changes' : 'Add to Register'}</button>
        </form>
      </section>

      <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"> 
        {projectList.map((project) => (
        <article key={project.id} className="border border-[#aaa397] p-5">
          <span className={`inline-block border border-[#aaa397] px-3 py-1 text-[10px] uppercase tracking-widest
            ${
            project.status === 'Completed' ? 'bg-[#dedfd2]' :
            project.status === 'On Hold' ? 'bg-[#e8d9ce]' :
            project.status === 'In Progress' ? 'bg-[#e5e0d1]' :
            'bg-transparent'
            }`
            }>{project.status}</span>
          <h2 className="headline mt-3 text-xl font-bold">{project.name}</h2>
          <p className="mt-3 text-sm text-[#625e56]">{project.description}</p>
          <button onClick={() => startEditing(project)} className="mt-5 mr-4 text-xs uppercase tracking-widest text-[#625e56] hover:underline">Edit Project</button>
          <button onClick={() => deleteProject(project.id)} className="mt-5 text-xs uppercase tracking-widest text-red-800 hover:underline">Remove Project</button>
        </article>
      ))}
      </section>
    </DashboardLayout>
  )
}

export default Projects
