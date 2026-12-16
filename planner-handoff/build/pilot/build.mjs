import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { site } from '../../../src/data/site.ts';
import { planners, companionPath, sheets } from '../../../src/data/printables.ts';
import { documents } from './editions.mjs';
import { render } from './layout.mjs';
import { drawLandscape } from './landscape.mjs';

// macOS Core Image encodes the same destination as the clickable badge.
const qr = execFileSync('osascript', ['-l', 'JavaScript', '-e', `
  ObjC.import('AppKit')
  ObjC.import('CoreImage')
  const filter = $.CIFilter.filterWithName('CIQRCodeGenerator')
  filter.setValueForKey($(${JSON.stringify(site.appStoreUrl)}).dataUsingEncoding($.NSUTF8StringEncoding),'inputMessage')
  const bitmap = $.NSBitmapImageRep.alloc.initWithCIImage(filter.outputImage)
  const data = bitmap.representationUsingTypeProperties($.NSBitmapImageFileTypePNG,$({}))
  ObjC.unwrap(data.base64EncodedStringWithOptions(0))
`], {encoding:'utf8'}).trim();



const browser = await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {channel:'chrome'});
try {
  const paths = [planners.complete.pdf, planners.preparedness.pdf, companionPath];
  for (const [index, document] of documents.entries()) {
    const pdf = await build(document);
    await writeFile(new URL('../../'+document.file,import.meta.url),pdf);
    await saveResource(paths[index],pdf,index < 2);
  }
  for (const sheet of sheets) {
    const ids = sheet.id === 'MANUAL' ? ['MANUAL','MORE'] : [sheet.id];
    const pdf = await build({title:sheet.name,ids,definitions:documents[0].definitions});
    await saveResource('/planner/'+sheet.slug+'.pdf',pdf,true);
  }
} finally {
  await browser.close();
}

async function saveResource(path,pdf,preview) {
  const destination = new URL('../../../public'+path,import.meta.url);
  await writeFile(destination,pdf);
  if (preview) {
    const image = execFileSync('pdftoppm',['-singlefile','-scale-to','1400','-jpeg','-jpegopt','quality=88',fileURLToPath(destination)]);
    const name = path.split('/').pop().replace('.pdf','.jpg');
    await writeFile(new URL('preview/'+name,destination),image);
  }
}

async function build(documentConfig) {
  const tab = await browser.newPage();
  await tab.emulateMedia({media:'print'});
  const base = new URL('.',import.meta.url);
  await tab.goto(new URL('print.css',base).href);
  await tab.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <title>${documentConfig.title}</title>
    <link rel="stylesheet" href="print.css"></head><body>${render(documentConfig,qr)}</body></html>`);
  for (const canvas of await tab.locator('canvas').all()) await canvas.evaluate(drawLandscape);
  const errors = await tab.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, image => image.decode()));
    const errors = [];
    for (const article of document.querySelectorAll('article')) {
      const frame = article.getBoundingClientRect();
      const children = Array.from(article.children);
      const gap = Math.min(...children.slice(1).map((node,i) =>
        node.getBoundingClientRect().top - children[i].getBoundingClientRect().bottom));
      if (gap < 5) errors.push(article.className+' gap '+gap+' spare '+(frame.bottom-38-children.at(-1).getBoundingClientRect().bottom));
      for (const node of article.querySelectorAll('*')) {
        const rect = node.getBoundingClientRect();
        if (rect.right > frame.right-75 || rect.bottom > frame.bottom-37 || node.scrollWidth>node.clientWidth+2)
          errors.push(article.className+' '+node.tagName+' '+node.textContent.slice(0,25));
      }
    }
    return errors;
  });
  if (errors.length) throw new Error(errors.slice(0,18).join(', '));
  const pdf = await tab.pdf({preferCSSPageSize:true,printBackground:true,tagged:true});
  const titles = await tab.locator('article h1').allTextContents();
  if (documentConfig.ids[0] === 'COVER') titles[0] = documentConfig.title;
  const navigation = {
    title: documentConfig.title,
    subject: documentConfig.examples ? 'Worked worksheet examples' : 'Printable planning worksheets',
    titles, sections: documentConfig.contents ?? [],
  };
  const script = fileURLToPath(new URL('bookmarks.py',base));
  const result = execFileSync(process.env.PLANNER_PYTHON || 'python3', [script,JSON.stringify(navigation)],
    {input:pdf,maxBuffer:16*1024*1024});
  await tab.close();
  return result;
}
