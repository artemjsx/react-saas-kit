import type { DateController } from '@/modules/date';

import { BRAND } from '../../../../constants';

type TBrandController = {
  dateController: DateController;
};

export class BrandController {
  constructor(private readonly params: TBrandController) {}

  get name() {
    return BRAND.name;
  }

  get iconName() {
    return BRAND.iconName;
  }

  get slogan() {
    return BRAND.slogan;
  }

  get copyright() {
    return `${this.params.dateController.fullYear} © ${this.name}`;
  }
}
