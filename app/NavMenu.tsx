import Image from "next/image";
import Link from "next/link";

import styles from "./NavMenu.module.css";

export default function NavMenu() {
  return (
    <nav className={styles.nav}>
      <Link href="/">
        <Image
          src="/vercel.svg"
          alt="Vercel Logo"
          className={styles.logo}
          width={100}
          height={24}
          priority
        />
      </Link>
    </nav>
  );
}
