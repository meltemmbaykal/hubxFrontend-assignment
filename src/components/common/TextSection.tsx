import { TextSectionProps } from '../../types/common';
import styles from './../../styled/TextSection.module.css';

const TextSection = ({ title1, title2, description }: TextSectionProps) => {
  return (
    <div className={styles['text-container']}>
      <div className={styles.title1}>{title1}</div>
      <div className={styles.title2}>{title2}</div>
      <div className={styles.description}>{description}</div>
      <button className={styles['learn-button']}>Learn More</button>
    </div>
  );
};

export default TextSection;
