import { useState } from 'react';

import { Flex, Hr, Section, SegmentedControl, SegmentedControlContent, Typography } from 'react-saas-kit';

import { FormExample } from '../../../../features/form-example';
import { Footer } from '../../../../widgets/footer';
import { Header } from '../../../../widgets/header';
import { TableExample } from '../../../../widgets/table-example';

import styles from './ExamplesPage.module.css';

type TTabIndex = 0 | 1;

const OPTIONS = [{ label: 'Форма' }, { label: 'Таблица' }] as const;

export const ExamplesPage = () => {
  const [activeIndex, setActiveIndex] = useState<TTabIndex>(0);

  return (
    <Flex
      className={styles.page}
      flexDirection='column'
    >
      <Header />

      <main className={styles.main}>
        <Section
          as='section'
          size={24}
          variant='secondary'
          borderRadius={0}
        >
          <Flex
            flexDirection='column'
            gap={4}
          >
            <Typography as='h1'>Примеры модулей</Typography>
            <Typography color='secondary'>Минимальные сценарии для текущего состояния react-saas-kit.</Typography>
          </Flex>
        </Section>

        <Hr />

        <Section
          as='section'
          borderRadius={0}
          size={24}
          variant='secondary'
        >
          <Flex
            flexDirection='column'
            gap={20}
          >
            <SegmentedControl
              options={OPTIONS}
              value={activeIndex}
              onClick={({ index }) => {
                setActiveIndex(index as TTabIndex);
              }}
            />

            <SegmentedControlContent
              activeIndex={activeIndex}
              index={0}
            >
              <FormExample />
            </SegmentedControlContent>

            <SegmentedControlContent
              activeIndex={activeIndex}
              index={1}
            >
              <TableExample />
            </SegmentedControlContent>
          </Flex>
        </Section>
      </main>

      <Footer />
    </Flex>
  );
};
