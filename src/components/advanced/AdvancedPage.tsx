import OverlayImages from '../common/OverlayImages';
import SlideUp from '../common/SlideUp';
import SplitLayout from '../common/SplitLayout';
import TextSection from '../common/TextSection';
import styles from './../../styled/Advanced.module.css';

const AdvancedPage = () => {
  return (
    <>
      <SplitLayout
        left={
          <>
            <SlideUp src="src/images/advancedDocument.png" alt="Advanced" />
            <OverlayImages
              images={[
                {
                  src: 'src/images/leftBar.png',
                  className: styles['left-bar'],
                  delay: 1.8,
                },
                {
                  src: 'src/images/rightBar.png',
                  className: styles['right-bar'],
                  delay: 2.0,
                },
              ]}
            />
          </>
        }
        right={
          <TextSection
            title1="Advanced filters"
            title2="Unique Filters"
            description="Apply advanced filters and enhance quality with various custom made filters. Manually edit brightness and contrast by your own choice on the custom filters."
          />
        }
      />
    </>
  );
};

export default AdvancedPage;
