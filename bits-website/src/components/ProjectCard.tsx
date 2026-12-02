
import Link from "next/link";
import styles from "./ProjectCard.module.css";

interface Project {
    slug: string;
    name: string;
    status: string;
    description: string;
    technologies: string[];
}

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({
    project,
    index
}: ProjectCardProps) {
    return (
        <Link
            className={styles.cardLink}
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.name} project`}
        >
            <article className={styles.card}>
                <div className={styles.preview} aria-hidden="true">
                    <span className={styles.previewNumber}>
                        {String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                <div className={styles.cardInfo}>
                    <h2>{project.name}</h2>
                    <span className={styles.status}>
                        {project.status}
                    </span>
                </div>
            </article>
        </Link>
    );
}
