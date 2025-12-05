import SplitLayout from '../common/SplitLayout';
import TextSection from '../common/TextSection';
import SlideUp from '../common/SlideUp';
import MultiSlideUp from './MultiSlideUp';
import styles from './../../styled/MultiSlideUp.module.css';

const ExportPage = () => {
  return (
    <SplitLayout
      left={
        <>
          <SlideUp src="src/images/export.png" alt="Export" />
          <MultiSlideUp
            images={[
              {
                src: 'src/images/arrowSign.png',
                className: styles['arrow-sign'],
                delay: 1.4,
              },
              {
                src: 'src/images/pdf.png',
                className: styles.pdf,
                delay: 1.8,
              },
              {
                src: 'src/images/jpg.png',
                className: styles.jpg,
                delay: 2.0,
              },
              {
                src: 'src/images/txt.png',
                className: styles.txt,
                delay: 2.3,
              },
            ]}
          />
        </>
      }
      right={
        <TextSection
          title1={'Export & share'}
          title2="All-Round Conversion"
          description=" Export your scans as PDF, JPG, ZIP, TXT and Word."
        />
      }
    />
  );
};

export default ExportPage;
