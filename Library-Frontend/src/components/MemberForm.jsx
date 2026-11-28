function MemberForm({
    updateMember,
    updateStudentName,
    setUpdateStudentName,
    updateRollNo,
    setUpdateRollNo,
    updateBranch,
    setUpdateBranch,
    updatePhone,
    setUpdatePhone,
    updateEmail,
    setUpdateEmail
}) {
    return (
        <div className="flex flex-col items-center gap-3 mt-8">
            <h2>Update Member</h2>

            <input
                type="text"
                placeholder="Enter student name"
                value={updateStudentName}
                onChange={(event) => setUpdateStudentName(event.target.value)}
                className="border border-black p-2 bg-white rounded"
            />
            <input
                type="text"
                placeholder="Enter student roll no"
                value={updateRollNo}
                onChange={(event) => setUpdateRollNo(event.target.value)}
                className="border border-black p-2 bg-white rounded"
            />
            <input
                type="text"
                placeholder="Enter student branch"
                value={updateBranch}
                onChange={(event) => setUpdateBranch(event.target.value)}
                className="border border-black p-2 bg-white rounded"
            />
            <input
                type="text"
                placeholder="Enter student phone"
                value={updatePhone}
                onChange={(event) => setUpdatePhone(event.target.value)}
                className="border border-black p-2 bg-white rounded"
            />
            <input
                type="text"
                placeholder="Enter student email"
                value={updateEmail}
                onChange={(event) => setUpdateEmail(event.target.value)}
                className="border border-black p-2 bg-white rounded"
            />
            <button
                onClick={updateMember}
                className="border border-black px-4 py-2 rounded bg-blue-400"
            >
                Update Member
            </button>
        </div>
    );
}

export default MemberForm;
