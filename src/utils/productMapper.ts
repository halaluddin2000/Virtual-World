export type CarouselProduct = {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  currency: string;
  discount: string;
  badge: "NEW" | "TRENDING";
  badgeColor: "blue" | "orange";
  seller: string;
  reviews: number;
  colors: string[];
  images: string[];
};
export const mapMallProductToCarousel = (
  p: Product,
  index: number,
): CarouselProduct => ({
  id: index + 1,
  name: p.title,
  price: p.price.toString(),
  originalPrice: p.discount
    ? Math.round(p.price / (1 - p.discount / 100)).toString()
    : p.price.toString(),
  currency: p.currency,
  discount: p.discount ? `${p.discount}% OFF` : "",
  badge: p.isNewArrival ? "NEW" : "TRENDING",
  badgeColor: p.isNewArrival ? "blue" : "orange",
  seller: p.brand ?? "Unknown",
  reviews: p.reviews ?? 0,
  colors: p.colors && p.colors.length ? p.colors : ["#000"],
  images: p.image ? [p.image] : ["/images/placeholder.png"],
});
