import { pages } from './content.mjs';
import { examples, guideTitle } from './guide.mjs';
import { worksheets } from './worksheets.mjs';

const shared = [
  ['Household readiness','PEOPLE RISK GOAL'],
  ['Food & water','FOOD PANTRY WATER STORE'],
  ['Animals & power','PET FEED POWER'],
  ['Supplies & kits','STOCK ROTATE RESTOCK KIT AID'],
  ['Emergency plans','CONTACT LEAVE STAY DOCS'],
  ['Household instructions','MANUAL MORE CARE CHECK'],
];

const complete = [
  ['The homestead year','HOME YEAR SPRING SUMMER FALL WINTER MONTH WEATHER'],
  ['Garden','GROW BED SEED CROP'],
  ['Animal care','HERD ANIMAL BREED YIELD EGGS'],
  ['Orchard, bees & preservation','ORCHARD TREE HIVE BATCH'],
  ['Property & equipment','MAP ASSET SERVICE MAINT WOODS LAND SYSTEM'],
  ['Projects & money','PROJECT MONEY'],
  ...shared,
  ['Year-end review','REVIEW NOTES'],
  ['Going digital','APP'],
];

const preparedApp = {
  ...pages.APP,
  title: 'Keep your supplies in view',
  intro: 'Start with one shelf. Record what you keep there and set a reminder to check it again.',
  benefits: [
    ['Find supplies', 'Group items in Inventory and check recent activity when you update a count.'],
    ['Keep a record', 'Use Emergency Prep for emergency records and Food & Pantry for stored food. Search for preservation batches as you review the shelves.'],
    ['Plan the next check', 'Attach a checklist to a reminder for the next kit review. See overdue work on Today.'],
  ],
};

function edition(title,file,groups,household=false) {
  const definitions = {...pages,...worksheets,APP:household ? preparedApp : pages.APP};
  const ids = household ? ['COVER','INDEX'] : ['COVER','WELCOME','INDEX'];
  const contents = groups.map(([heading,list]) => {
    const entries = list.split(' ').map(id => {
      definitions[id].section ??= heading;
      ids.push(id);
      return {id,title:definitions[id].title,number:ids.length};
    });
    return {heading,entries};
  });
  return {title,file,contents,household,ids,definitions};
}

export const documents = [
  edition(pages.COVER.title,'Complete-Homestead-Planner.pdf',complete),
  edition('The Household Preparedness Planner','Household-Preparedness-Planner.pdf',
    [...shared,['Going digital','APP']],true),
  {title:guideTitle,file:'Homestead-Keeper-Planner-Companion-Guide.pdf',
    ids:['BED','WATER','FOOD','FEED','POWER','RESTOCK','MANUAL'],examples,definitions:{...pages,...worksheets}},
];
