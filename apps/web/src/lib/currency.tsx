import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

export type CountryCurrency = {
  countryCode: string;
  country: string;
  currency: string;
};

const currencyRatesInInr: Record<string, number> = {
  AED: 23.3,
  AUD: 55.2,
  BDT: 0.72,
  BRL: 15.7,
  CAD: 61.9,
  CHF: 94.5,
  CNY: 11.6,
  DKK: 13.0,
  EUR: 97.0,
  GBP: 112.0,
  HKD: 10.8,
  IDR: 0.0052,
  INR: 1,
  JPY: 0.54,
  KRW: 0.061,
  KWD: 275.0,
  LKR: 0.28,
  MXN: 4.6,
  MYR: 19.0,
  NPR: 0.625,
  NZD: 50.5,
  PHP: 1.48,
  PKR: 0.30,
  QAR: 23.1,
  SAR: 22.5,
  SEK: 8.7,
  SGD: 65.0,
  THB: 2.6,
  TRY: 2.6,
  USD: 84.5,
  ZAR: 4.8
};

export const countryCurrencies: CountryCurrency[] = [
  { countryCode: 'IN', country: 'India', currency: 'INR' },
  { countryCode: 'US', country: 'United States', currency: 'USD' },
  { countryCode: 'GB', country: 'United Kingdom', currency: 'GBP' },
  { countryCode: 'AE', country: 'United Arab Emirates', currency: 'AED' },
  { countryCode: 'CA', country: 'Canada', currency: 'CAD' },
  { countryCode: 'AU', country: 'Australia', currency: 'AUD' },
  { countryCode: 'SG', country: 'Singapore', currency: 'SGD' },
  { countryCode: 'DE', country: 'Germany', currency: 'EUR' },
  { countryCode: 'FR', country: 'France', currency: 'EUR' },
  { countryCode: 'IT', country: 'Italy', currency: 'EUR' },
  { countryCode: 'ES', country: 'Spain', currency: 'EUR' },
  { countryCode: 'NL', country: 'Netherlands', currency: 'EUR' },
  { countryCode: 'BE', country: 'Belgium', currency: 'EUR' },
  { countryCode: 'AT', country: 'Austria', currency: 'EUR' },
  { countryCode: 'IE', country: 'Ireland', currency: 'EUR' },
  { countryCode: 'PT', country: 'Portugal', currency: 'EUR' },
  { countryCode: 'GR', country: 'Greece', currency: 'EUR' },
  { countryCode: 'FI', country: 'Finland', currency: 'EUR' },
  { countryCode: 'CH', country: 'Switzerland', currency: 'CHF' },
  { countryCode: 'DK', country: 'Denmark', currency: 'DKK' },
  { countryCode: 'SE', country: 'Sweden', currency: 'SEK' },
  { countryCode: 'NO', country: 'Norway', currency: 'EUR' },
  { countryCode: 'JP', country: 'Japan', currency: 'JPY' },
  { countryCode: 'CN', country: 'China', currency: 'CNY' },
  { countryCode: 'HK', country: 'Hong Kong', currency: 'HKD' },
  { countryCode: 'KR', country: 'South Korea', currency: 'KRW' },
  { countryCode: 'MY', country: 'Malaysia', currency: 'MYR' },
  { countryCode: 'TH', country: 'Thailand', currency: 'THB' },
  { countryCode: 'ID', country: 'Indonesia', currency: 'IDR' },
  { countryCode: 'PH', country: 'Philippines', currency: 'PHP' },
  { countryCode: 'BD', country: 'Bangladesh', currency: 'BDT' },
  { countryCode: 'NP', country: 'Nepal', currency: 'NPR' },
  { countryCode: 'PK', country: 'Pakistan', currency: 'PKR' },
  { countryCode: 'LK', country: 'Sri Lanka', currency: 'LKR' },
  { countryCode: 'SA', country: 'Saudi Arabia', currency: 'SAR' },
  { countryCode: 'QA', country: 'Qatar', currency: 'QAR' },
  { countryCode: 'KW', country: 'Kuwait', currency: 'KWD' },
  { countryCode: 'NZ', country: 'New Zealand', currency: 'NZD' },
  { countryCode: 'ZA', country: 'South Africa', currency: 'ZAR' },
  { countryCode: 'BR', country: 'Brazil', currency: 'BRL' },
  { countryCode: 'MX', country: 'Mexico', currency: 'MXN' },
  { countryCode: 'TR', country: 'Turkey', currency: 'TRY' },
  { countryCode: 'AF', country: 'Afghanistan', currency: 'USD' },
  { countryCode: 'AL', country: 'Albania', currency: 'EUR' },
  { countryCode: 'DZ', country: 'Algeria', currency: 'USD' },
  { countryCode: 'AD', country: 'Andorra', currency: 'EUR' },
  { countryCode: 'AO', country: 'Angola', currency: 'USD' },
  { countryCode: 'AR', country: 'Argentina', currency: 'USD' },
  { countryCode: 'AM', country: 'Armenia', currency: 'USD' },
  { countryCode: 'AZ', country: 'Azerbaijan', currency: 'USD' },
  { countryCode: 'BS', country: 'Bahamas', currency: 'USD' },
  { countryCode: 'BH', country: 'Bahrain', currency: 'USD' },
  { countryCode: 'BB', country: 'Barbados', currency: 'USD' },
  { countryCode: 'BZ', country: 'Belize', currency: 'USD' },
  { countryCode: 'BT', country: 'Bhutan', currency: 'INR' },
  { countryCode: 'BO', country: 'Bolivia', currency: 'USD' },
  { countryCode: 'BA', country: 'Bosnia and Herzegovina', currency: 'EUR' },
  { countryCode: 'BW', country: 'Botswana', currency: 'USD' },
  { countryCode: 'BN', country: 'Brunei', currency: 'SGD' },
  { countryCode: 'BG', country: 'Bulgaria', currency: 'EUR' },
  { countryCode: 'KH', country: 'Cambodia', currency: 'USD' },
  { countryCode: 'CL', country: 'Chile', currency: 'USD' },
  { countryCode: 'CO', country: 'Colombia', currency: 'USD' },
  { countryCode: 'CR', country: 'Costa Rica', currency: 'USD' },
  { countryCode: 'HR', country: 'Croatia', currency: 'EUR' },
  { countryCode: 'CY', country: 'Cyprus', currency: 'EUR' },
  { countryCode: 'CZ', country: 'Czechia', currency: 'EUR' },
  { countryCode: 'EG', country: 'Egypt', currency: 'USD' },
  { countryCode: 'EE', country: 'Estonia', currency: 'EUR' },
  { countryCode: 'GE', country: 'Georgia', currency: 'USD' },
  { countryCode: 'HU', country: 'Hungary', currency: 'EUR' },
  { countryCode: 'IS', country: 'Iceland', currency: 'EUR' },
  { countryCode: 'IL', country: 'Israel', currency: 'USD' },
  { countryCode: 'JO', country: 'Jordan', currency: 'USD' },
  { countryCode: 'KE', country: 'Kenya', currency: 'USD' },
  { countryCode: 'LV', country: 'Latvia', currency: 'EUR' },
  { countryCode: 'LT', country: 'Lithuania', currency: 'EUR' },
  { countryCode: 'LU', country: 'Luxembourg', currency: 'EUR' },
  { countryCode: 'MV', country: 'Maldives', currency: 'USD' },
  { countryCode: 'MT', country: 'Malta', currency: 'EUR' },
  { countryCode: 'MU', country: 'Mauritius', currency: 'USD' },
  { countryCode: 'MA', country: 'Morocco', currency: 'USD' },
  { countryCode: 'OM', country: 'Oman', currency: 'USD' },
  { countryCode: 'PL', country: 'Poland', currency: 'EUR' },
  { countryCode: 'RO', country: 'Romania', currency: 'EUR' },
  { countryCode: 'RU', country: 'Russia', currency: 'USD' },
  { countryCode: 'SK', country: 'Slovakia', currency: 'EUR' },
  { countryCode: 'SI', country: 'Slovenia', currency: 'EUR' },
  { countryCode: 'TW', country: 'Taiwan', currency: 'USD' },
  { countryCode: 'VN', country: 'Vietnam', currency: 'USD' }
];

