// Bloomreach Engagement Analytics Configuration
// Documentation: https://documentation.bloomreach.com/engagement/docs/web-integration

declare global {
  interface Window {
    exponea: {
      track: (eventType: string, properties?: Record<string, unknown>) => void;
      identify: (properties: Record<string, unknown>) => void;
      getHtml: (
        webLayerId: string,
        callback: (html: string) => void
      ) => void;
      showWebLayer: (webLayerId: string) => void;
    };
  }
}

// Your Bloomreach project token - set in .env.local
export const BLOOMREACH_PROJECT_TOKEN = process.env.NEXT_PUBLIC_BLOOMREACH_PROJECT_TOKEN!;

// Bloomreach API target - set in .env.local
export const BLOOMREACH_API_TARGET = process.env.NEXT_PUBLIC_BLOOMREACH_API_TARGET!;

// Helper function to track events
export const trackEvent = (eventType: string, properties?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.exponea) {
    window.exponea.track(eventType, properties);
  }
};

// Helper function to identify users
export const identifyUser = (properties: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.exponea) {
    window.exponea.identify(properties);
  }
};

// Common tracking events
export const trackPageView = (pageName?: string, properties?: Record<string, unknown>) => {
  trackEvent('page_visit', {
    page: pageName || (typeof window !== 'undefined' ? window.location.pathname : ''),
    ...properties,
  });
};

export const trackButtonClick = (buttonName: string, properties?: Record<string, unknown>) => {
  trackEvent('button_click', {
    button_name: buttonName,
    ...properties,
  });
};

export const trackFormSubmit = (formName: string, properties?: Record<string, unknown>) => {
  trackEvent('form_submit', {
    form_name: formName,
    ...properties,
  });
};

export const trackPurchase = (properties: {
  product_id: string;
  product_name: string;
  price: number;
  quantity: number;
  [key: string]: unknown;
}) => {
  trackEvent('purchase', properties);
};

export const trackAddToCart = (properties: {
  product_id: string;
  product_name: string;
  price: number;
  quantity: number;
  [key: string]: unknown;
}) => {
  trackEvent('cart_update', {
    action: 'add',
    ...properties,
  });
};
