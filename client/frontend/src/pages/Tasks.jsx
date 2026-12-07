import { useState } from "react";
import tasks from "../data/tasks";
import projects from "../data/projects";
import DashboardLayout from "../layouts/DashboardLayout";


const Tasks = () => { 

  const [taskList, setTaskList] = useState(tasks)
  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskProject, setTaskProject] = useState('')
  const [taskDueDate, setTaskDueDate] = useState('')
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [taskStatus, setTaskStatus] = useState('Pending')

  function addTask(event) {
    event.preventDefault();

    if(!taskTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      description: taskDescription,
      project: taskProject,
      status: taskStatus,
      dueDate: taskDueDate || 'Not set',
    };

    setTaskList([...taskList, newTask]);

    setTaskTitle('');
    setTaskDescription('');
    setTaskProject('');
    setTaskDueDate('');
    setTaskStatus('Pending')
  }

  function deleteTask(taskId) {
    const updatedTasks = taskList.filter((task) => task.id !== taskId);
    setTaskList(updatedTasks)
  }

  function startEditing(task) {
    setEditingTaskId(task.id)
    setTaskTitle(task.title)
    setTaskDescription(task.description)
    setTaskProject(task.project)
    setTaskDueDate(task.dueDate == 'Not set' ? '' : task.dueDate)
    setTaskStatus(task.status)
  }

  function saveChanges(event) {
    event.preventDefault();

    if(!taskTitle.trim()) return;

    const updatedTasks = taskList.map((task) => task.id === editingTaskId ? { ...task, title: taskTitle, description: taskDescription, project: taskProject, dueDate: taskDueDate || 'Not set', status: taskStatus } : task)

    setTaskList(updatedTasks);
    setEditingTaskId(null);
    setTaskTitle('');
    setTaskDescription('');
    setTaskProject('');
    setTaskDueDate('');
    setTaskStatus('Pending')
  }

  return (
    <DashboardLayout>
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-[#625e56]">The Register of Duties</p>
        <h1 className="headline mt-2 text-4xl font-bold">All Tasks</h1>
         <p className="mt-3 text-sm text-[#625e56]">A record of duties, assignments and matters requiring attention.</p>
      </section>

      <section className="mt-10 border border-[#aaa397] p-6">
        <h2 className="headline text-2xl font-bold">Record a New Duty</h2>
        <form onSubmit={editingTaskId !== null ? saveChanges : addTask} className="mt-5 space-y-4">
          <input type="text" placeholder="Task title" value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} className="w-full border border-[#aaa397] bg-transparent p-3 text-sm outline-none" />
          <textarea placeholder="Task description" value={taskDescription} onChange={(event) => setTaskDescription(event.target.value)} className="w-full border border-[#aaa397] bg-transparent p-3 rext-sm outline-none" rows="3"/>
          <select value={taskProject} onChange={(event) => setTaskProject(event.target.value)} className="w-full border border-[#aaa397] bg-transparent p-3 text-sm">
            <option value="">Select a project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.name}>{project.name}</option>
            ))}
          </select>
          <input type="date" value={taskDueDate} onChange={(event) => setTaskDueDate(event.target.value)} className="w-full border border-[#aaa397] bg-transparent p-3 text-sm outline-none" />
          <select value={taskStatus} onChange={(event) => setTaskStatus(event.target.value)} className="w-full border border-[#aaa397] bg-transparent p-3 text-sm">
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="on Hold">On Hold</option>
          </select>
          <button type="submit" className="bg-[#25231f] px-6 py-3 text-xs uppercase tracking-widest text-[#f5f1e8] hover:bg-[#49443b]">{editingTaskId !== null ? 'Save Changes' : 'Add to Register'}</button>
        </form>
      </section>

      <section>
        {taskList.map((task) => (
          <article key={task.id} className="border border-[#aaa397] p-5">
            <span className={`inline-block border border-[#aaa397] px-3 py-1 text-[10px] uppercase tracking-widest
               ${
                task.status === 'Completed' ? 'bg-[#dedfd2]' :
                task.status === 'On Hold' ? 'bg-[#e8d9ce]' :
                task.status === 'In Progress' ? 'bg-[#e5e0d1]' :
                                'bg-transparent'
               }`
               }>{task.status}</span>
            <h2 className="headline mt-3 text-xl font-bold">{task.title}</h2>
            <p className="mt-3 text-sm text-[#625e56]">{task.description}</p>
            <p className="mt-5 text-xs">Project: {task.project}</p>
            <p className="mt-2 text-xs">Due: {task.dueDate}</p>
            <button onClick={() => startEditing(task)} className="mt-5 mr-4 text-xs uppercase tracking-widest text-[#625e56] hover:underline">Edit Task</button>
            <button onClick={() => deleteTask(task.id)} className="mt-5 text-xs uppercase tracking-widest text-red-800 hover:underline">Remove Task</button>
          </article>
        ))}
      </section>
    </DashboardLayout>
  )
}

export default Tasks

                
               