import { useEffect, useMemo, useState } from 'react';

import logoMark from './assets/lamia/лого.png';
import logoText from './assets/lamia/лого текст.png';
import livingRoom from './assets/lamia/гостинная.webp';
import livingRoomHeader from './assets/lamia/гостиная хэдер.webp';
import kitchenOne from './assets/lamia/кухня.webp';
import kitchenTwo from './assets/lamia/кухня2.webp';
import bedroomOne from './assets/lamia/спальня1.webp';
import bedroomTwo from './assets/lamia/спальня2.webp';
import wardrobe from './assets/lamia/гардероб.webp';
import hallwayOne from './assets/lamia/прихожая.webp';
import hallwayTwo from './assets/lamia/прихожая1.webp';
import bathroom from './assets/lamia/санузел.webp';
import kitchenCatalog from './assets/lamia/кухня каталог.webp';
import bedroomCatalog from './assets/lamia/спалья каталог.webp';
import wardrobeCatalog from './assets/lamia/гардероб каталог.webp';
import bathroomCatalog from './assets/lamia/санузел каталог.webp';

const catalog = [
  {
    title: 'Кухни',
    description: 'Функциональные решения под планировку квартиры и привычки семьи.',
    images: [kitchenCatalog],
  },
  {
    title: 'Спальни',
    description: 'Спокойные системы хранения, тумбы и композиции в единой эстетике.',
    images: [bedroomCatalog],
  },
  {
    title: 'Гардеробные',
    description: 'Продуманное хранение с индивидуальной конфигурацией секций.',
    images: [wardrobeCatalog],
  },
  {
    title: 'Санузлы',
    description: 'Мебель под размер для аккуратного хранения и цельного интерьера.',
    images: [bathroomCatalog],
  },
];

const portfolio = [
  { title: 'Гостиная', category: 'Стеновые панели и хранение', image: livingRoom, layout: 'feature' },
  { title: 'Кухня', category: 'Встроенная мебель', image: kitchenOne, layout: 'tall' },
  { title: 'Кухня', category: 'Рабочая зона', image: kitchenTwo, layout: 'medium' },
  { title: 'Спальня', category: 'Корпусная мебель', image: bedroomOne, layout: 'medium' },
  { title: 'Спальня', category: 'Композиция хранения', image: bedroomTwo, layout: 'tall' },
  { title: 'Гардеробная', category: 'Индивидуальные секции', image: wardrobe, layout: 'medium' },
  { title: 'Прихожая', category: 'Входная зона', image: hallwayOne, layout: 'medium' },
  { title: 'Прихожая', category: 'Система хранения', image: hallwayTwo, layout: 'wide' },
  { title: 'Санузел', category: 'Мебель под размер', image: bathroom, layout: 'medium' },
];

const benefits = [
  'Собственное производство',
  'Работа по индивидуальным размерам',
  'Бесплатный замер',
  'Бесплатная установка',
  'Подбор материалов',
  'Консультация',
];

const steps = [
  'Консультация',
  'Замер',
  'Проектирование',
  'Производство',
  'Доставка',
  'Монтаж',
];

const companyStats = [
  ['7+', 'лет опыта'],
  ['1000+', 'клиентов'],
  ['0 тг', 'замер'],
  ['0 тг', 'установка'],
];

const whatsappLink = `https://wa.me/77760158937?text=${encodeURIComponent(
  'Здравствуйте! Хочу получить расчёт мебели LAMIA.',
)}`;

