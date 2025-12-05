import SplitLayout from '../common/SplitLayout';
import SlideUp from '../common/SlideUp';
import TextSection from '../common/TextSection';

const ScannerPage = () => {
  return (
    <SplitLayout
      left={<SlideUp src="src/images/scanner.png" alt="Scanner" />}
      right={
        <TextSection
          title1="Document Scanner"
          title2="Scan with Ease"
          description="Scan any document instantly with your mobile device by just a few steps. Save as PDF,JPG,ZIP,TXT and Word format."
        />
      }
    />
  );
};

export default ScannerPage;
