
import { projects } from "../projectData/projects";
import ProjectCard from "../../components/ProjectCard";
import styles from "./projects.module.css";

export default function ProjectsPage() {
    return (
        <main className={styles.page}>
            <div className={styles.siteFrame}>
                <section className={styles.hero}>
                    <h1>Projects</h1>
                    <p>
                        Explore the projects built by BITS student teams.
                    </p>
                </section>

                <section
                    className={styles.projectsSection}
                    aria-label="Project directory"
                >
                    <div className={styles.projectsGrid}>
                        {projects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
