// mallData.ts - Complete Middle East Mall Data with Products
import { MallData, Product } from "./types";

// Quick product generator
const p = (
  id: string,
  title: string,
  price: number,
  loc: string,
  isNew: boolean = false,
): Product => ({
  id,
  title,
  image: `/images/products/${id}.jpg`,
  price,
  currency: "AED",
  rating: 4.0 + Math.random(),
  reviews: Math.floor(Math.random() * 500) + 50,
  location: loc,
  isNewArrival: isNew,
  discount:
    Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : undefined,
  colors: ["#000", "#FFF", "#F00", "#00F"],
  sizes: ["S", "M", "L", "XL"],
  brand: ["Zara", "H&M", "Nike", "Mango"][Math.floor(Math.random() * 4)],
  inStock: true,
  addedDate: new Date(
    2026,
    0,
    29 - Math.floor(Math.random() * 10),
  ).toISOString(),
});

export const mallData: MallData = {
  countries: [
    // UAE
    {
      id: "uae",
      name: "United Arab Emirates",
      currency: "AED",
      cities: [
        {
          id: "dubai",
          name: "Dubai",
          malls: [
            {
              id: "dubai-mall",
              name: "Dubai Mall",
              location: "Dubai",
              rating: 4.8,
              categories: [
                {
                  id: "mens-dm",
                  name: "Men's Fashion",
                  subcategories: [
                    {
                      id: "shirts-dm",
                      name: "Shirts",
                      products: [
                        p("dm-s1", "Cotton Shirt Blue", 89, "Dubai Mall", true),
                        p("dm-s2", "Formal White", 119, "Dubai Mall", true),
                        p("dm-s3", "Denim Casual", 139, "Dubai Mall", false),
                        p("dm-s4", "Linen Summer", 99, "Dubai Mall", true),
                      ],
                    },
                    {
                      id: "pants-dm",
                      name: "Pants",
                      products: [
                        p("dm-p1", "Chinos Beige", 149, "Dubai Mall", true),
                        p("dm-p2", "Jeans Blue", 159, "Dubai Mall", false),
                        p("dm-p3", "Formal Black", 179, "Dubai Mall", true),
                      ],
                    },
                  ],
                },
                {
                  id: "womens-dm",
                  name: "Women's Fashion",
                  subcategories: [
                    {
                      id: "dresses-dm",
                      name: "Dresses",
                      products: [
                        p("dm-d1", "Summer Maxi", 189, "Dubai Mall", true),
                        p("dm-d2", "Evening Gown", 399, "Dubai Mall", true),
                        p("dm-d3", "Casual Day", 149, "Dubai Mall", false),
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "mall-emirates",
              name: "Mall of Emirates",
              location: "Dubai",
              rating: 4.7,
              categories: [
                {
                  id: "fashion-moe",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "luxury-moe",
                      name: "Luxury",
                      products: [
                        p(
                          "moe-l1",
                          "Designer Bag",
                          2999,
                          "Mall of Emirates",
                          true,
                        ),
                        p(
                          "moe-l2",
                          "Watch Gold",
                          4999,
                          "Mall of Emirates",
                          true,
                        ),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "abu-dhabi",
          name: "Abu Dhabi",
          malls: [
            {
              id: "yas-mall",
              name: "Yas Mall",
              location: "Abu Dhabi",
              rating: 4.7,
              categories: [
                {
                  id: "fashion-ym",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "casual-ym",
                      name: "Casual",
                      products: [
                        p("ym-c1", "T-Shirt Pack", 89, "Yas Mall", true),
                        p("ym-c2", "Shorts Set", 79, "Yas Mall", false),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "sharjah",
          name: "Sharjah",
          malls: [
            {
              id: "sharjah-mega",
              name: "Sharjah Mega Mall",
              location: "Sharjah",
              rating: 4.5,
              categories: [
                {
                  id: "fashion-smm",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "modest-smm",
                      name: "Modest Wear",
                      products: [
                        p("smm-m1", "Abaya Black", 249, "Sharjah Mega", true),
                        p("smm-m2", "Hijab Set", 49, "Sharjah Mega", true),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "ajman",
          name: "Ajman",
          malls: [
            {
              id: "china-mall",
              name: "China Mall",
              location: "Ajman",
              rating: 4.3,
              categories: [
                {
                  id: "fashion-cm",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "budget-cm",
                      name: "Budget",
                      products: [
                        p("cm-b1", "Basic Tee", 29, "China Mall", true),
                        p("cm-b2", "Simple Jeans", 59, "China Mall", false),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // OMAN
    {
      id: "oman",
      name: "Oman",
      currency: "OMR",
      cities: [
        {
          id: "muscat",
          name: "Muscat",
          malls: [
            {
              id: "muscat-grand",
              name: "Muscat Grand Mall",
              location: "Muscat",
              rating: 4.6,
              categories: [
                {
                  id: "fashion-mgm",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "traditional-mgm",
                      name: "Traditional",
                      products: [
                        p("mgm-t1", "Dishdasha", 120, "Muscat Grand", true),
                        p("mgm-t2", "Kumma", 25, "Muscat Grand", false),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // QATAR
    {
      id: "qatar",
      name: "Qatar",
      currency: "QAR",
      cities: [
        {
          id: "doha",
          name: "Doha",
          malls: [
            {
              id: "villaggio",
              name: "Villaggio Mall",
              location: "Doha",
              rating: 4.7,
              categories: [
                {
                  id: "fashion-vm",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "luxury-vm",
                      name: "Luxury",
                      products: [
                        p("vm-l1", "Designer Suit", 899, "Villaggio", true),
                        p("vm-l2", "Premium Dress", 599, "Villaggio", true),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // BAHRAIN
    {
      id: "bahrain",
      name: "Bahrain",
      currency: "BHD",
      cities: [
        {
          id: "manama",
          name: "Manama",
          malls: [
            {
              id: "city-center-bh",
              name: "City Center Bahrain",
              location: "Manama",
              rating: 4.6,
              categories: [
                {
                  id: "fashion-ccb",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "trendy-ccb",
                      name: "Trendy",
                      products: [
                        p("ccb-t1", "Street Style", 89, "City Center BH", true),
                        p(
                          "ccb-t2",
                          "Modern Abaya",
                          179,
                          "City Center BH",
                          true,
                        ),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // SAUDI ARABIA
    {
      id: "saudi",
      name: "Saudi Arabia",
      currency: "SAR",
      cities: [
        {
          id: "riyadh",
          name: "Riyadh",
          malls: [
            {
              id: "kingdom",
              name: "Kingdom Centre",
              location: "Riyadh",
              rating: 4.9,
              categories: [
                {
                  id: "fashion-kc",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "haute-kc",
                      name: "Haute Couture",
                      products: [
                        p("kc-h1", "Designer Thobe", 599, "Kingdom", true),
                        p("kc-h2", "Luxury Abaya", 799, "Kingdom", true),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // KUWAIT
    {
      id: "kuwait",
      name: "Kuwait",
      currency: "KWD",
      cities: [
        {
          id: "kuwait-city",
          name: "Kuwait City",
          malls: [
            {
              id: "avenues",
              name: "The Avenues",
              location: "Kuwait City",
              rating: 4.8,
              categories: [
                {
                  id: "fashion-av",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "premium-av",
                      name: "Premium",
                      products: [
                        p("av-p1", "Designer Dishdasha", 399, "Avenues", true),
                        p("av-p2", "Luxury Perfume", 299, "Avenues", true),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // YEMEN
    {
      id: "yemen",
      name: "Yemen",
      currency: "YER",
      cities: [
        {
          id: "sanaa",
          name: "Sanaa",
          malls: [
            {
              id: "sanaa-mall",
              name: "Sanaa Mall",
              location: "Sanaa",
              rating: 4.2,
              categories: [
                {
                  id: "fashion-sm",
                  name: "Fashion",
                  subcategories: [
                    {
                      id: "traditional-sm",
                      name: "Traditional",
                      products: [
                        p("sm-t1", "Yemeni Thobe", 159, "Sanaa Mall", true),
                        p("sm-t2", "Jambiya", 399, "Sanaa Mall", false),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const getTotalMallItems = (mall: {
  categories: { subcategories: { products: any[] }[] }[];
}): number =>
  mall.categories.reduce(
    (t, c) => t + c.subcategories.reduce((s, sc) => s + sc.products.length, 0),
    0,
  );

export const getAllProducts = (): Product[] => {
  const all: Product[] = [];
  mallData.countries.forEach((co) =>
    co.cities.forEach((ci) =>
      ci.malls.forEach((m) =>
        m.categories.forEach((cat) =>
          cat.subcategories.forEach((sub) => all.push(...sub.products)),
        ),
      ),
    ),
  );
  return all;
};

export const getNewArrivals = (limit = 20): Product[] =>
  getAllProducts()
    .filter((p) => p.isNewArrival)
    .sort(
      (a, b) =>
        new Date(b.addedDate!).getTime() - new Date(a.addedDate!).getTime(),
    )
    .slice(0, limit);
