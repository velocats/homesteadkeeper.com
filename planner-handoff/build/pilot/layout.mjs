import { companionPath } from '../../../src/data/printables.ts';
import { pages } from './content.mjs';
import { site } from '../../../src/data/site.ts';

const guideLink = `<a href="${site.url}${companionPath}">Planner Companion Guide</a>`;
const logo = '<img class="logo" src="../../../public/assets/homestead-keeper-logo-128.png" alt="">';
const landscape = '<canvas width="2500" height="900" aria-hidden="true"></canvas>';
const join = items => items.join('');
const lines = count => '<div class="line"></div>'.repeat(count);
const group = (title, body) => `<section><h2>${title}</h2>${body}</section>`;
const checks = options => join(options.map(item => `<span class="check">${item}</span>`));
const note = text => `<p class="note">${text}</p>`;
const fields = (labels, values = []) => `<div class="row">${join(labels.map((label,i) =>
  `<div class="field">${label}<div class="line">${values[i] ?? ''}</div></div>`))}</div>`;
const source = ([name,title,domain,url]) => `<a href="${url}">${name} · ${title}${name.toLowerCase() === domain ? '' : ' · '+domain}</a>`;

function table(headers, count, rows) {
  const entries = rows ?? Array.from({length:count}, () => headers.map(() => ''));
  const body = entries.map(row => {
    if (row.length !== headers.length) throw new Error('Check table fields: '+headers.join(', '));
    return `<tr>${join(row.map(value => `<td>${value}</td>`))}</tr>`;
  });
  return `<table><thead><tr>${join(headers.map(label => `<th>${label}</th>`))}</tr></thead>
    <tbody>${join(body)}</tbody></table>`;
}

function header(page, example, title) {
  const right = example ? 'Willow Lane' : 'Date __________________';
  return `<header><div class="bar">${example ? title : page.section}
    ${page.tiers ? '' : `<span>${right}</span>`}</div>
    <h1>${page.title}</h1><p>${example?.intro ?? page.intro}</p></header>`;
}

function walkthrough(example) {
  return `<aside>${join(example.steps.map(([heading, body]) =>
    `<p><strong>${heading}.</strong> ${body}</p>`))}</aside>`;
}

function bed(page, example) {
  const diagram = example
    ? '<div class="diagram"><div class="mini"><strong>A</strong><strong>B</strong></div><span>↑ N</span><div class="path">South path</div></div>'
    : '<div class="grid"></div>';
  return fields(page.fields, example?.fields) + diagram
    + group('Crop key', table(page.key, 5, example?.key))
    + group(page.notes, example ? `<p class="answer">${example.notes}</p>` : lines(2))
    + (example ? walkthrough(example) : `<p class="tip">${page.tip}</p>`);
}

function calculation(page, example) {
  const water = page === pages.WATER;
  const units = water ? '<b>Unit</b>'+checks(page.unit) : '<span>Calories = kcal</span>';
  const goal = example
    ? `<div class="goal">Goal · 7 days <span>${water ? page.unit[0] : 'Calories = kcal'}</span></div>`
    : `<div class="goal"><b>Goal (days)</b>${goalOptions()}${units}</div>`;
  const demand = water
    ? fields(page.demand,example?.demand)
      + note('Multiply people by the daily rate, then add extra uses once. 1 US gal ≈ 3.785 L.')
      + fields([page.extras],[example?.extras])
    : table(page.needs,3,example?.needs)
      + note(`Multiply each group’s count by its rate. Add all groups. &nbsp; <b>Daily kcal ${example?.daily ?? '______________'}</b>`);
  const stock = note(page.stockNote) + table(page.stock,water ? 5 : 4,example?.stock)
    + (water || example ? '' : note('Count usable food once, including kits. Review dates and exclude questionable food. Use ? for missing data and 0 for a confirmed zero.'))
    + fields(water ? ['Confirmed volume · sum of totals', 'Filled volume per new container']
      : ['Missing data / preparation limits','Confirmed kcal · sum of totals'], example?.totals);
  const results = join(page.result.map(([label, formula],i) =>
    `<div class="calc"><b>${label}</b><span>${formula}</span><div class="line">${example?.results[i] ?? ''}</div></div>`));
  const rounding = note('Round days down. For partial counts, label days “at least” and the gap “up to”. Use ? if daily need or all stock is unknown. Divide only by positive amounts.');
  return goal + group(water ? 'Daily water needs' : 'Daily household needs',demand)
    + group(water ? 'Stored drinking water' : 'Stored food · calories by quantity', stock + (example ? '' : note(`For more rows, carry the subtotal into ${water ? 'STORE' : 'PANTRY'}. Use only the final running total above. Never add its lots twice.`)))
    + group('Coverage & shortfall', results + (example ? '' : rounding))
    + (example ? walkthrough(example) : '')
    + `<div class="sources">${source(page.source)}${water ? '' : '<br>'+source(page.safety)+' · <a href="https://fdc.nal.usda.gov/">USDA FoodData Central · fdc.nal.usda.gov</a>'}</div>`;
}

function manual(page, example) {
  let index = 0;
  return join(page.groups.map(([title,...rows]) => group(title, join(rows.map(row => {
    const values = example?.rows[index++] ?? [];
    const count = typeof row[1] === 'number' ? row[1] : 1;
    const columns = row.filter(label => typeof label === 'string').map((label, column) => {
      const entries = count > 1 ? values : [values[column]];
      return `<div class="field">${label}${join(Array.from({length:count}, (_,i) => `<div class="line">${entries[i] || ''}</div>`))}</div>`;
    });
    return `<div class="row">${join(columns)}</div>`;
  }))))) + note(page.guidance);
}

