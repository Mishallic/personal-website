// A short overview in the desktop's top-right corner, behind the windows: name, experience, a few
// projects (each opens its README) and interests. The full story lives in `about`.

const PROJECTS = [
    ['switchboard', 'multi-agent orchestration over MCP, severity-gated approvals'],
    ['rncrn8', 'multi-persona LLM review with per-persona memory and calibration'],
    ['piece-of-mind', 'SAM 3.1 segmentation removes the painter; hash-verified frames'],
    ['formhand', 'browser extension: field matching, LLM fill, MCP server'],
    ['aspiration-server', 'auth server: Argon2id, RS256 JWTs via JWKS, rotating refresh tokens'],
    ['hos-trip-planner', 'FMCSA hours-of-service engine, routing and ELD log sheets'],
];

const INTERESTS = ['tech', 'AI', 'research', 'gaming', 'art'];

const Overview = ({projects, onOpenProject, onOpenProjects}) => (
    <section className='overview' aria-label='overview'>
        <h1 className='overviewName'>Mishal Shomary</h1>

        <h2 className='overviewHeading'>Experience</h2>
        <p>6 years, full-stack · logistics, banking, education, research</p>

        <h2 className='overviewHeading'>Projects</h2>
        <ul className='overviewList'>
            {PROJECTS.filter(([name]) => projects?.[name]).map(([name, what]) => (
                <li key={name}>
                    <button className='overviewLink' onClick={() => onOpenProject(name)}>{name}</button>
                    <span className='overviewWhat'>{what}</span>
                </li>
            ))}
            <li><button className='overviewMore' onClick={onOpenProjects}>all projects →</button></li>
        </ul>

        <h2 className='overviewHeading'>Interests</h2>
        <p>{INTERESTS.join(' · ')}</p>
    </section>
);

export default Overview;
