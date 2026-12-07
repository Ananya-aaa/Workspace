import { useState } from 'react';
import team from '../data/team';
import DashboardLayout from '../layouts/DashboardLayout';

function Team() {
  const [teamList, setTeamList] = useState(team);
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberRole, setMemberRole] = useState('Member');
  const [editingMemberId, setEditingMemberId] = useState(null);

  function addMember(event) {
    event.preventDefault();

    if (!memberName.trim() || !memberEmail.trim()) return;

    const newMember = {
      id: Date.now(),
      name: memberName,
      email: memberEmail,
      role: memberRole,
    };

    setTeamList([...teamList, newMember]);

    setMemberName('');
    setMemberEmail('');
    setMemberRole('Member');
  }

  function deleteMember(memberId) {
    const updatedTeam = teamList.filter(
      (member) => member.id !== memberId
    );

    setTeamList(updatedTeam);
  }

  function startEditing(member) {
    setEditingMemberId(member.id);
    setMemberName(member.name);
    setMemberEmail(member.email);
    setMemberRole(member.role);
  }

  function saveChanges(event) {
    event.preventDefault();

    if (!memberName.trim() || !memberEmail.trim()) return;

    const updatedTeam = teamList.map((member) =>
      member.id === editingMemberId
        ? {
            ...member,
            name: memberName,
            email: memberEmail,
            role: memberRole,
          }
        : member
    );

    setTeamList(updatedTeam);
    setEditingMemberId(null);
    setMemberName('');
    setMemberEmail('');
    setMemberRole('Member');
  }

  return (
    <DashboardLayout>
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-[#625e56]">
          The Editorial Board
        </p>

        <h1 className="headline mt-2 text-4xl font-bold">
          Our Team
        </h1>

        <p className="mt-3 text-sm text-[#625e56]">
          A register of the individuals conducting the affairs of this office.
        </p>
      </section>

      <section className="mt-10 border border-[#aaa397] p-6">
        <h2 className="headline text-2xl font-bold">
          Register a New Member
        </h2>

        <form
          onSubmit={editingMemberId !== null ? saveChanges : addMember}
          className="mt-5 space-y-4"
        >
          <input
            type="text"
            placeholder="Full name"
            value={memberName}
            onChange={(event) => setMemberName(event.target.value)}
            className="w-full border border-[#aaa397] bg-transparent p-3 text-sm outline-none"
          />

          <input
            type="email"
            placeholder="Email address"
            value={memberEmail}
            onChange={(event) => setMemberEmail(event.target.value)}
            className="w-full border border-[#aaa397] bg-transparent p-3 text-sm outline-none"
          />

          <select
            value={memberRole}
            onChange={(event) => setMemberRole(event.target.value)}
            className="w-full border border-[#aaa397] bg-transparent p-3 text-sm"
          >
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Member">Member</option>
          </select>

          <button
            type="submit"
            className="bg-[#25231f] px-6 py-3 text-xs uppercase tracking-widest text-[#f5f1e8] hover:bg-[#49443b]"
          >
            {editingMemberId !== null ? 'Save Changes' : 'Add to Register'}
          </button>
        </form>
      </section>

      <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {teamList.map((member) => (
          <article
            key={member.id}
            className="border border-[#aaa397] p-5"
          >
            <span
              className={`inline-block border border-[#aaa397] px-3 py-1 text-[10px] uppercase tracking-widest ${
                member.role === 'Admin'
                  ? 'bg-[#dedfd2]'
                  : member.role === 'Manager'
                  ? 'bg-[#e5e0d1]'
                  : 'bg-transparent'
              }`}
            >
              {member.role}
            </span>

            <h2 className="headline mt-3 text-xl font-bold">
              {member.name}
            </h2>

            <p className="mt-3 break-all text-sm text-[#625e56]">
              {member.email}
            </p>

            <button
              onClick={() => startEditing(member)}
              className="mt-5 mr-4 text-xs uppercase tracking-widest text-[#625e56] hover:underline"
            >
              Edit Member
            </button>

            <button
              onClick={() => deleteMember(member.id)}
              className="mt-5 text-xs uppercase tracking-widest text-red-800 hover:underline"
            >
              Remove Member
            </button>
          </article>
        ))}
      </section>
    </DashboardLayout>
  );
}

export default Team;