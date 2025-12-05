import { motion } from 'framer-motion';
import { ImageWithAnimationProps } from '../../types/common';
import styles from '../../styled/SlideUp.module.css';

const SlideUp = ({ src, alt }: ImageWithAnimationProps) => {
  return (
    <motion.img
      className={styles.image}
      src={src}
      alt={alt}
      initial={{ y: 270, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 2, ease: 'easeOut' }}
    />
  );
};

export default SlideUp;
