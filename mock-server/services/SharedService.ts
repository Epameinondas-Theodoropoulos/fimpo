import { StoreTypeIdEnum } from '../../src/app/shared/enums/enums.model';
import { Selection } from '../../src/app/shared/models/Selection.model';

export class SharedService {
  static getStoreTypes(): Selection[] {
    const selection: Selection[] = [];
    for (const key in StoreTypeIdEnum) {
      if (parseInt(StoreTypeIdEnum[key], 10) >= 1) {
        selection.push({ label: key, value: StoreTypeIdEnum[key] });
      }
    }
    return selection;
  }
}
