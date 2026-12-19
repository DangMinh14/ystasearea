export type Link = { label: string; href: string }

export type Role = {
  company: string
  title: string
  period: string
  location?: string
  summary?: string
  highlights: string[]
}

export type Work = {
  title: string
  context: string
  problem: string
  approach: string
  outcome: string
  stack: string[]
}

export type SideProject = {
  title: string
  description: string
  stack: string[]
  links: Link[]
}

export type SkillGroup = { name: string; items: string[] }

export type Profile = {
  name: string
  role: string
  location: string
  availability: string
  years: string
  summary: string
  email: string
  links: Link[]
  cv: string
  experience: Role[]
  selectedWork: Work[]
  sideProjects: SideProject[]
  skills: SkillGroup[]
  earlier: Role[]
  education: { school: string; degree: string; period: string; note?: string }
  languages: string[]
}

export const profile: Profile = {
  name: 'Nguyen Minh Dang',
  role: '.NET Software Engineer',
  location: 'Ho Chi Minh City, Vietnam',
  availability: 'Open to new opportunities',
  years: '2+ years in C# and .NET',
  summary:
    'I build and modernize enterprise web applications with ASP.NET Core, EF Core and SQL Server, owning features from database to UI.',
  email: 'minhdangwork1409@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dangminhnguyen1409/' },
    { label: 'GitHub', href: 'https://github.com/DangMinh14' },
  ],
  cv: '/cv-nguyen-minh-dang.pdf',
  experience: [
    {
      company: 'Mantu Group',
      title: 'Software Engineer',
      period: 'Oct 2024 - Present',
      location: 'Ho Chi Minh City',
      summary:
        'Backend-focused engineer on internal HR platforms: onboarding and offboarding, contracts, talent management, compensation, freelancer self-service and international mobility.',
      highlights: [
        'Deliver user stories end to end: SQL Server schema scripts, .NET API, Vue 3 UI, then QC defect rounds.',
        'Move features out of legacy ASP.NET MVC applications into .NET 8 and .NET 10 APIs built with Clean Architecture and CQRS (MediatR).',
        'Replace shared internal API client packages with application-owned Refit clients, removing release coupling to other teams.',
        'Write SQL Server schema and data migration scripts (T-SQL, SSDT/DACPAC) for every delivered feature.',
        'Investigate production issues with Application Insights and root-cause cross-system data inconsistencies.',
        'Clarify ambiguous acceptance criteria with the product owner and turn them into concrete, agreed rules.',
      ],
    },
  ],
  selectedWork: [
    {
      title: 'Employee offboarding module',
      context: 'HR platform, delivered over four sprints',
      problem: 'A new module with ambiguous rules for checklists, ownership, permissions and closure.',
      approach:
        'Built settings, checklist generation per exit case, per-role status permissions, audit history and a KPI dashboard with drill-down, across database, API and Vue UI.',
      outcome: 'Seven merged stories, with unit tests for the new handlers.',
      stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Vue 3', 'xUnit'],
    },
    {
      title: 'Scheduler extraction from a legacy monolith',
      context: '.NET Framework MVC to .NET API',
      problem: 'Scheduled back-office jobs lived inside a .NET Framework MVC application.',
      approach:
        'Re-implemented about 15 scheduled endpoints and notification handlers in a .NET API with typed Refit clients and Razor email templates.',
      outcome: 'Merged and later repeated for a second application.',
      stack: ['.NET 10', 'Refit', 'MediatR', 'Razor'],
    },
    {
      title: 'Master-data API migration under a deadline',
      context: 'Contract preparation application',
      problem: 'Legacy address endpoints were being decommissioned on a fixed date.',
      approach:
        'Built an app-owned Refit client, kept the change to the address flow only, and debugged auth, versioning and data mismatches from Application Insights traces.',
      outcome: 'Released on time with a rollback plan and a migration playbook reused by another application.',
      stack: ['ASP.NET MVC', 'Refit', 'Application Insights'],
    },
    {
      title: 'Concurrency fix for an hourly sync job',
      context: 'Background processing',
      problem: 'Two scheduled jobs raced on the same rows and failed with concurrency exceptions.',
      approach:
        'Added a SQL Server application lock behind a distributed-lock abstraction, one batch per survey, retry with backoff, then moved processing to a queue.',
      outcome: 'Tested end to end on the integration environment.',
      stack: ['.NET 10', 'SQL Server', 'Azure Service Bus'],
    },
    {
      title: 'International mobility module rebuild',
      context: 'Legacy MVC and stored procedures to a new stack',
      problem: 'Undocumented legacy logic spread across stored procedures and MVC views.',
      approach:
        'Investigated the legacy behaviour, then rebuilt search, personal data and case information as a .NET 10 Clean Architecture API and a Vue 3 + Quasar micro-frontend.',
      outcome: 'Six merged full-stack stories in about two months.',
      stack: ['.NET 10', 'CQRS', 'Vue 3', 'Quasar', 'Pinia'],
    },
  ],
  sideProjects: [
    {
      title: 'Ystask',
      description:
        'Personal productivity platform with browser tools and trackers for habits, expenses and job applications. JWT auth with rotating refresh tokens.',
      stack: ['Vue 3', 'TypeScript', 'ASP.NET Core 10', 'PostgreSQL'],
      links: [
        { label: 'Live', href: 'https://ystask.vercel.app/' },
        { label: 'Frontend', href: 'https://github.com/DangMinh14/ystask' },
        { label: 'API', href: 'https://github.com/DangMinh14/ystask-api' },
      ],
    },
    {
      title: 'The Noir',
      description:
        'Tea house brand website with a companion ASP.NET Core REST API for managing products, categories and orders.',
      stack: ['Next.js', 'TypeScript', 'ASP.NET Core', 'Tailwind CSS'],
      links: [
        { label: 'Live', href: 'https://the-noir-seven.vercel.app/' },
        { label: 'Frontend', href: 'https://github.com/DangMinh14/the-noir' },
        { label: 'API', href: 'https://github.com/DangMinh14/the-noir-api' },
      ],
    },
  ],
  skills: [
    { name: 'Languages', items: ['C#', 'T-SQL', 'TypeScript', 'JavaScript'] },
    {
      name: 'Backend',
      items: ['ASP.NET Core', 'ASP.NET MVC', 'Entity Framework Core', 'Dapper', 'MediatR', 'FluentValidation', 'Refit'],
    },
    { name: 'Architecture', items: ['Clean Architecture', 'CQRS', 'REST APIs', 'Legacy modernization'] },
    { name: 'Data', items: ['SQL Server', 'SSDT / DACPAC', 'Azure Service Bus'] },
    { name: 'Frontend', items: ['Vue 3', 'Quasar', 'Pinia', 'Vite'] },
    { name: 'Testing', items: ['xUnit', 'Moq', 'FluentAssertions', 'Vitest'] },
    { name: 'Delivery', items: ['Azure DevOps', 'Git', 'YAML pipelines', 'Application Insights'] },
  ],
  earlier: [
    {
      company: 'MindX Technology School',
      title: 'Teaching Assistant',
      period: 'Mar 2024 - Sep 2024',
      highlights: ['Guided students through game programming and Scratch projects.'],
    },
    {
      company: 'FPT Software Academy',
      title: 'Java Software Engineer Intern',
      period: 'May 2024 - Jul 2024',
      highlights: ['Built RESTful APIs in Java and wrote unit tests.'],
    },
    {
      company: 'Otrafy',
      title: 'Quality Assurance Intern',
      period: 'Jul 2023 - Oct 2023',
      highlights: ['Wrote and executed test cases for product releases.'],
    },
  ],
  education: {
    school: 'Ton Duc Thang University',
    degree: "Bachelor's in Computer Networks and Data Communications",
    period: '2020 - 2024',
    note: 'GPA 3.2 / 4.0',
  },
  languages: ['Vietnamese (native)', 'English (B1-B2, TOEIC Listening & Reading 720)'],
}
