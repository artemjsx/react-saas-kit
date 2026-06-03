import { useMemo } from 'react';

import {
  Button,
  FocusNavigationItem,
  FocusNavigationProvider,
  Grid,
  GridCol,
  InputFinalForm,
  withFocusNavigationScope,
} from 'react-saas-kit';

import { Field } from 'react-final-form';

import { useSubmitFormExampleProcess } from '../../hooks';

import styles from './FormFields.module.css';

const FORM_EXAMPLE_SCOPE_ID = 'form-example';

const FormFocusNavigationScope = withFocusNavigationScope('div');

export const FormFields = () => {
  const { run: submitFormExample } = useSubmitFormExampleProcess();

  const focusNavigationScope = useMemo(
    () => ({
      scopeId: FORM_EXAMPLE_SCOPE_ID,
      actionOnEnter: submitFormExample,
      withFocusStyle: true,
    }),
    [submitFormExample],
  );

  return (
    <FocusNavigationProvider>
      <FormFocusNavigationScope focusNavigationScope={focusNavigationScope}>
        <Grid
          columns={2}
          gap={8}
        >
          <GridCol span={1}>
            <FocusNavigationItem
              className={styles.item}
              scopeId={FORM_EXAMPLE_SCOPE_ID}
              itemId='workspace-name'
              rowIndex={0}
              columnIndex={0}
            >
              <Field
                name='workspaceName'
                label='Проект'
                placeholder='Название проекта'
                component={InputFinalForm}
              />
            </FocusNavigationItem>
          </GridCol>
          <GridCol span={1}>
            <FocusNavigationItem
              className={styles.item}
              scopeId={FORM_EXAMPLE_SCOPE_ID}
              itemId='workspace-slug'
              rowIndex={0}
              columnIndex={1}
            >
              <Field
                name='workspaceSlug'
                label='Код проекта'
                placeholder='project-code'
                component={InputFinalForm}
              />
            </FocusNavigationItem>
          </GridCol>
          <GridCol span={1}>
            <FocusNavigationItem
              className={styles.item}
              scopeId={FORM_EXAMPLE_SCOPE_ID}
              itemId='owner-email'
              rowIndex={1}
              columnIndex={0}
            >
              <Field
                name='ownerEmail'
                label='Ответственный'
                placeholder='email@example.ru'
                type='email'
                component={InputFinalForm}
              />
            </FocusNavigationItem>
          </GridCol>
          <GridCol span={1}>
            <FocusNavigationItem
              className={styles.item}
              scopeId={FORM_EXAMPLE_SCOPE_ID}
              itemId='billing-email'
              rowIndex={1}
              columnIndex={1}
            >
              <Field
                name='billingEmail'
                label='Почта для счетов'
                placeholder='billing@example.ru'
                type='email'
                component={InputFinalForm}
              />
            </FocusNavigationItem>
          </GridCol>
          <GridCol span={2}>
            <div className={styles.item}>
              <Button onClick={submitFormExample}>Сохранить</Button>
            </div>
          </GridCol>
        </Grid>
      </FormFocusNavigationScope>
    </FocusNavigationProvider>
  );
};
