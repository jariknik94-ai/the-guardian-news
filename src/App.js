import React, { useState } from 'react';
import axios from 'axios';
import NewsSearch from './components/NewsSearch';
import NewsList from './components/NewsList';
import './App.css';

// твой API ключ
const API_KEY = 'd5aa2f98-effa-4310-aa33-6e362ecc8f63';

function App() {
  // состояние новостей
  const [articles, setArticles] = useState([]);

  // текущая страница
  const [currentPage, setCurrentPage] = useState(1);

  // текущий запрос
  const [query, setQuery] = useState('');

  // загрузка
  const [loading, setLoading] = useState(false);

  // ошибка
  const [error, setError] = useState(null);

  // функция получения новостей
  const fetchNews = async (searchQuery, page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `https://content.guardianapis.com/search?q=${searchQuery}&page=${page}&api-key=${API_KEY}`
      );

      // сохраняем статьи
      setArticles(response.data.response.results);

      // сохраняем запрос и страницу
      setQuery(searchQuery);
      setCurrentPage(page);

    } catch (err) {
      console.error('Ошибка:', err);
      setError('Ошибка загрузки новостей');
    } finally {
      setLoading(false);
    }
  };

  // переключение страниц
  const handlePageChange = (direction) => {
    const nextPage = currentPage + direction;

    if (nextPage > 0) {
      fetchNews(query, nextPage);
    }
  };

  return (
    <div className="app">
      <h1>Новости The Guardian</h1>

      {/* поиск */}
      <NewsSearch onSearch={(query) => fetchNews(query)} />

      {/* загрузка */}
      {loading && <p>Загрузка...</p>}

      {/* ошибка */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* список */}
      <NewsList articles={articles} />

      {/* пагинация */}
      {articles.length > 0 && (
        <div className="pagination">
          <button onClick={() => handlePageChange(-1)}>
            Предыдущая
          </button>

          <span>Страница: {currentPage}</span>

          <button onClick={() => handlePageChange(1)}>
            Следующая
          </button>
        </div>
      )}
    </div>
  );
}

export default App;