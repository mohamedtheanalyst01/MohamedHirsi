export default function Home() {
  const skills = [
    "Python",
    "SQL",
    "Power BI",
    "Tableau",
    "Machine Learning",
    "Statistics",
    "Data Structures",
    "ETL (Extract, Transform, Load)",
  ];

  const projects = [
    {
      title: "Data Cleaning in SQL",
      href: "https://github.com/mohamedtheanalyst01/SQL-/blob/main/SQL%20data%20cleaning",
      summary:
        "Cleaned layoffs data in SQL Server by removing duplicates, standardizing data formats, handling missing values, and removing irrelevant data.",
    },
    {
      title: "Data Exploration in SQL",
      href: "https://github.com/mohamedtheanalyst01/SQL-/blob/57700a1c99f708f8d0b2d7961c6241b023d429e9/Data%20exploration%20in%20SQL",
      summary:
        "Analyzed layoffs across companies, industries, countries, and time periods using aggregated and ranked metrics, including rolling totals and top companies per year.",
    },
    {
      title: "Tableau Project",
      href: "https://public.tableau.com/app/profile/mohamed.hirsi5421/viz/Tableauproject_17365222608810/Dashboard1",
      summary:
        "Built an Airbnb 2016 Tableau dashboard showing average prices by bedroom, zip code price distribution, room availability, and revenue trends over time.",
    },
    {
      title: "Power BI Project",
      href: "https://github.com/mohamedtheanalyst01/Power-BI/blob/main/My%20POWER%20BI%20project.pdf",
      summary:
        "Created a survey analysis dashboard covering average salaries by role, happiness with work and salary, entry difficulty, favorite programming languages, and geography.",
    },
    {
      title: "Excel Project",
      href: "https://github.com/mohamedtheanalyst01/EXCEL",
      summary:
        "Analyzed bike buyers data using data cleaning, intermediate worksheet calculations, pivot tables, and a dashboard to explain purchase behavior and demographics.",
    },
  ];

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-5 py-6 text-slate-900 sm:px-8 sm:py-10 lg:px-12">
      <header className="rounded-3xl border border-[var(--line)] bg-[var(--surface)]/85 p-6 backdrop-blur-sm shadow-[0_20px_60px_-45px_rgba(10,51,110,0.55)] sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-blue-700">
          Mohamed The Analyst Portfolio
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl leading-tight font-bold sm:text-5xl">
          Mohamed Hirsi
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
          Data analysis skills in Python, SQL, Power BI, and Tableau. Computer Science
          degree focus in Data Analytics.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/in/mohamed-hirsi-5836a625b/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/mohamedtheanalyst01"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--line)] bg-[var(--surface-alt)] px-5 py-2.5 text-sm font-semibold text-slate-800"
          >
            GitHub
          </a>
          <span className="rounded-full border border-sky-200 bg-[var(--primary-soft)] px-5 py-2.5 text-sm font-semibold text-blue-900">
            BSc Computer Science - Data Analytics
          </span>
        </div>
      </header>

      <main className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-blue-700">
              Professional Summary
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
              Data analyst with a Computer Science background and a focus on analytics.
              Experienced in SQL, Python, Tableau, and Power BI to clean data, build
              dashboards, and deliver insights that support business decisions.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
              Strong foundation in statistics, machine learning, data structures, and ETL
              workflows, with a practical approach to transforming raw data into clear,
              actionable recommendations.
            </p>
          </section>

          <section id="projects" className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-blue-700">Projects</h2>
            <div className="mt-5 space-y-4">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="rounded-2xl border border-slate-200 bg-[var(--surface-alt)] p-5 transition-transform hover:-translate-y-0.5"
                >
                  <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{project.summary}</p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block text-sm font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4"
                  >
                    View Project
                  </a>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="space-y-8">
          <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-blue-700">Profile</h2>
            <div className="mt-4">
              <figure>
                <img
                  src="https://media.licdn.com/dms/image/v2/D4E35AQHnfLXzV8GQRw/profile-framedphoto-shrink_800_800/B4EZx701nTGsAg-/0/1771603974971?e=1772816400&v=beta&t=GxmKSrNfvP1ZGpH1QqK-breHzI1z5RePzOU33qYfiUs"
                  alt="Portrait of Mohamed Hirsi"
                  className="h-52 w-full rounded-2xl border border-slate-200 object-cover"
                />
                <figcaption className="mt-2 text-xs text-slate-600">
                  Mohamed Hirsi
                </figcaption>
              </figure>
            </div>
          </article>

          <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-blue-700">
              Technical Skills
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-sm font-medium text-sky-900"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-blue-700">Contact</h2>
            <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
              Address: Kingston, ON, Canada
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
              Phone: (343) 333-8212
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
              Email: mohamedabdihakin19@gmail.com or 22xlb@queensu.ca
            </p>
          </article>
        </section>
      </main>

    </div>
  );
}
