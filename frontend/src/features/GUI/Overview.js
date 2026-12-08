import {useEffect, useState} from "react";

// A short overview in the desktop's top-right corner, behind the windows: name, experience, a few
// projects and how to reach me. The full story lives in `about`, and every project in the Projects folder.

const EMAIL = 'mishal.shomary@gmail.com';

const PROJECTS = [
    ['switchboard', 'AI agents that work as a crew, with risky steps held for approval'],
    ['rncrn8', 'an AI review panel whose personas remember, debate and learn'],
    ['piece-of-mind', 'removes the painter from painting footage with SAM 3.1'],
    ['formhand', 'a browser extension that fills web forms with your AI, via MCP'],
    ['aspiration-server', 'self-hosted sign-in with social login and verifiable JWTs'],
];

// The address opens a new email; the button beside it copies it, for people without a mail app.
const Email = () => {
    const [copied, setCopied] = useState(false);
    useEffect(() => {
        if (!copied) return;
        const timer = setTimeout(() => setCopied(false), 1600);
        return () => clearTimeout(timer);
    }, [copied]);
    const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {});
    return (
        <p className='overviewEmail'>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button className='overviewCopy' onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email'}>
                {copied ? 'copied' : 'copy'}
            </button>
        </p>
    );
};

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

        <h2 className='overviewHeading'>Contact</h2>
        <Email/>
    </section>
);

export default Overview;
