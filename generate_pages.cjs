const fs = require('fs');
const path = require('path');

const pages = [
  { path: 'about', title: 'О базе', heading: 'О базе отдыха' },
  { path: 'rooms', title: 'Номерной фонд', heading: 'Номерной фонд' },
  { path: 'food', title: 'Питание', heading: 'Рестораны и питание' },
  { path: 'entertainment', title: 'Развлечения', heading: 'Развлечения' },
  { path: 'health', title: 'СПА комплекс', heading: 'СПА комплекс' },
  { path: 'semeyniy-otdih', title: 'Семейный отдых', heading: 'Семейный отдых' },
  { path: 'sport', title: 'Спортивное поле', heading: 'Спортивное поле' },
  { path: 'social-events', title: 'Торжественные мероприятия', heading: 'Мероприятия' },
  { path: 'conf-and-sem', title: 'Конференции и семинары', heading: 'Конференции' },
  { path: 'prices', title: 'Цены', heading: 'Цены на услуги' },
  { path: 'gallery', title: 'Фотогалерея', heading: 'Фотогалерея' },
  { path: 'map', title: 'Как добраться', heading: 'Как добраться до базы' },
  { path: 'deals', title: 'Акции', heading: 'Спецпредложения и акции' },
  { path: 'partners', title: 'Партнерам', heading: 'Партнерам' },
  { path: 'contacts', title: 'Контакты', heading: 'Наши контакты' },
  { path: 'news', title: 'Новости', heading: 'Новости базы' }
];

const template = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

// Extract header and footer
const headerMatch = template.match(/([\s\S]*?)<main>/);
const footerMatch = template.match(/<\/main>([\s\S]*)/);

if (!headerMatch || !footerMatch) {
  console.error("Could not parse index.html template");
  process.exit(1);
}

const headerPart = headerMatch[1];
const footerPart = footerMatch[1];

pages.forEach(page => {
  const dir = path.join(__dirname, page.path);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }

  // Adjust paths in header and footer
  // Since we are moving 1 directory deep, absolute paths like /style.css work fine
  // but we need to update title
  let localHeader = headerPart.replace('<title>Лесное Поместье | База отдыха на Урале</title>', `<title>${page.title} | Лесное Поместье</title>`);
  
  // Also we want navbar to be styled correctly not overlapping if there is no hero section.
  // We can add a class to body or just add padding to main.
  localHeader = localHeader.replace('<body>', '<body class="inner-page">');

  const content = `
    <main style="padding-top: 100px; min-height: 70vh;">
      <section class="section">
        <div class="container text-center fade-in-scroll">
          <span class="section-tag">${page.title}</span>
          <h1 class="section-title" style="font-size: 3rem; margin-top: 1rem;">${page.heading}</h1>
          <p class="section-subtitle">Контент страницы находится в разработке, но скоро здесь появится полная информация с оригинального сайта.</p>
        </div>
      </section>
    </main>
  `;

  const fullHtml = localHeader + content + footerPart;

  fs.writeFileSync(path.join(dir, 'index.html'), fullHtml);
  console.log(`Generated /${page.path}/index.html`);
});
