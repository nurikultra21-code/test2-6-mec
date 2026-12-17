import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useOrderStore } from './store';
import './App.css';

const fetchOrders = async () => {
  const url = 'https://jsonplaceholder.typicode.com/todos?_limit=15';
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Ошибка сети');
  }
  return response.json();
};



function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const { data: orders = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['orders'],
    queryFn: fetchOrders,
  });

  const { selectedOrders, addOrder, removeOrder, clearOrders } = useOrderStore();

  const filteredOrders = orders.filter((order) =>
    order.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableCount = orders.filter(
    (order) => !selectedOrders.some((selected) => selected.id === order.id)
  ).length;

  const handleClearAll = () => {
    if (window.confirm('Вы уверены, что хотите очистить весь список выбранных заказов?')) {
      clearOrders();
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Фриланс-биржа</h1>
        <input
          type="text"
          className="search-input"
          placeholder="Поиск заказов по названию..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </header>

      <main className="board">
        <section className="column">
          <div className="column-header">
            <h2>Все заказы</h2>
            {!isLoading && !isError && (
              <span className="badge">Доступно: {availableCount}</span>
            )}
          </div>

          {isLoading && <p className="status-msg">Загрузка...</p>}

          {isError && (
            <div className="error-box">
              <p>Ошибка загрузки данных</p>
              <button className="btn btn-retry" onClick={() => refetch()}>
                Повторить загрузку
              </button>
            </div>
          )}

          {!isLoading && !isError && filteredOrders.length === 0 && (
            <p className="status-msg">По вашему запросу ничего не найдено</p>
          )}

          <div className="order-list">
            {!isLoading &&
              !isError &&
              filteredOrders.map((order) => {
                const isSelected = selectedOrders.some((item) => item.id === order.id);

                return (
                  <div key={order.id} className="card">
                    <span className="order-title">
                      <strong>#{order.id}</strong> {order.title}
                    </span>
                    <button
                      className={`btn ${isSelected ? 'btn-disabled' : 'btn-take'}`}
                      disabled={isSelected}
                      onClick={() => addOrder(order)}
                    >
                      {isSelected ? 'Уже выбрано' : 'Взять в работу'}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>

        <section className="column">
          <div className="column-header">
            <h2>
              Мои заказы <span className="badge">{selectedOrders.length}</span>
            </h2>
            {selectedOrders.length > 0 && (
              <button className="btn btn-clear" onClick={handleClearAll}>
                Очистить всё
              </button>
            )}
          </div>

          {selectedOrders.length === 0 ? (
            <p className="status-msg">У вас пока нет выбранных заказов</p>
          ) : (
            <div className="order-list">
              {selectedOrders.map((order) => (
                <div key={order.id} className="card selected-card">
                  <span className="order-title">
                    <strong>#{order.id}</strong> {order.title}
                  </span>
                  <button
                    className="btn btn-remove"
                    onClick={() => removeOrder(order.id)}
                  >
                    Отказаться
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
