import"../styles/jobs.css";
function Jobs(){
    const jobs=[
        {role:"java developer", location:"bangalore"},
        {role:"frontend developer", location:"chennai"},
        {role:"backend developer", location:"hyderabad"}
    ];
    return (
        <div>
            <h2>available jobs</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>Role</th>
                        <th>Location</th>
                    </tr>
                </thead>
                <tbody>
                    {jobs.map((job,index)=>(
                        <tr key={index}>
                            <td>{job.role}</td>
                            <tb>{job.location}</tb>
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
    );
    
}
export default Jobs;