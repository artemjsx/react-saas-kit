import { BREAKPOINT_VIEWPORT_SIZE_MAP, INITIAL_VIEWPORT_STATE } from '../../../../constants';
import { getBreakpointByWidth } from '../../../../lib';
import { EViewportRole, type TViewportContext, type TViewportSnapshot, type TViewportState } from '../../../../types';

export class ViewportService {
  constructor(
    private readonly params: {
      viewportContext: TViewportContext;
    },
  ) {}

  get viewportState() {
    return this.params.viewportContext.viewportState ?? INITIAL_VIEWPORT_STATE;
  }

  get breakpoint() {
    return this.viewportState.breakpoint;
  }

  get breakpoints() {
    return this.viewportState.breakpoints;
  }

  createState = (params: Pick<TViewportState, 'role'> & Partial<TViewportState>): TViewportState => {
    const { role } = params;

    return {
      ...INITIAL_VIEWPORT_STATE,
      ...params,
      role,
      isMobile: role === EViewportRole.Mobile,
      isTablet: role === EViewportRole.Tablet,
      isDesktop: role === EViewportRole.Desktop,
    };
  };

  setViewportState = (params: TViewportSnapshot) => {
    const nextState = this.getStateBySnapshot(params);

    this.params.viewportContext.setViewportState((prev) => {
      if (this.isEqualState({ firstState: prev, secondState: nextState })) {
        return prev;
      }

      return nextState;
    });
  };

  private getStateBySnapshot = (params: TViewportSnapshot) => {
    const { width, height, devicePixelRatio } = params;

    return this.createState({
      role: this.calculateRole({ width }),
      width,
      height,
      devicePixelRatio,
      breakpoint: getBreakpointByWidth(width),
      orientation: width >= height ? 'landscape' : 'portrait',
    });
  };

  private calculateRole = (params: { width: number }) => {
    const { width } = params;

    if (width >= BREAKPOINT_VIEWPORT_SIZE_MAP[EViewportRole.Desktop]) {
      return EViewportRole.Desktop;
    }

    if (width >= BREAKPOINT_VIEWPORT_SIZE_MAP[EViewportRole.Tablet]) {
      return EViewportRole.Tablet;
    }

    return EViewportRole.Mobile;
  };

  private isEqualState = (params: { firstState: TViewportState; secondState: TViewportState }) => {
    const { firstState, secondState } = params;

    return (
      firstState.width === secondState.width &&
      firstState.height === secondState.height &&
      firstState.devicePixelRatio === secondState.devicePixelRatio &&
      firstState.role === secondState.role &&
      firstState.breakpoint === secondState.breakpoint
    );
  };
}
