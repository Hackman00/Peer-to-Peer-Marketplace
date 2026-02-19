export type MarketplaceItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: "USD" | "INR" | "EUR";
  image: string;
  category: "Electronics" | "Furniture" | "Clothing" | "Vehicles" | "Other";
  condition: "New" | "Used" | "Refurbished";
  location: string;
  sellerName: string;
  postedAt: string; // ISO date string
  isAvailable: boolean;
};
