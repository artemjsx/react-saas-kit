import {
  ComponentPropsWithoutRef,
  MouseEvent,
  PropsWithChildren,
  ReactNode,
  useLayoutEffect,
  useRef,
  useState,
  type FC,
} from 'react';

import { clsx } from 'clsx';

import { Portal } from '../../../portal';
import { Typography } from '../../../typography';

import styles from './Tooltip.module.css';

const TOOLTIP_OFFSET = 12;

type TTooltipPosition = {
  x: number;
  y: number;
};

type TTooltip = {
  slotTooltip: ReactNode;
} & Pick<ComponentPropsWithoutRef<'span'>, 'className'>;

const clamp = (value: number, min: number, max: number) => {
  return Math.min(Math.max(value, min), max);
};

const getTooltipPosition = (params: { mousePosition: TTooltipPosition; tooltipRect: DOMRect }) => {
  const { mousePosition, tooltipRect } = params;

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  const positionRight = mousePosition.x + TOOLTIP_OFFSET;
  const positionLeft = mousePosition.x - tooltipRect.width - TOOLTIP_OFFSET;
  const positionBottom = mousePosition.y + TOOLTIP_OFFSET;
  const positionTop = mousePosition.y - tooltipRect.height - TOOLTIP_OFFSET;

  const hasEnoughSpaceRight = positionRight + tooltipRect.width <= viewportWidth;
  const hasEnoughSpaceBottom = positionBottom + tooltipRect.height <= viewportHeight;

  const x = hasEnoughSpaceRight ? positionRight : positionLeft;
  const y = hasEnoughSpaceBottom ? positionBottom : positionTop;

  return {
    x: clamp(x, 0, viewportWidth - tooltipRect.width),
    y: clamp(y, 0, viewportHeight - tooltipRect.height),
  };
};

export const Tooltip: FC<PropsWithChildren<TTooltip>> = (props) => {
  const { children, slotTooltip, className } = props;

  const [mousePosition, setMousePosition] = useState<TTooltipPosition | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<TTooltipPosition | null>(null);

  const tooltipRef = useRef<HTMLDivElement>(null);

  const tooltipStyle = mousePosition
    ? {
        left: tooltipPosition?.x ?? mousePosition.x + TOOLTIP_OFFSET,
        top: tooltipPosition?.y ?? mousePosition.y + TOOLTIP_OFFSET,
      }
    : {};

  useLayoutEffect(() => {
    if (!mousePosition || !tooltipRef.current) {
      return;
    }

    const tooltipRect = tooltipRef.current.getBoundingClientRect();

    setTooltipPosition(getTooltipPosition({ mousePosition, tooltipRect }));
  }, [mousePosition]);

  const onMouseMoveHandler = (event: MouseEvent<HTMLSpanElement>) => {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  const onMouseLeaveHandler = () => {
    setMousePosition(null);
    setTooltipPosition(null);
  };

  return (
    <>
      <span
        className={clsx(styles.root, className)}
        onMouseEnter={onMouseMoveHandler}
        onMouseMove={onMouseMoveHandler}
        onMouseLeave={onMouseLeaveHandler}
      >
        {children}
      </span>

      {mousePosition && (
        <Portal>
          <div
            ref={tooltipRef}
            role='tooltip'
            className={styles.tooltip}
            style={tooltipStyle}
          >
            <Typography
              as='span'
              size={12}
            >
              {slotTooltip}
            </Typography>
          </div>
        </Portal>
      )}
    </>
  );
};