function App() {
  const [activeImage, setActiveImage] = useState(null);

  const selectedProject = useMemo(
    () => portfolio.find((item) => item.image === activeImage),
    [activeImage],
  );

  useEffect(() => {
    if (!activeImage) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveImage(null);
      }
    };

    document.body.classList.add('is-lightbox-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('is-lightbox-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage]);

  return (
    <>
      <header className="site-header" aria-label="Главная навигация">
        <a className="brand" href="#top" aria-label="LAMIA - на главную">
          <img className="brand__mark" src={logoMark} alt="" width="792" height="904" />
          <img className="brand__text" src={logoText} alt="LAMIA" width="949" height="163" />
        </a>
        <nav className="main-nav" aria-label="Разделы сайта">
          <a href="#catalog">Каталог</a>
          <a href="#portfolio">Портфолио</a>
          <a href="#process">Этапы</a>
          <a href="#contact">Контакты</a>
        </nav>
        <a className="header-action" href={whatsappLink} target="_blank" rel="noreferrer">
          Рассчитать
        </a>
      </header>

      <main id="top">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow">LAMIA / Алматы / мебель на заказ</p>
            <h1 id="hero-title">Мебель, созданная под ваш интерьер</h1>
            <p className="hero__lead">
              Индивидуальное производство корпусной мебели в Алматы
            </p>
            <div className="hero__actions" aria-label="Основные действия">
              <a className="button button--primary" href={whatsappLink} target="_blank" rel="noreferrer">
                Рассчитать стоимость
              </a>
              <a className="button button--ghost" href="#portfolio">
                Наши работы
              </a>
            </div>
            <dl className="hero__facts" aria-label="Ключевые факты">
              <div>
                <dt>7 лет</dt>
                <dd>опыта</dd>
              </div>
              <div>
                <dt>1000+</dt>
                <dd>клиентов</dd>
              </div>
              <div>
                <dt>0 тг</dt>
                <dd>замер</dd>
              </div>
            </dl>
          </div>

          <figure className="hero__visual">
            <img
              src={livingRoomHeader}
              alt="Корпусная мебель LAMIA в современной гостиной"
              width="1122"
              height="1402"
              decoding="async"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="about section-pad" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="eyebrow">О компании</p>
            <h2 id="about-title">Собственное производство мебели под реальные размеры пространства</h2>
          </div>
          <div className="about__composition">
            <div className="about__statement">
              <p>
                LAMIA проектирует и производит корпусную мебель на заказ в Алматы:
                от кухни и спальни до гардеробной, прихожей и мебели для санузла.
              </p>
              <p>
                Команда помогает подобрать материалы, аккуратно снять размеры,
                подготовить проект и выполнить установку без отдельной оплаты.
              </p>
            </div>
            <div className="about__stats" aria-label="Показатели компании">
              {companyStats.map(([value, label]) => (
                <div className="stat-tile" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="catalog section-pad" id="catalog" aria-labelledby="catalog-title">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Каталог</p>
              <h2 id="catalog-title">Мебель для ключевых зон дома</h2>
            </div>
            <p>
              Каждое изделие создается под конкретную планировку, размеры и сценарии жизни.
            </p>
          </div>
          <div className="catalog__grid">
            {catalog.map((item) => (
              <article className="catalog-card" key={item.title}>
                <div className="catalog-card__media" data-count={item.images.length}>
                  {item.images.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${item.title} LAMIA, пример ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
                <div className="catalog-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio section-pad" id="portfolio" aria-labelledby="portfolio-title">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Портфолио</p>
            <h2 id="portfolio-title">Галерея реализованных интерьерных решений</h2>
          </div>
          <div className="portfolio__grid">
            {portfolio.map((item) => (
              <button
                className={`portfolio-card portfolio-card--${item.layout}`}
                key={`${item.title}-${item.category}`}
                type="button"
                onClick={() => setActiveImage(item.image)}
                aria-label={`Открыть изображение: ${item.title}, ${item.category}`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} LAMIA - ${item.category}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="portfolio-card__caption">
                  <span>{item.title}</span>
                  <small>{item.category}</small>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="benefits section-pad" aria-labelledby="benefits-title">
          <div className="section-heading">
            <p className="eyebrow">Почему выбирают LAMIA</p>
            <h2 id="benefits-title">Точный процесс, чистая эстетика и понятная комплектация</h2>
          </div>
          <div className="benefits__grid">
            {benefits.map((benefit, index) => (
              <article className="benefit-card" key={benefit}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{benefit}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="process section-pad" id="process" aria-labelledby="process-title">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Этапы работы</p>
              <h2 id="process-title">От первого разговора до аккуратного монтажа</h2>
            </div>
            <p>
              Процесс выстроен так, чтобы клиент видел логику проекта на каждом шаге.
            </p>
          </div>
          <div className="process__rail">
            {steps.map((step, index) => (
              <article className="process-step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="cta section-pad" id="contact" aria-labelledby="cta-title">
          <div className="cta__inner">
            <p className="eyebrow">Проект LAMIA</p>
            <h2 id="cta-title">Обсудим ваш проект</h2>
            <p>
              Отправьте размеры или фотографии помещения и получите предварительный расчёт стоимости.
            </p>
            <a className="button button--primary button--light" href={whatsappLink} target="_blank" rel="noreferrer">
              Получить расчёт
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand" aria-label="LAMIA">
          <img className="footer-brand__mark" src={logoMark} alt="" loading="lazy" width="792" height="904" />
          <img className="footer-brand__text" src={logoText} alt="LAMIA" loading="lazy" width="949" height="163" />
        </div>
        <address>
          <span>Алматы</span>
          <a href="https://www.instagram.com/la_mia_mebel">Instagram: @la_mia_mebel</a>
        </address>
      </footer>

      {activeImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр работы LAMIA"
          onClick={() => setActiveImage(null)}
        >
          <button
            className="lightbox__close"
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Закрыть изображение"
          >
            Закрыть
          </button>
          <figure className="lightbox__content" onClick={(event) => event.stopPropagation()}>
            <img src={activeImage} alt={selectedProject?.title ?? 'Работа LAMIA'} />
            {selectedProject && (
              <figcaption>
                <strong>{selectedProject.title}</strong>
                <span>{selectedProject.category}</span>
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </>
  );
}

export default App;
