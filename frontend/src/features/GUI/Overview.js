// A short overview of me, printed on the desktop behind the windows: name, experience, a few
// projects (each opens its README) and interests. The full story lives in `about`.

const EXPERIENCE = [
    ['Nafith Logistics', 'senior full-stack engineer'],
    ['Potato Tech', 'front-end team lead'],
    ['Aspire Infotech', 'software engineer, Arab Bank app'],
    ['Minagate', 'software engineer, AI gate control'],
    ['CodeObia', 'software engineer, data platform'],
];

const PROJECTS = [
    ['switchboard', 'AI agents working as a crew'],
    ['rncrn8', 'an AI review panel that learns'],
    ['piece-of-mind', 'paintings that remember'],
    ['formhand', 'forms that fill themselves'],
    ['aspiration-server', 'self-hosted sign-in'],
    ['hos-trip-planner', 'truck trips, by the rules'],
];

const INTERESTS = ['tech', 'AI', 'research', 'gaming', 'art'];

const Overview = ({projects, onOpenProject, onOpenProjects}) => (
    <section className='overview' aria-label='overview'>
        <h1 className='overviewName'>Mishal Shomary</h1>
        <p className='overviewRole'>
            Full-stack engineer · Amman, Jordan
            <br/>System design · technical leadership
            <br/>Graphic designer by degree
        </p>

        <h2 className='overviewHeading'>Experience</h2>
        <p className='overviewLead'>7 years, since 2019 · logistics, banking, education, research</p>
        <ul className='overviewList'>
            {EXPERIENCE.map(([company, role]) => (
                <li key={company}><span className='overviewKey'>{company}</span> {role}</li>
            ))}
        </ul>

        <h2 className='overviewHeading'>Projects</h2>
        <ul className='overviewList'>
            {PROJECTS.filter(([name]) => projects?.[name]).map(([name, what]) => (
                <li key={name}>
                    <button className='overviewLink' onClick={() => onOpenProject(name)}>{name}</button> {what}
                </li>
            ))}
            <li><button className='overviewMore' onClick={onOpenProjects}>all projects →</button></li>
        </ul>

        <h2 className='overviewHeading'>Interests</h2>
        <p className='overviewLead'>{INTERESTS.join(' · ')}</p>
    </section>
);

export default Overview;
