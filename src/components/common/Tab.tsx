import styles from '../../styled/Tab.module.css';
import { TabProps } from '../../types/tab';

const Tab = ({ tabs, activeIndex, onChange }: TabProps) => {
  return (
    <div className={styles['tab-container']}>
      {tabs.map((tab, index) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.name}
            className={styles['tab-button']}
            onClick={() => onChange(index)}
          >
            <Icon isActive={activeIndex === index} />

            <span
              className={
                activeIndex === index ? styles.activeText : styles.inactiveText
              }
            >
              {tab.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default Tab;
