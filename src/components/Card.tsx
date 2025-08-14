import Image from "next/image";
import styles from "./card.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCube } from "@fortawesome/free-solid-svg-icons";

interface CardProps {
  title: string;
  imageUrl: string;
  description: string;
  // เพิ่ม iconUrl หรือ iconName ได้ถ้าต้องการ แต่ในตัวอย่างนี้ใช้ fontawesome
}

export default function Card({ title, imageUrl, description }: CardProps) {
  return (
    <div className={styles.card}>
      {/* Image Section */}
      <div className={styles.imageContainer}>
        <Image
          src={imageUrl}
          alt={title}
          width={300}
          height={200}
          className={styles.image}
        />
      </div>

      {/* Content Section */}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
