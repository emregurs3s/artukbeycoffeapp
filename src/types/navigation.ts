import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Onboarding: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  StoresTab: NavigatorScreenParams<StoresStackParamList>;
  OrderTab: NavigatorScreenParams<OrderStackParamList>;
  ShopTab: NavigatorScreenParams<ShopStackParamList>;
  OtherTab: NavigatorScreenParams<OtherStackParamList>;
};

export type HomeStackParamList = {
  Home: undefined;
  Campaigns: undefined;
  CampaignDetail: { id: string };
  Notifications: undefined;
  Wallet: undefined;
  CouponCodes: undefined;
  GiftCards: undefined;
  QRPayment: undefined;
};

export type StoresStackParamList = {
  Stores: undefined;
  StoreDetail: { id: string };
};

export type OrderStackParamList = {
  PlaceOrder: undefined;
};

export type ShopStackParamList = {
  OnlineStore: undefined;
  ProductDetail: { id: string };
  Cart: undefined;
  Wishlist: undefined;
};

export type OtherStackParamList = {
  Other: undefined;
  Profile: undefined;
  Workshops: undefined;
  WorkshopDetail: { id: string };
  FAQ: undefined;
  EClub: undefined;
  EslabFinder: undefined;
  CampaignsList: undefined;
};
