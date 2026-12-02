import { useState, useCallback } from 'react';
import { useExchangeRates } from './hooks/useExchangeRates';
import type { CurrencyCode, PhoneScreen, ToastMessage } from './types/wallet';
import { Navbar } from './components/layout/Navbar';
import { HeroMarketSection } from './components/sections/HeroMarketSection';
import { PhonePrototype } from './components/phone/PhonePrototype';
import { CurrencySimulator } from './components/sections/CurrencySimulator';
import { BentoFeatures } from './components/sections/BentoFeatures';
import { ArchitectureSection } from './components/sections/ArchitectureSection';
import { FooterCTA } from './components/layout/FooterCTA';
import { ToastContainer } from './components/ui/ToastContainer';

export function App() {
  const { rates, providerStatus, lastUpdated } = useExchangeRates();

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Estado sincronizado entre Hero Board, Simulador y Prototipo Smartphone
  const [simFrom, setSimFrom] = useState<CurrencyCode>('USD');
  const [simTo, setSimTo] = useState<CurrencyCode>('ARS');
  const [phoneScreen, setPhoneScreen] = useState<PhoneScreen>('home');
  const [tradeDirection, setTradeDirection] = useState<'comprar' | 'vender'>('comprar');

  const showToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const handleSelectCurrencyFromBoard = (currency: CurrencyCode) => {
    setSimFrom(currency);
    setSimTo(currency === 'ARS' ? 'USD' : 'ARS');

    if (currency === 'EUR') {
      setPhoneScreen('convert');
    } else {
      setTradeDirection('comprar');
      setPhoneScreen('trade');
    }

    const conversionSection = document.getElementById('simulador');
    if (conversionSection) {
      conversionSection.scrollIntoView({ behavior: 'smooth' });
    }
    showToast(`Cotización ${currency} lista para consultar`, 'success');
  };

  return (
    <div className="min-h-screen bg-emeraldDeep text-white">
      <ToastContainer toasts={toasts} />

      <Navbar />

      <main>
        <HeroMarketSection
          rates={rates}
          providerStatus={providerStatus}
          lastUpdated={lastUpdated}
          onSelectCurrency={handleSelectCurrencyFromBoard}
        />

        <PhonePrototype
          rates={rates}
          activeScreen={phoneScreen}
          onScreenChange={setPhoneScreen}
          tradeDirection={tradeDirection}
          onTradeDirectionChange={setTradeDirection}
          onShowToast={showToast}
        />

        <CurrencySimulator
          rates={rates}
          providerStatus={providerStatus}
          lastUpdated={lastUpdated}
          fromCurrency={simFrom}
          toCurrency={simTo}
          onFromCurrencyChange={setSimFrom}
          onToCurrencyChange={setSimTo}
        />

        <BentoFeatures rates={rates} />

        <ArchitectureSection />
      </main>

      <FooterCTA />
    </div>
  );
}

export default App;