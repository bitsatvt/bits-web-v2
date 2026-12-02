
import Link from "next/link";
import styles from "./ProjectsHeader.module.css";

export default function ProjectsHeader() {
    return (
        <header className={styles.header}>
            <Link
                href="/projects"
                className={styles.brand}
                aria-label="BITS projects home"
            >
                BITS Logo
            </Link>

            <div
                className={styles.menuMark}
                aria-hidden="true"
            >
                <span />
                <span />
                <span />
            </div>
        </header>
    );
}
