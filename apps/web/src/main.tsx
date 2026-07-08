import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import { App } from './App';
import { CurrencyProvider } from './lib/currency';
import './styles/index.css';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <CurrencyProvider>
          <BrowserRouter>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  borderRadius: '14px',
                  background: '#fff',
                  color: '#374151'
                },
                success: {
                  iconTheme: {
                    primary: '#C9A227',
                    secondary: '#fff'
                  }
                }
              }}
            />
          </BrowserRouter>
        </CurrencyProvider>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
);
