import SplitLayout from '../common/SplitLayout';
import TextSection from '../common/TextSection';
import BatchAnimation from '../batch/BatchAnimation';

const BatchPage = () => {
  return (
    <SplitLayout
      left={
        <BatchAnimation
          mainSrc="src/images/batchPhone.png"
          mainAlt="Document"
          fallingImages={[
            {
              src: 'src/images/batchFile.png',
              top: 100,
              width: 150,
              delay: 1.1,
            },
            {
              src: 'src/images/batchFile.png',
              top: 110,
              width: 160,
              delay: 1.6,
            },
            {
              src: 'src/images/batchFile.png',
              top: 121,
              width: 170,
              delay: 2.1,
            },
          ]}
        />
      }
      right={
        <TextSection
          title1="Batch Scanning"
          title2="Multiple Page Scan"
          description="Scan multiple pages or documents in multiple-scanning mode. Batch all scans as a single document."
        />
      }
    />
  );
};

export default BatchPage;
