import { useState } from 'react';

import { Flex, FormProvider, Grid, GridCol, Section, Typography } from 'react-saas-kit';

import type { TFormExampleValues } from '../../types';
import { FormFields } from '../FormFields';

export const FormExample = () => {
  const [submittedValues, setSubmittedValues] = useState<TFormExampleValues | null>(null);

  return (
    <Flex
      flexDirection='column'
      gap={12}
    >
      <Typography color='secondary'>В полях формы можно перемещаться стрелками.</Typography>

      <Section>
        <FormProvider<TFormExampleValues>
          initialValues={{
            workspaceName: 'react-saas-kit',
            workspaceSlug: 'react-saas-kit',
            ownerEmail: 'team@example.ru',
            billingEmail: 'billing@example.ru',
          }}
          onSubmit={(values) => {
            setSubmittedValues(values);
          }}
        >
          <Grid
            columns={1}
            gap={16}
          >
            <FormFields />

            {submittedValues && (
              <GridCol span={1}>
                <Typography color='success'>Сохранено: {submittedValues.workspaceName}</Typography>
              </GridCol>
            )}
          </Grid>
        </FormProvider>
      </Section>
    </Flex>
  );
};
