import DashboardLayout from "../layouts/DashboardLayout";


const DashBoard = () => {

  const statistics = [
    { label: 'Projects in Progress', value: '04' }, 
    { label: 'Matters Pending', value: '12' }, 
    { label: 'Tasks Completed', value: '28' }, 
    { label: 'Team Members', value: '06' }, 
  ];

  return (
    <DashboardLayout>
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-[#625e56]">The Front Page</p>
        <h1 className="headline mt-2 text-4xl font-bold">The Daily Brief</h1>
        <p className="mt-3 text-sm text-[#625e56]">A summary of the office's ongoing affairs.</p>
      </section>
      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statistics.map((item) =>(
          <article key={item.label} className="border border-[#aaa397] p-5">
            <p className="text-[10px] uppercase tracking-widest text-[#625e56]">{item.label}</p>
            <p className="headline mt-3 text-4xl font-bold">{item.value}</p>
          </article>
        ))}
      </section>
      <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <article className="border-t-2 border-[#25231f] pt-4">
          <p className="text-xs uppercase tracking-widest text-[#625e56]">Latest Dispatch</p>
          <h2 className="headline mt-2 text-2xl font-bold">Recent Activity</h2>
          <p className="mt-4 text-sm text-[#625e56]">No recent activity to report.</p>
        </article>
        <article className="border-t-2 border-[#25231f] pt-4">
          <p className="text-xs uppercase tracking-widest text-[#625e56]">The Appointments Column</p>
          <h2 className="headline mt-2 text-2xl font-bold">Upcoming Deadlines</h2>
          <p className="mt-4 text-sm text-[#625e56]">No upcoming deadlines recorded.</p>
        </article>
      </section>
    </DashboardLayout>
  )
}

export default DashBoard