type CurrencyContextValue = {
  selectedCountry: CountryCurrency;
  setCountryCode: (countryCode: string) => void;
  formatPrice: (amountInInr: number) => string;
  convertPrice: (amountInInr: number) => number;
};

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

const storageKey = 'selected-country-currency';

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [countryCode, setCountryCodeState] = useState(() => localStorage.getItem(storageKey) || 'IN');

  const selectedCountry = useMemo(
    () => countryCurrencies.find((item) => item.countryCode === countryCode) || countryCurrencies[0],
    [countryCode]
  );

  useEffect(() => {
    localStorage.setItem(storageKey, selectedCountry.countryCode);
  }, [selectedCountry.countryCode]);

  const convertPrice = (amountInInr: number) => {
    const rate = currencyRatesInInr[selectedCountry.currency] || currencyRatesInInr.USD;
    return amountInInr / rate;
  };

  const formatPrice = (amountInInr: number) => {
    const converted = convertPrice(amountInInr);
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency: selectedCountry.currency,
      maximumFractionDigits: converted >= 100 ? 0 : 2
    }).format(converted);
  };

  const setCountryCode = (nextCountryCode: string) => {
    setCountryCodeState(nextCountryCode);
  };

  return (
    <CurrencyContext.Provider value={{ selectedCountry, setCountryCode, formatPrice, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
};
