export enum ClassificationEnum {
  default = 1,
  minimum = 2,
  distance = 3,
  rating = 4
}

export enum StoreTypeIdEnum {
  CLUBS = 1,
  RAKADIKA = 2,
  LIVESTAGES = 3,
  BARS = 4,
  BAR_CLUBS = 5,
  CLUBS_BARS = 6,
  LIVESTAGES_BARS = 7,
  BEACH_BARS = 8,
  BAR_RAKADIKA = 9
}

export enum ErrorCodesEnum {
  USR_01 = 'USR_01',
  USR_02 = 'USR_02',
  OPTIONAL_AUTHORISATION = 'OPTIONAL_AUTHORISATION',
  UNAUTHORIZED_USER = 'UNAUTHORIZED_USER',
  UNAUTHORIZED = 'Unauthorized',
  NO_PLACE_FOUND = 'NO_PLACE_FOUND',
  NO_CONNECTION_ESTABILISHED = 'NO CONNECTION ESTABILISHED',
  NOT_FOUND = 'NOT_FOUND',
  NO_AVAILABILITY = 'NO_AVAILABILITY'
}

export enum ServerRespEnum {
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE'
}

export enum CountersEnum {
  PlusPeople = 'plusPeople',
  MinusPeople = 'minusPeople',
  PlusBottle = 'plusBottle'
}

export enum DetailsTextEnum {
  CANCELATION_AND_CHANGE = 'Ακύρωση/Αλλαγή Κράτησης',
  RULES_OF_STORE = 'Όροι μαγαζιού'
}

export enum DetailTypeEnum {
  entairainment = 1,
  service = 2,
  place = 3,
  quality = 4
}

export enum StarsClassificationEnum {
  default = 'DEFAULT',
  MoreStars = 'DESC',
  LessStars = 'ASC',
}

export enum TabsEnum {
  PROFILE = 'profile-tab',
  RESERVATIONS = 'reservations-tab',
  STORES = 'stores-tab',
  NOTIFICATIONS = 'notifications-tab'
}

export enum FloorPlanChoicesEnum {
  PEOPLE = 'people',
  SEAT = 'seat'
}

export enum ReservationSegmentEnum {
  VALID = 'valid',
  CANCEL = 'cancel'
}

export enum BarSeatsNameEnum {
  STAND = 'STAND',
  SOFA = 'SOFA',
  TABLE = 'TABLE',
  BARSEAT = 'BARSEAT',
  ROUNDTABLE = 'ROUNDTABLE',
  SUNBEDS = 'SUNBEDS',
  POUF = 'POUF',
  BED = 'BED'
}

export enum AboutEnum {
  WHAT_IS = 'about-whatis',
  HOW_WORKS = 'about-howWorks',
  FAQ = 'about-faq',
  TERM_OF_USE = 'about-termsOfUse',
  PRIVACY_POLICY = 'about-pivacyPolicy'
}

export enum NotificationTypeEnum {
  GENERAL = 'general',
  STORE = 'store'
}

export enum ChargeEnum {
  SIMPLE = 'simple',
  PRENIUM = 'prenium'
}

export enum UserEnum {
  SELLER_USER = 'seller-user',
  ADMIN_USER = 'admin-user',
  SIMPLE_USER = 'simple-user'
}


export enum SubscriptionEnum {
  BASIC = 'BASIC',
  STANDARD = 'STANDARD',
  PRENIUM = 'PRENIUM'
}

export type SubscriptionEnumKey = keyof typeof SubscriptionEnum;
// export const SUBSCRIPTION_KEYS = new Map<SubscriptionEnum, SubscriptionEnumKey>(
//   Object.entries(SubscriptionEnum).map(([key, value]:[SubscriptionEnumKey, SubscriptionEnum]) => [value, key])
// )

// export const SUBSCRIPTION_KEYS = new Map<SubscriptionEnumKey, SubscriptionEnum>(
//   Object.entries(SubscriptionEnum).map(([key, value]: [SubscriptionEnumKey, SubscriptionEnum]) => [key, value])
// )

export const SUBSCRIPTION_KEYS = new Map<SubscriptionEnumKey, SubscriptionEnum>(
  Object.entries(SubscriptionEnum).map(([key, value]: [string, SubscriptionEnum]) => [key as SubscriptionEnumKey, value])
)

export enum StoreClassificationEnum {
  DEFAULT = 'DEFAULT',
  DESC = 'DESC',
  ASC = 'ASC',
}

export enum TreatTypeEnum {
  BOTTLE = 1,
  JUG = 2,
  SHOTS = 3,
  SUBMARINES = 4,
  COCTAIL = 5,
  BEERS = 6,
  DRINK = 7,
  HOOKAH = 8
}

export enum BeverageTypeEnum {
  BOTTLE = 1,
  COCTAIL = 5,
  BEERS = 6,
  DRINK = 7,
  HOOKAH = 8
}


export enum MenuEnum {
  SIDE_DISHES = 1,
  SAUCE = 2,
  MAIN_DISH = 3,
  SALAD = 4,
  DRINKS = 5,
  VARIETIES = 6
}

// export enum BinaryEnum {
//   TRUE = true,
//   FALSE = false
// }

export enum PERIOD {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  YEAR = 'year'
}

export enum PARAMETERS_TYPES {
  STRING = 'string',
  NUMBER = 'number',
  DATE = 'date',
  DATE_TIME = 'date_time',
  BOOLEAN = 'boolean',
  TEXTAREA = 'textarea',
  ARRAY_STRING = 'array_string',
  ARRAY_NUMBER = 'array_number',
  ARRAY_BOOLEAN = 'array_boolean',
}

export enum REGIONS {
  RED = 'red',
  GREEN = 'green',
  BLUE = 'blue'
}

export enum STATUS {
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE',
  IN_PROGRESS = 'IN_PROGRESS'
}
