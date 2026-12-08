// A short overview in the desktop's top-right corner, behind the windows: name, experience and a
// few projects. The full story lives in `about`, and every project in the Projects folder.

const PROJECTS = [
    ['switchboard', 'AI agents that work as a crew, with risky steps held for approval'],
    ['rncrn8', 'an AI review panel whose personas remember, debate and learn'],
    ['piece-of-mind', 'removes the painter from painting footage with SAM 3.1'],
    ['formhand', 'a browser extension that fills web forms with your AI, via MCP'],
    ['aspiration-server', 'self-hosted sign-in with social login and verifiable JWTs'],
    ['hos-trip-planner', 'plans truck trips under driving-hours rules, logs included'],
];

const Overview = () => (
    <section className='overview' aria-label='overview'>
        <h1 className='overviewName'>Mishal Shomary</h1>

        <h2 className='overviewHeading'>Experience</h2>
        <p>6 years, full-stack · logistics, banking, education, research</p>

        <h2 className='overviewHeading'>Projects</h2>
        <ul className='overviewList'>
            {PROJECTS.map(([name, what]) => (
                <li key={name}>
                    <span className='overviewProject'>{name}</span>
                    <span className='overviewWhat'>{what}</span>
                </li>
            ))}
        </ul>
    </section>
);

export default Overview;
