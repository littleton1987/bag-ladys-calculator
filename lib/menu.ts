import { MenuItem, BeveragePackage } from './types';

// Bag Lady's actual menu items
export const MENU_ITEMS: {
  entrees: MenuItem[];
  light: MenuItem[];
} = {
  entrees: [
    // Savage Fries (Craft Loaded Fries)
    {
      id: 'savage-1',
      name: "Chick N' Bacon Ranch Fries",
      description: 'Crispy chicken, smoky bacon, shredded cheddar and jack, ranch',
      costPerServing: 5.50,
      tags: ['crowd-pleaser', 'quick-serve', 'comfort', 'all-day'],
    },
    {
      id: 'savage-2',
      name: "Nashville Hot Chick N' Fries",
      description: 'Hot chicken, pickles, cheese, lettuce, spicy ranch, Nashville hot drizzle',
      costPerServing: 5.50,
      tags: ['crowd-pleaser', 'signature', 'comfort', 'festival', 'dinner'],
    },
    {
      id: 'savage-3',
      name: 'Smoked-Brisket Fries',
      description: 'Smoked brisket, bacon, cheese, green onions, onion ring, BBQ, honey gold drizzle',
      costPerServing: 6.00,
      tags: ['premium', 'comfort', 'dinner', 'corporate', 'wedding'],
    },
    {
      id: 'savage-4',
      name: 'Philly Fries',
      description: 'Shaved Angus steak, peppers and onions, nacho cheese, white American, spicy ranch drizzle',
      costPerServing: 6.00,
      tags: ['crowd-pleaser', 'comfort', 'dinner'],
    },
    {
      id: 'savage-5',
      name: 'Tex Mex Fries',
      description: 'Grilled chicken, Tex Mex mix, peppers and onions, cheddar-jack, lettuce, pico, spicy ranch',
      costPerServing: 5.50,
      tags: ['crowd-pleaser', 'quick-serve', 'all-day', 'festival'],
    },
    {
      id: 'savage-6',
      name: 'Vegan Fries',
      description: 'Meatless crumbles, black beans, spinach, peppers and onions, pico, plant-based cheddar and spicy ranch',
      costPerServing: 5.50,
      tags: ['vegetarian', 'light'],
    },
    // Meals
    {
      id: 'meal-1',
      name: 'The Skinny Boi Burger Meal',
      description: 'Two smash patties, double cheese, pickles, onions, Day One sauce, Day One Shaker Fries',
      costPerServing: 5.00,
      tags: ['crowd-pleaser', 'comfort', 'dinner', 'festival'],
    },
    {
      id: 'meal-2',
      name: "The Chick'N Tender Meal",
      description: 'Hand-breaded tenders, Texas toast, one dip, Day One Shaker Fries',
      costPerServing: 4.75,
      tags: ['crowd-pleaser', 'quick-serve', 'all-day', 'comfort'],
    },
    {
      id: 'meal-3',
      name: 'The Proper Wings Meal',
      description: '6 bone-in wings (up to two flavors), Texas toast, one dip, Day One Shaker Fries',
      costPerServing: 5.25,
      tags: ['crowd-pleaser', 'comfort', 'dinner', 'festival'],
    },
    {
      id: 'meal-4',
      name: 'The Flat Top Frank Meal',
      description: 'Grilled all-beef frank, unlimited toppings, Day One Shaker Fries',
      costPerServing: 4.25,
      tags: ['crowd-pleaser', 'quick-serve', 'all-day', 'festival'],
    },
  ],
  light: [
    {
      id: 'light-1',
      name: 'Day One Shaker Fries',
      description: 'Hand-cut fries with your choice of dust level: Day One Dust, Nacho Cheese Dust, or Fuego Dust',
      costPerServing: 3.00,
      tags: ['light', 'quick-serve', 'all-day', 'festival'],
    },
    {
      id: 'light-2',
      name: 'Funnel Cake Fries',
      description: 'Sweet funnel cake fries with optional strawberry, chocolate, or caramel drizzle',
      costPerServing: 3.50,
      tags: ['light', 'dessert', 'all-day', 'festival'],
    },
  ],
};

export const BEVERAGE_PACKAGE: BeveragePackage = {
  name: 'Day One Lemonade Program',
  options: ['Original', 'Strawberry', 'Peach', 'Watermelon/Strawberry'],
  extras: ['Pepsi', 'Water'],
  costPerServing: 2.00,
};
