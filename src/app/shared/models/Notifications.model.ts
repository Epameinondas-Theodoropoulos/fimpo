import { NotificationTypeEnum } from "../enums/enums.model";

export interface Notifications {
  id: number;
  img?: string;
  title: string;
  content: string;
  type: NotificationTypeEnum;
  storeId: number;
}
