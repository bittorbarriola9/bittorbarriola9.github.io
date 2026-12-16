export type Skill = { name: string; icon: string }

const s = (name: string, icon: string): Skill => ({
  name,
  icon: `/images/skills/${icon}`,
})

/** Each row scrolls as its own carousel, alternating direction. */
export const SKILL_ROWS: Skill[][] = [
  [
    s('Figma', 'figma.png'),
    s('VS Code', 'vs-code.png'),
    s('Visual Studio', 'visualstudio.png'),
    s('C#', 'csharp.png'),
    s('Visual Basic', 'visualbasic.png'),
    s('HTML', 'html.png'),
    s('JavaScript', 'javascript.png'),
    s('CSS', 'css.png'),
    s('SQL', 'sql.png'),
    s('Python', 'python.png'),
    s('Flask', 'flask.webp'),
    s('Django', 'django.svg'),
    s('Git', 'git.png'),
    s('GitHub', 'github.png'),
  ],
  [
    s('Google Cloud', 'google-cloud.png'),
    s('Rancher', 'rancher.png'),
    s('Jenkins', 'jenkins.png'),
    s('Artifactory', 'artifactory.png'),
    s('Power BI', 'powerbi.png'),
    s('Microsoft SSMS', 'microsoft-ssms.png'),
    s('Jira', 'jira.png'),
    s('Confluence', 'confluence.png'),
    s('Miro', 'miro.png'),
    s('Mural', 'mural.png'),
    s('Office 365', 'office365.png'),
    s('Windows', 'windows.png'),
    s('macOS', 'macos.png'),
    s('Linux', 'linux.png'),
  ],
  [
    s('ChatGPT', 'chatgpt.png'),
    s('Claude', 'claude.png'),
    s('Gemini', 'gemini.png'),
    s('Antigravity', 'antigravity.png'),
    s('TypeScript', 'typescript.png'),
    s('React', 'react.png'),
    s('Astro', 'astro.png'),
    s('Tailwind CSS', 'tailwindcss.png'),
    s('Notion', 'notion.png'),
    s('SolidWorks', 'solidworks.png'),
    s('AutoCAD', 'autocad.png'),
    s('Matlab', 'matlab.png'),
    s('Ansys', 'ansys.png'),
    s('Adobe Premiere', 'adobe-premiere.png'),
  ],
]
