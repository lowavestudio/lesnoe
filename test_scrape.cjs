const jsdom = require("jsdom");
const { JSDOM } = jsdom;

async function testFetch() {
  try {
    const response = await fetch('https://www.vlesu74.ru/about/');
    const html = await response.text();
    const dom = new JSDOM(html);
    const doc = dom.window.document;
    
    // Attempt to find the main content block
    // Let's print out some IDs or classes of large divs
    const divs = Array.from(doc.querySelectorAll('div')).filter(d => d.textContent.includes('В нашем поместье мы создали'));
    
    if (divs.length > 0) {
      // Find the most specific div (the one with the fewest child nodes or smallest text length)
      const specific = divs.sort((a,b) => a.textContent.length - b.textContent.length)[0];
      console.log("Found container class:", specific.className);
      console.log("Found container id:", specific.id);
      console.log("HTML preview:\n", specific.innerHTML.substring(0, 500));
    } else {
      console.log("Could not find the text.");
    }
  } catch (err) {
    console.error(err);
  }
}

testFetch();
