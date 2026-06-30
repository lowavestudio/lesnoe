const fs = require('fs');
const path = require('path');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const pages = [
  { path: 'about', title: 'О базе' },
  { path: 'rooms', title: 'Номерной фонд' },
  { path: 'food', title: 'Питание' },
  { path: 'entertainment', title: 'Развлечения' },
  { path: 'health', title: 'СПА комплекс' },
  { path: 'semeyniy-otdih', title: 'Семейный отдых' },
  { path: 'sport', title: 'Спортивное поле' },
  { path: 'social-events', title: 'Торжественные мероприятия' },
  { path: 'conf-and-sem', title: 'Конференции и семинары' },
  { path: 'prices', title: 'Цены' },
  { path: 'gallery', title: 'Фотогалерея' },
  { path: 'map', title: 'Как добраться' },
  { path: 'deals', title: 'Акции' },
  { path: 'partners', title: 'Партнерам' },
  { path: 'contacts', title: 'Контакты' },
  { path: 'news', title: 'Новости' }
];

async function scrapeAndInject() {
  for (const page of pages) {
    try {
      console.log(`Fetching ${page.path}...`);
      const response = await fetch(`https://www.vlesu74.ru/${page.path}/`);
      const html = await response.text();
      const dom = new JSDOM(html);
      const doc = dom.window.document;
      
      let contentHtml = '';
      
      // Try to find the main content. The old site uses NetCat CMS
      const contentBlocks = doc.querySelectorAll('.nc_list.nc_text, .text_content, .content-text, .tpl-main-text, .item_text, .text_block');
      
      if (contentBlocks.length > 0) {
        contentBlocks.forEach(block => {
          contentHtml += block.innerHTML;
        });
      } else {
        // Fallback: try to find any large paragraph blocks
        const paragraphs = doc.querySelectorAll('p');
        const validParagraphs = Array.from(paragraphs).filter(p => p.textContent.trim().length > 50 && !p.closest('header') && !p.closest('footer'));
        
        validParagraphs.forEach(p => {
          contentHtml += `<p>${p.innerHTML}</p>`;
        });
      }
      
      if (!contentHtml) {
        contentHtml = "<p>Информация временно недоступна или перенесена.</p>";
      }
      
      // Clean up the html
      contentHtml = contentHtml.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      contentHtml = contentHtml.replace(/style="[^"]*"/gi, ''); // remove inline styles
      contentHtml = contentHtml.replace(/class="[^"]*"/gi, ''); // remove old classes
      
      // Wrap content to look nice
      const styledContent = `<div class="content-wrapper" style="max-width: 800px; margin: 0 auto; text-align: left; font-size: 1.1rem; line-height: 1.8;">${contentHtml}</div>`;

      // Read local index.html
      const localFile = path.join(__dirname, page.path, 'index.html');
      let localHtml = fs.readFileSync(localFile, 'utf8');
      
      // Replace the placeholder
      localHtml = localHtml.replace(
        '<p class="section-subtitle">Контент страницы находится в разработке, но скоро здесь появится полная информация с оригинального сайта.</p>',
        styledContent
      );
      
      fs.writeFileSync(localFile, localHtml);
      console.log(`Updated ${page.path}/index.html with real content`);
      
    } catch (err) {
      console.error(`Failed to scrape ${page.path}:`, err);
    }
  }
}

scrapeAndInject();
