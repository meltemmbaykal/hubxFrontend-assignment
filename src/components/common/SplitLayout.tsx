import { SplitLayoutProps } from '../../types/common';
import styles from './../../styled/Content.module.css';

const SplitLayout = ({ left, right }: SplitLayoutProps) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.image}>{left}</div>
      <div className={styles.text}>{right}</div>
    </div>
  );
};
export default SplitLayout;
