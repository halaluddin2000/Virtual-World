export interface Mall {
  name: string;
  categories: {
    "Fashion & Apparel": string[];
  };
}

export interface City {
  name: string;
  malls: Mall[];
}

export interface Country {
  name: string;
  cities: City[];
}

export const locationData: Country[] = [
  {
    name: "United Arab Emirates",
    cities: [
      {
        name: "Dubai",
        malls: [
          {
            name: "Dubai Mall",
            categories: {
              "Fashion & Apparel": ["Men", "Women"],
            },
          },
        ],
      },
      {
        name: "Ajman",
        malls: [
          {
            name: "Ajman China Mall",
            categories: {
              "Fashion & Apparel": ["Men", "Women"],
            },
          },
        ],
      },
    ],
  },
  {
    name: "Bangladesh",
    cities: [
      {
        name: "Dhaka",
        malls: [
          {
            name: "Jamuna Future Park",
            categories: {
              "Fashion & Apparel": ["Men", "Women"],
            },
          },
        ],
      },
      {
        name: "Chittagong",
        malls: [
          {
            name: "Sanmar Ocean City",
            categories: {
              "Fashion & Apparel": ["Men", "Women"],
            },
          },
        ],
      },
    ],
  },
  {
    name: "United Kingdom",
    cities: [
      {
        name: "London",
        malls: [
          {
            name: "Westfield London",
            categories: {
              "Fashion & Apparel": ["Men", "Women"],
            },
          },
        ],
      },
    ],
  },
];
