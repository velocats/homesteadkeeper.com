export const guideTitle = 'Homestead Keeper — Planner Companion Guide';

// Values follow the field order in content.mjs. Only the guide supplies answers.
export const examples = {
  BED: {
    intro: 'Willow Lane is a fictional household. Follow the seven completed sheets in this guide, then use your own dimensions, supplies and routines on the blank worksheets.',
    fields: ['Kitchen garden', 'Spring', '4 × 8 ft', '1 ft'],
    key: [['A', 'Peas', '3 in', '16'], ['B', 'Leaf lettuce', '12 in', '16']],
    notes: 'Keep the path open along the south side. Check how much shade the pea trellis casts before planting the next bed.',
    steps: [
      ['Set the scale', 'Divide each bed dimension by the length of one square. At 1 ft per square, draw 8 squares across and 4 down. The path sits outside the bed.'],
      ['Use the crop key', 'Split the bed into two 4 ft blocks. A has one 48-inch row of peas along the north edge. At 3 inches apart, that gives 16 planting positions. B has four rows of four lettuce plants. Check your seed packet for spacing.'],
    ],
  },
  WATER: {
    intro: 'Willow Lane chooses a seven-day goal for two adults. The household uses US gallons throughout and keeps animal water in a separate supply.',
    demand: ['2', '1 gal', '0 gal', '2 gal'],
    extras: 'The daily allowance covers all planned household uses. No extra water is added.',
    stock: [['Pantry jugs', '4', '2 gal', '8 gal'], ['Emergency kit bottles', '4', '0.5 gal', '2 gal']],
    totals: ['10 gal', '2 gal'],
    results: ['14 gal', '5 days', '4 gal', '2 containers'],
    steps: [
      ['Work out the target', '2 people × 1 gallon each + 0 extra = 2 gallons per day. Multiply by 7 days to get 14 gallons.'],
      ['Count the kit once', '8 pantry gallons + 2 kit gallons = 10 gallons. Adding the kit again would overstate coverage by one day. Divide 10 by 2 for 5 full days.'],
      ['Close the gap', '14 − 10 = 4 gallons. At 2 gallons per container, add 2 containers. Round a fractional container count up.'],
    ],
  },
  FOOD: {
    intro: 'The two adults choose a seven-day goal. These daily estimates illustrate the arithmetic. Check water, fuel and dietary fit. Calories alone cannot establish nutritional adequacy.',
    needs: [['Adult A', '1', '1,900', '1,900'], ['Adult B', '1', '2,100', '2,100']],
    daily: '4,000',
    stock: [['Oats / pantry', '6', '4', '150', '3,600'], ['Rice / pantry', '8', '10', '160', '12,800'], ['Beans / kit', '10', '3', '120', '3,600']],
    totals: ['Water and cooking fuel confirmed', '20,000 kcal'],
    results: ['28,000 kcal', '5 days', '8,000 kcal'],
    steps: [
      ['Read each label', '6 packs of oats × 4 servings × 150 kcal = 3,600 kcal. Add rice and beans once each. The three rows total 20,000 kcal.'],
      ['Compare with the goal', '1,900 + 2,100 = 4,000 kcal/day. Divide 20,000 by 4,000 for 5 days. The 7-day target is 28,000 kcal, leaving 8,000 kcal to add.'],
      ['Bulk food', 'With a sample dry label of 320 kcal per 100 g, 4 kg = 4,000 g. Compute 4,000 ÷ 100 × 320 = 12,800 kcal. Replace the rice row. Verify the rate and match the food’s raw or cooked state.'],
    ],
  },
  MANUAL: {
    intro: 'Give the system a permanent map key. Willow Lane uses W1 on the map and handoff so a caretaker can find the routine, the authorized contact and the point to call for help.',
    rows: [
      ['Water service and leak reporting', 'W1 · Ground floor'],
      ['Utility closet beside the laundry room', '16 May 2026'],
      ['Report water damage promptly', 'Alex Lee · property manager'],
      ['Weekly check or report of a leak', 'Dry floor, no visible drips'],
      ['Property map and provider card in the kitchen binder, tab W1'],
      ['From a safe location, note where the problem was seen and when.', 'Call the property manager and report those details.', 'The property manager arranges service with the provider.', 'Record the call time and follow-up in the household log.'],
      ['If water is pooling or the area appears unsafe, stay clear and call for help.', 'Only the authorized provider handles the equipment.'],
      ['Valley Water · 202-555-0142', 'Alex Lee · 202-555-0169'],
      ['Caretaker handoff, kitchen binder, front pocket. Check the contact card', 'each spring and after any change of provider.'],
    ],
  },
};

examples.FEED = {
  intro: 'Willow Lane checks four hens against a seven-day goal. These are observed group amounts for this fictional flock. Confirm your own rates with a caretaker or veterinarian.',
  values: [
    ['4 hens', 'Layer feed · lb', 'US gal'],
    [['Feed', '4', '0.25 lb', '1 lb'], ['Water', '4', '0.125 gal', '0.5 gal']],
    [['Feed · F1', '6 lb', '7 lb', '6', '1 lb'], ['Water · W2', '4 gal', '3.5 gal', '8', '0 gal']],
    ['Feed · 6 days', 'Flock caretaker', '16 May'],
    ['Keep the flock’s water separate from the 10 gallons assigned to people.'],
  ],
  steps: [
    ['Feed', '4 × 0.25 lb = 1 lb per day. Six pounds lasts six days. The week requires 7 lb, leaving 1 lb to add.'],
    ['Water', '4 ÷ 0.5 = 8 days. Feed runs out first. Do not multiply a group total by four again.'],
  ],
};
examples.POWER = {
  intro: 'Willow Lane estimates a week without grid power. Use documented consumption for your own load. The figures here illustrate the calculation only.',
  values: [
    ['Gasoline · US gal','G1','4 gal'],
    [['Generator', '2','0.5 gal','1 gal']],
    ['1 gal','7 gal','4 days','3 gal'],
    [['Light','5','4','20']],
    ['100','20','5','16 May'],
    ['Use the alternate location if essential loads cannot be supported.'],
  ],
  steps: [
    ['Generator', 'Two hours × 0.5 gal per hour = 1 gal/day. Four gallons cover four days. The gap to seven days is three gallons.'],
    ['Separate battery', '5 watts × 4 hours = 20 Wh per day. A usable 100 Wh covers five days of lighting without recharge.'],
  ],
};
examples.RESTOCK = {
  intro: 'The 14-gallon goal includes all four kit gallons. If only two were included, the kit would add two. If entirely separate, it would add four.',
  values: [
    ['Water · US gal','Water lot D1','10','12'],
    [['Household goal','14','0','14'],['Emergency kit','4','4','0']],
    ['14','16'],
    ['16','6 gal','2 gal','3'],
    [['Move to kit','2 gal','Alex','16 May','Yes'],['Refill stock','6 gal','Alex','17 May','Pending']],
    ['Confirm container condition before filling. Recount after the purchase.'],
  ],
  steps: [
    ['Reassign first', 'Two of the ten gallons are already in the kit. Move two more to meet its four-gallon target. The household still has ten gallons.'],
    ['Buy the difference', 'The kit adds zero to 14. The desired minimum raises the target to 16. Subtract 10 once. Buy three 2-gallon containers.'],
  ],
};
