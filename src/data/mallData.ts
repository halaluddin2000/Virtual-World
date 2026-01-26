// data.ts - Your mall data with TypeScript types
import { MallData } from "./types";

export const mallData: MallData = {
  countries: [
    {
      id: "uae",
      name: "United Arab Emirates",
      cities: [
        {
          id: "dubai",
          name: "Dubai",
          malls: [
            {
              id: "dubai_mall",
              name: "Dubai Mall",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 145 },
                    { id: "women", name: "Women", itemCount: 230 },
                    { id: "kids", name: "Kids", itemCount: 89 },
                  ],
                },
              ],
            },
            {
              id: "mall_emirates",
              name: "Mall of the Emirates",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 120 },
                    { id: "women", name: "Women", itemCount: 195 },
                    { id: "kids", name: "Kids", itemCount: 67 },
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
              id: "ajman_china_mall",
              name: "Ajman China Mall",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 85 },
                    { id: "women", name: "Women", itemCount: 112 },
                    { id: "kids", name: "Kids", itemCount: 43 },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "bangladesh",
      name: "Bangladesh",
      cities: [
        {
          id: "dhaka",
          name: "Dhaka",
          malls: [
            {
              id: "jamuna_future_park",
              name: "Jamuna Future Park",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 156 },
                    { id: "women", name: "Women", itemCount: 203 },
                    { id: "kids", name: "Kids", itemCount: 94 },
                  ],
                },
              ],
            },
            {
              id: "bashundhara_city",
              name: "Bashundhara City",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 142 },
                    { id: "women", name: "Women", itemCount: 187 },
                    { id: "kids", name: "Kids", itemCount: 76 },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "chittagong",
          name: "Chittagong",
          malls: [
            {
              id: "peninsula_chittagong",
              name: "Peninsula Chittagong",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 92 },
                    { id: "women", name: "Women", itemCount: 128 },
                    { id: "kids", name: "Kids", itemCount: 58 },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "sylhet",
          name: "Sylhet",
          malls: [
            {
              id: "ambarkhana",
              name: "Ambarkhana",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 73 },
                    { id: "women", name: "Women", itemCount: 95 },
                    { id: "kids", name: "Kids", itemCount: 48 },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "uk",
      name: "United Kingdom",
      cities: [
        {
          id: "london",
          name: "London",
          malls: [
            {
              id: "westfield_london",
              name: "Westfield London",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 178 },
                    { id: "women", name: "Women", itemCount: 245 },
                    { id: "kids", name: "Kids", itemCount: 102 },
                  ],
                },
              ],
            },
            {
              id: "westfield_stratford",
              name: "Westfield Stratford City",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 165 },
                    { id: "women", name: "Women", itemCount: 220 },
                    { id: "kids", name: "Kids", itemCount: 91 },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "manchester",
          name: "Manchester",
          malls: [
            {
              id: "trafford_centre",
              name: "Trafford Centre",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 134 },
                    { id: "women", name: "Women", itemCount: 189 },
                    { id: "kids", name: "Kids", itemCount: 78 },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "usa",
      name: "United States",
      cities: [
        {
          id: "new_york",
          name: "New York",
          malls: [
            {
              id: "hudson_yards",
              name: "Hudson Yards",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 198 },
                    { id: "women", name: "Women", itemCount: 276 },
                    { id: "kids", name: "Kids", itemCount: 112 },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "los_angeles",
          name: "Los Angeles",
          malls: [
            {
              id: "beverly_center",
              name: "Beverly Center",
              categories: [
                {
                  id: "fashion_apparel",
                  name: "Fashion & Apparel",
                  subcategories: [
                    { id: "men", name: "Men", itemCount: 156 },
                    { id: "women", name: "Women", itemCount: 213 },
                    { id: "kids", name: "Kids", itemCount: 87 },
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

// Helper function to calculate total items in a mall
export const getTotalMallItems = (mall: Mall): number => {
  return mall.categories.reduce((total, category) => {
    return (
      total +
      category.subcategories.reduce((catTotal, sub) => {
        return catTotal + sub.itemCount;
      }, 0)
    );
  }, 0);
};
