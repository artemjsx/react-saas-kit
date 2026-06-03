import { ViewportService } from '../../services';

export class ViewportController {
  constructor(
    private readonly params: {
      viewportService: ViewportService;
    },
  ) {}

  get viewportState() {
    return this.params.viewportService?.viewportState;
  }

  get breakpoint() {
    return this.params.viewportService.breakpoint;
  }

  get breakpoints() {
    return this.params.viewportService.breakpoints;
  }
}