function app(page, qr) {
  const list = pairs => join(pairs.map(([title, body]) => `<div><h2>${title}</h2><p>${body}</p></div>`));
  return `<div class="benefits">${list(page.benefits)}</div>
    <div class="tiers">${list(page.tiers)}</div>
    <div class="download"><div><h2>Try Homestead Keeper</h2><p>For iPhone, iPad and Mac</p>
    <a href="${site.appStoreUrl}"><img class="badge" src="../../../public/assets/app-store-badge-black.svg" alt="Download on the App Store"></a>
    <a href="${site.url}">homesteadkeeper.com</a></div>
    <a class="qr" href="${site.appStoreUrl}"><img src="data:image/png;base64,${qr}" alt="">Scan for the App Store</a></div>${landscape}`;
}

function goalOptions() {
  return checks(['3','7','14','30','60','90','Other _____']);
}

function worksheet(page, example) {
  let index = 0;
  const blocks = page.blocks.map(block => {
    if (block.text) return note(block.text);
    if (block.url) return `<div class="sources"><a href="${block.url}">${block.label}</a></div>`;
    if (block.grid) return '<div class="grid"></div>';
    if (block.goal) return example ? '<div class="goal">Goal · 7 days</div>'
      : `<div class="goal"><b>Goal (days)</b>${goalOptions()}</div>`;
    const answers = example?.values[index++];
    if (block.labels) return fields(block.labels,answers);
    if (block.columns) return group(block.title,table(block.columns,block.count,answers));
    return group(block.title,answers ? `<p class="answer">${join(answers)}</p>` : lines(block.count));
  });
  return join(blocks) + (example ? walkthrough(example) : '');
}

function welcome() {
  return `<header><div class="bar">Getting started</div><h1>Start with this season</h1>
    <p>Choose one part of your homestead you want to understand better. A single bed, a week of chores or a shelf of food is enough to begin.</p></header>
    ${group('Build a binder that fits your place','<p>Print the sheets you need at actual size on US Letter. Keep current instructions at the front. File repeat records by season or subject. The short code at the bottom identifies each sheet across editions.</p>')}
    ${group('Give each record a home','<p>Label trees, beds, equipment and lots with a name or number. Use the same label on the map, in your logs and on the caretaker handoff. Keep private records secure.</p>')}
    ${group('Count supplies once','<p>Keep one dated count for each lot. Use PANTRY for food, STORE for water and STOCK for feed, fuel and supplies. Equipment and kits can share references to stock. They do not create extra units.</p>')}
    ${group('Carry a balance forward','<p>Number repeat sheets. Copy the prior balance once, add new rows and pass only the final total to the calculator. Keep units consistent. Mark unknown values ? and confirmed zero 0.</p>')}
    ${group('Come back to the plan','<p>Set a review date. Compare planned and actual work, move unfinished tasks forward and keep a record of what helped. For illustrated walkthroughs, see the optional '+guideLink+'.</p>')}
    <a href="#INDEX">Open the contents →</a>`;
}

function contents(doc) {
  const groups = doc.contents.map(({heading,entries}) =>
    group(heading,join(entries.map(({id,title,number}) =>
      `<a href="#${id}">${title}<span>${number}</span></a>`))));
  const split = doc.household ? 4 : 6;
  return `<header><div class="bar">Find a sheet</div><h1>${doc.household ? 'Getting started & contents' : 'Contents'}</h1></header>
    ${doc.household ? '<p>Start with one likely disruption. Count what you have and choose a goal you can work toward. Skip animal or equipment sheets you do not need. Select a title to jump to its worksheet.</p>' : ''}
    <div class="directory"><div>${join(groups.slice(0,split))}</div><div>${join(groups.slice(split))}</div></div>
    ${doc.household ? '<p>Use one ID per lot and count kit stock once. Reprint inventory pages as needed. Carry forward the last balance and transfer only the final total. Keep contact sheets secure. The optional '+guideLink+' walks through the calculations.</p>' : ''}`;
}

function cover(doc) {
  const subtitle = doc.household ? 'Plan for disruptions, check your supplies and keep<br>important household instructions together.' : pages.COVER.subtitle;
  const heading = doc.household ? 'The Household&nbsp;<br>Preparedness' : 'The Complete&nbsp;<br>Homestead';
  return `<article class="COVER${doc.household ? ' household' : ''}"><div class="brand">${logo} Homestead Keeper</div>
    <h1>${heading}&nbsp;<br><i>Planner</i></h1><p>${subtitle}</p>${landscape}
    <div class="owner">This planner belongs to ${lines(1)}</div></article>`;
}

export function render(doc, qr) {
  return join(doc.ids.map((id,i) => {
    if (id === 'COVER') return cover(doc);
    const page = doc.definitions[id];
    const example = doc.examples?.[id];
    const renderer = {BED:bed,WATER:calculation,FOOD:calculation,MANUAL:manual,APP:() => app(page,qr)}[id] ?? worksheet;
    let body;
    if (id === 'WELCOME') body = welcome();
    else if (id === 'INDEX') body = contents(doc);
    else body = header(page,example,doc.title) + renderer(page,example);
    const code = ['SPRING','SUMMER','FALL','WINTER'].includes(id) ? 'SEASON · '+id : id;
    const label = example ? 'Fictional example · '+id : page && id !== 'APP' ? code : '';
    return `<article id="${id}" class="${id}${example ? ' guide' : ''}${page?.blocks ? ' record' : ''}${doc.household ? ' household' : ''}">${body}
      <footer>${logo}<a href="${site.url}">homesteadkeeper.com</a><span>${label}</span><b>${i+1}</b></footer></article>`;
  }));
}
