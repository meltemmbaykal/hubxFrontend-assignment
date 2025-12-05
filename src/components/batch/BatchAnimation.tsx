import { motion } from 'framer-motion';
import { BatchAnimationProps } from '../../types/batch';
import styles from './../../styled/Batch.module.css';

const BatchAnimation = ({
  mainSrc,
  mainAlt,
  fallingImages,
}: BatchAnimationProps) => {
  return (
    <div className={styles.wrapper}>
      <motion.img
        src={mainSrc}
        alt={mainAlt}
        className={styles['main-image']}
        initial={{ y: 200, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        viewport={{ once: true }}
      />

      {fallingImages.map((img, index) => (
        <motion.img
          key={index}
          src={img.src}
          className={styles['falling-image']}
          style={{
            top: img.top,
            width: img.width,
            height: 205,
            left: `calc(50% - ${img.width / 2}px + ${10 || 0}px)`,
            position: 'absolute',
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: img.delay,
            duration: 0.9,
            ease: 'easeOut',
          }}
          viewport={{ once: true }}
        />
      ))}
    </div>
  );
};

export default BatchAnimation;
