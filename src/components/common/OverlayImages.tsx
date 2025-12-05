import { motion } from 'framer-motion';
import { ImagesProps } from '../../types/animation';

const OverlayImages = ({ images }: ImagesProps) => {
  return (
    <>
      {images.map((image, index) => (
        <motion.img
          key={index}
          src={image.src}
          className={image.className}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            delay: image.delay,
            duration: 0.8,
            ease: 'easeOut',
          }}
        />
      ))}
    </>
  );
};

export default OverlayImages;
