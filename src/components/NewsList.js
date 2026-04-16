import React from 'react';

const NewsList = ({ articles }) => {
  return (
    <div className="news-list">
      {/* перебираем массив статей */}
      {articles.map((article, index) => (
        <div key={index} className="news-item">
          {/* заголовок */}
          <h3>{article.webTitle}</h3>

          {/* ссылка */}
          <p>
            <a
              href={article.webUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Читать статью
            </a>
          </p>
        </div>
      ))}
    </div>
  );
};

export default NewsList;