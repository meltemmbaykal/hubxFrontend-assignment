import { motion } from 'framer-motion';
import { ImageDetail, ImagesProps } from '../../types/animation';

const MultiSlideUp = ({ images }: ImagesProps) => {
  return (
    <>
      {images.map((img: ImageDetail, index: number) => {
        return (
          <motion.img
            key={index}
            className={img.className}
            src={img.src}
            initial={{ y: 90, x: 40, opacity: 0 }}
            whileInView={{ y: 0, x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              delay: img.delay,
              duration: 0.8,
              ease: 'easeOut',
            }}
          />
        );
      })}
    </>
  );
};

export default MultiSlideUp;
