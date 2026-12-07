function MemberList({
    
    members,
    openUpdateMemberForm,
    deleteMember

}){
    
    return(

        <div className="max-w-7xl mx-auto px-6 py-8 text-[#293C32]">
            <h2 className="text-3xl font-bold text-[#18382B] mb-8">
                All Members
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">

                {members.map(member=>(
                    <div
                    key={member.id}
                    className="w-full rounded-2xl border border-[#9DAFA2] p-5 bg-[#F1F4F0] shadow-[0_8px_22px_rgba(24,56,43,0.09)] hover:bg-[#E7F0E8] hover:shadow-[0_14px_28px_rgba(24,56,43,0.16)] transition flex flex-col"
                    >
                        <p>Member ID: {member.id}</p>
                        <p>Student Name: {member.studentName}</p>
                        <p>Roll No: {member.rollNo}</p>
                        <p>Branch: {member.branch}</p>
                        <p>Phone: {member.phone}</p>
                        <p>Email: {member.email}</p>


                        <div className="flex flex-wrap gap-3 mt-auto pt-4">

              <button
                onClick={() => openUpdateMemberForm(member)}
                className="px-4 py-2 rounded-lg border border-[#9B4A12] bg-[#BC5B16] text-white font-semibold hover:bg-[#98470F] transition shadow-sm"
              >
                Update
              </button>

              <button
                onClick={() => deleteMember(member.id)}
                className="px-4 py-2 rounded-lg border border-[#84221D] bg-[#A62F27] text-white font-semibold hover:bg-[#84221D] transition shadow-sm"
              >
                Delete
              </button>
             

            </div>


                    </div>
                ))}
            </div>

            
        </div>

    )
}

export default MemberList