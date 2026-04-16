import React, { useState } from 'react';

const NewsSearch = ({ onSearch }) => {
  // состояние для хранения текста из input
  const [query, setQuery] = useState('');

  // функция обработки поиска
  const handleSearch = () => {
    // проверяем, что строка не пустая
    if (query.trim()) {
      onSearch(query); // передаём значение в App
    }
  };

  return (
    <div className="news-search">
      <input
        type="text"
        placeholder="Введите тему, например: sport"
        value={query}
        onChange={(e) => setQuery(e.target.value)} // обновление состояния
      />

      <button onClick={handleSearch}>
        Поиск
      </button>
    </div>
  );
};

export default NewsSearch;