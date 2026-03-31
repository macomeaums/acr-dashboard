import { AccountAcr } from "./acr-types";

export const acrData: AccountAcr[] = [
  {
    accountName: "CGI Group",
    tpid: "1420103",
    monthlyAcr: [
      { month: "Apr", acr: 2.75 },
      { month: "May", acr: 2.79 },
      { month: "Jun", acr: 2.83 },
      { month: "Jul", acr: 2.90 },
      { month: "Aug", acr: 2.95 },
      { month: "Sep", acr: 3.02 },
      { month: "Oct", acr: 3.08 },
      { month: "Nov", acr: 3.11 },
      { month: "Dec", acr: 3.20 },
      { month: "Jan", acr: 3.26 },
      { month: "Feb", acr: 3.35 },
      { month: "Mar", acr: 3.48 }
    ],
    subscriptions: [
      {
        subscriptionId: "sub-001",
        subscriptionName: "delivery-factory",
        acr: 7.4,
        serviceLevel4: [
          { name: "Virtual Machines", acr: 2.3 },
          { name: "AKS", acr: 1.8 },
          { name: "Azure SQL", acr: 1.7 },
          { name: "Networking", acr: 1.6 }
        ]
      }
    ]
  }
];