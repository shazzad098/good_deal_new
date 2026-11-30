import { electricalProducts } from "./electricalProducts";
import { fireSafetyProducts } from "./fireSafetyProducts";
import { services, type ServiceCardData } from "./services";
import { solarProducts } from "./solarProducts";
import { solutionPlanning, type SolutionPlanning } from "./solutionPlanning";

export interface Solution {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  detailImage: string;
  thumbnail: string;
  features: string[];
  benefits: string[];
  planning?: SolutionPlanning;
}

export interface SolutionCategory {
  service: ServiceCardData;
  products: Solution[];
}

const products = {
  electrical: electricalProducts,
  fire: fireSafetyProducts,
  solar: solarProducts,
};

export const solutionCategories: SolutionCategory[] = services.flatMap((service) => {
  if (service.icon === "electrical" || service.icon === "fire" || service.icon === "solar") {
    const category = service.icon;
    return [{
      service,
      products: products[category].map((product) => ({
        ...product,
        planning: solutionPlanning[category][product.id],
      })),
    }];
  }
  return [];
});

export const constructionService = services.find((service) => service.icon === "construction")!;
