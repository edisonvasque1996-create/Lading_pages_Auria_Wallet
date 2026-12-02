import { useState, useEffect, useCallback } from 'react';
import type { ExchangeRates } from '../types/wallet';

const INITIAL_RATES: ExchangeRates = {
  USD_ARS: 1200,
  USD_EUR: 0.8571,
  EUR_ARS: 1400,
  EUR_USD: 1.1667,
  ARS_USD: 1 / 1200,
  ARS_EUR: 1 / 1400,
};

const REFRESH_INTERVAL_MS = 30 * 60 * 1000;

function readPositiveRate(data: unknown, currency: string): number | undefined {
  if (typeof data !== 'object' || data === null || !('rates' in data)) return undefined;
  const rates = data.rates;
  if (typeof rates !== 'object' || rates === null) return undefined;

  const value = Reflect.get(rates, currency);
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? value
    : undefined;
}

function getUpdateTime() {
  return new Date().toLocaleString('es-AR', {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

export function useExchangeRates() {
  const [rates, setRates] = useState<ExchangeRates>(INITIAL_RATES);
  const [providerStatus, setProviderStatus] = useState('Actualizando');
  const [lastUpdated, setLastUpdated] = useState('En curso');

  const fetchLiveMarketRates = useCallback(async (signal: AbortSignal) => {
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD', { signal });
      if (!response.ok) throw new Error('No se pudo consultar el proveedor principal.');

      const data: unknown = await response.json();
      const usdEur = readPositiveRate(data, 'EUR');
      const usdArs = readPositiveRate(data, 'ARS');
      if (!usdEur || !usdArs) {
        throw new Error('El proveedor principal devolvió cotizaciones inválidas.');
      }

      const eurUsd = 1 / usdEur;
      const eurArs = usdArs / usdEur;
      setRates({
        USD_ARS: usdArs,
        USD_EUR: usdEur,
        EUR_ARS: eurArs,
        EUR_USD: eurUsd,
        ARS_USD: 1 / usdArs,
        ARS_EUR: 1 / eurArs,
      });
      setProviderStatus('Actualizado');
      setLastUpdated(getUpdateTime());
      return;
    } catch (error) {
      if (signal.aborted) return;
      console.warn('No fue posible consultar ExchangeRate-API; se probará Frankfurter.', error);
    }

    try {
      const response = await fetch(
        'https://api.frankfurter.app/latest?from=USD&to=EUR',
        { signal }
      );
      if (!response.ok) throw new Error('No se pudo consultar Frankfurter.');

      const data: unknown = await response.json();
      const usdEur = readPositiveRate(data, 'EUR');
      if (!usdEur) throw new Error('Frankfurter devolvió una cotización inválida.');

      setRates((previous) => {
        const eurUsd = 1 / usdEur;
        const eurArs = previous.USD_ARS * eurUsd;
        return {
          ...previous,
          USD_EUR: usdEur,
          EUR_USD: eurUsd,
          EUR_ARS: eurArs,
          ARS_EUR: 1 / eurArs,
        };
      });
      setProviderStatus('Actualización parcial');
      setLastUpdated(getUpdateTime());
    } catch (error) {
      if (signal.aborted) return;
      console.warn('No fue posible actualizar las cotizaciones.', error);
      setProviderStatus('Sin actualización');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const initialFetch = window.setTimeout(() => {
      void fetchLiveMarketRates(controller.signal);
    }, 0);
    const interval = window.setInterval(() => {
      void fetchLiveMarketRates(controller.signal);
    }, REFRESH_INTERVAL_MS);

    return () => {
      window.clearTimeout(initialFetch);
      window.clearInterval(interval);
      controller.abort();
    };
  }, [fetchLiveMarketRates]);

  return { rates, providerStatus, lastUpdated };
}
