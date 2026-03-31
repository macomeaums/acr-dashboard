export type MonthlyAcrPoint = {
  month: string;
  acr: number;
};

export type ServiceLevel4Item = {
  name: string;
  acr: number;
};

export type SubscriptionBreakdown = {
  subscriptionId: string;
  subscriptionName: string;
  acr: number;
  serviceLevel4: ServiceLevel4Item[];
};

export type AccountAcr = {
  accountName: string;
  tpid: string;
  monthlyAcr: MonthlyAcrPoint[];
  subscriptions: SubscriptionBreakdown[];
};