import OverlayImages from '../common/OverlayImages';
import SlideUp from '../common/SlideUp';
import SplitLayout from '../common/SplitLayout';
import TextSection from '../common/TextSection';
import styles from './../../styled/SignStamp.module.css';

const SignStampPage = () => {
  return (
    <SplitLayout
      left={
        <>
          <SlideUp src="src/images/signDocument.png" alt="Signature" />
          <OverlayImages
            images={[
              {
                src: 'src/images/signature.png',
                className: styles.signature,
                delay: 1.8,
              },
              {
                src: 'src/images/completed.png',
                className: styles.completed,
                delay: 2.0,
              },
            ]}
          />
        </>
      }
      right={
        <TextSection
          title1="Sign Stamp"
          title2="One-Tap Focus"
          description="Draw, scan or import your signature and stamp with a simple touch."
        />
      }
    />
  );
};

export default SignStampPage;
