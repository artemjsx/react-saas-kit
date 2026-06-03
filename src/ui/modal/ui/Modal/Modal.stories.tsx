import { useState } from 'react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Button } from '../../../button';
import { Typography } from '../../../typography';
import { Modal } from './Modal';

const META = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Modal>;

export default META;

type TStory = TStorybookStory<typeof META>;

const CONTENT_STYLE = {
  display: 'grid',
  gap: 12,
  padding: 24,
  paddingRight: 56,
} as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    isOpen: false,
  },
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <StorybookContainer width='auto'>
        <Button onClick={() => setIsOpen(true)}>Открыть</Button>
        <Modal
          isOpen={isOpen}
          aria-label='Базовое модальное окно'
          onClose={() => setIsOpen(false)}
        >
          <div style={CONTENT_STYLE}>
            <Typography
              as='h3'
              size={20}
            >
              Модальное окно
            </Typography>
            <Typography>Контент внутри модального окна.</Typography>
          </div>
        </Modal>
      </StorybookContainer>
    );
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  args: {
    isOpen: false,
  },
  render: function Render() {
    const [size, setSize] = useState<440 | 600 | 800 | null>(null);

    return (
      <StorybookContainer width='auto'>
        <Button onClick={() => setSize(440)}>Размер 440</Button>
        <Button onClick={() => setSize(600)}>Размер 600</Button>
        <Button onClick={() => setSize(800)}>Размер 800</Button>

        <Modal
          isOpen={size !== null}
          size={size ?? 600}
          aria-label='Модальное окно с размером'
          onClose={() => setSize(null)}
        >
          <div style={CONTENT_STYLE}>
            <Typography
              as='h3'
              size={20}
            >
              Размер {size}
            </Typography>
            <Typography>Ширина задается через prop size.</Typography>
          </div>
        </Modal>
      </StorybookContainer>
    );
  },
};

export const WithoutCloseButton: TStory = {
  name: 'Без кнопки закрытия',
  args: {
    isOpen: false,
  },
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <StorybookContainer width='auto'>
        <Button onClick={() => setIsOpen(true)}>Открыть</Button>
        <Modal
          isOpen={isOpen}
          isClosable={false}
          aria-label='Модальное окно без кнопки закрытия'
          onClose={() => setIsOpen(false)}
        >
          <div style={CONTENT_STYLE}>
            <Typography
              as='h3'
              size={20}
            >
              Без кнопки закрытия
            </Typography>
            <Typography>Закрытие доступно по клику на фон.</Typography>
          </div>
        </Modal>
      </StorybookContainer>
    );
  },
};
