export const pages = {
  COVER: {
    title: 'The Complete Homestead Planner',
    subtitle: 'Plan your growing season, care for animals and equipment,\nand prepare your household for the unexpected.',
  },
  BED: {
    section: 'Garden', title: 'Garden bed layout',
    intro: 'Choose a scale that fits the bed and paths. Mark north with an arrow, outline the bed, then label each crop or use letters from the key.',
    fields: ['Bed / location', 'Season', 'W × L (ft or m)', '1 square equals'],
    key: ['Key', 'Crop / variety', 'Spacing (in or cm)', 'Plant count'],
    notes: 'Notes for next season',
    tip: 'In Homestead Keeper, reuse your bed layout next season and look back at what grew here.',
  },
  WATER: {
    section: 'Household readiness', title: 'Emergency water',
    intro: 'CDC recommends at least 1 US gallon per person per day for 3 days, and 2 weeks if possible. Adjust for your household and climate. Choose your own goal and use one unit throughout.',
    unit: ['US gallons', 'Liters'],
    demand: ['People', 'Per person daily', 'Extra per day', 'Daily total'],
    extras: 'Extra uses and assumptions',
    stock: ['Location / container', 'Count', 'Volume each', 'Total volume'],
    stockNote: 'Count × volume per container = total. Count kits once. Subtract animal shares only if included. Exclude doubtful water and review dates. Use 0 for a confirmed zero and ? for unknown.',
    result: [
      ['Desired stock', 'Daily total × goal days'],
      ['Days covered', 'Confirmed volume ÷ daily total'],
      ['Shortfall', 'Desired stock − confirmed volume, minimum 0'],
      ['Containers to add', 'Shortfall ÷ filled volume per container, round up'],
    ],
    source: ['CDC', 'How to Create an Emergency Water Supply', 'cdc.gov', 'https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html'],
  },
  FOOD: {
    section: 'Household readiness', title: 'Emergency food & calories',
    intro: 'Choose your own goal and daily needs. Check diets, water, fuel and refrigeration. Calories alone cannot establish nutritional adequacy.',
    needs: ['Person or group', 'People', 'kcal / person / day', 'Group kcal / day'],
    stock: ['Food / location', 'Qty + unit', 'Servings / unit', 'kcal / serving', 'Total kcal'],
    stockNote: 'Multiply packs × servings per pack × kcal per serving. For bulk or homegrown food, multiply edible weight by reliable kcal per matching weight, raw or cooked. For a direct rate per pack or weight, write it by the item and skip both serving columns.',
    result: [
      ['Goal calories', 'Daily kcal × goal days'],
      ['Days covered', 'Confirmed kcal ÷ daily kcal'],
      ['Shortfall', 'Goal kcal − confirmed kcal, minimum 0'],
    ],
    source: ['FDA', 'Serving Size on the Nutrition Facts Label', 'fda.gov', 'https://www.fda.gov/food/nutrition-facts-label/serving-size-nutrition-facts-label'],
    safety: ['FoodSafety.gov', 'Food Safety During Power Outage', 'foodsafety.gov', 'https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage'],
  },
  MANUAL: {
    section: 'Household operations', title: 'Household Operating Manual',
    intro: 'File one sheet per system, routine or emergency procedure. Use the sheet ID on your map and caretaker handoff. Continue long steps on MORE.',
    groups: [
      ['System or task', ['Name', 'Sheet ID / map key'], ['Location', 'Last reviewed'], ['Purpose', 'Responsible or authorized person']],
      ['Routine & instructions', ['Frequency or trigger', 'Normal condition'], ['Supplies or equipment and where to find them'], ['Approved steps or instruction reference', 4]],
      ['When to get help', ['When to stop and seek professional help', 2], ['Service provider / phone', 'Emergency contact / phone'], ['Notes and related handoff or record', 2]],
    ],
    guidance: 'For equipment and utilities, follow the manufacturer’s or provider’s instructions. Leave work requiring authorization or training to a qualified professional.',
  },
  APP: {
    section: 'Homestead Keeper', title: 'Pick up where you left off',
    intro: 'Start with one record you’ll want again. A bed layout, a flock’s egg count or a service date gives you a place to begin next season.',
    benefits: [
      ['Plan the next bed', 'See earlier plantings and harvests, then reuse the layout for a new growing season.'],
      ['Track animal care', 'Keep feeding, weight and production records together. Log feed use against linked inventory as you go.'],
      ['Schedule service', 'Keep the work history with each piece of equipment and schedule a reminder for the next check.'],
    ],
    tiers: [
      ['Free', 'Up to 20 items, log entries, calendar, reminders and the built-in demo.'],
      ['Pro', 'Unlimited items, PDF and CSV exports, attachments, QR labels and advanced recurring schedules.'],
    ],
  },
};
