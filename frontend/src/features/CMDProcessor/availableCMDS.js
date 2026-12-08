import {SHOW_BLOG} from "../../store/structure";

const allCmds = [
    "\n",
    "cd",
    "ls",
    "cat",
    "close",
    "quit",
    "clear",
    "clr",

    "help",
    "!",
    "gui",

    "about",
    "projects",
    "blog",
    "links",
    "readme"
];

export const availableCmds = SHOW_BLOG ? allCmds : allCmds.filter(cmd => cmd !== 'blog');
