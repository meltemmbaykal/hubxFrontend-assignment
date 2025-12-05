import { useState } from 'react';
import ScannerPage from '../scanner/ScannerPage';
import SignStampPage from '../signStamp/SignStampPage';
import AdvancedPage from '../advanced/AdvancedPage';
import BatchPage from '../batch/BatchPage';
import ExportPage from '../exportShare/ExportPage';
import SignLogo from '../../logo/SignLogo';
import BatchLogo from '../../logo/BatchLogo';
import AdvancedLogo from '../../logo/AdvancedLogo';
import ExportLogo from '../../logo/ExportLogo';
import ScanLogo from '../../logo/ScanLogo';
import Tab from './Tab';

const tabs = [
  { name: 'Document Scanner', icon: ScanLogo, component: ScannerPage },
  { name: 'Sign & Stamp', icon: SignLogo, component: SignStampPage },
  { name: 'Batch Scanning', icon: BatchLogo, component: BatchPage },
  { name: 'Advanced Filters', icon: AdvancedLogo, component: AdvancedPage },
  { name: 'Export & Share', icon: ExportLogo, component: ExportPage },
];

const TabContainer = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const ActiveComponent = tabs[activeIndex].component;

  return (
    <>
      <ActiveComponent />
      <Tab tabs={tabs} activeIndex={activeIndex} onChange={setActiveIndex} />
    </>
  );
};

export default TabContainer;
