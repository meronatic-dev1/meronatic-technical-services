import { useEffect } from "react";

declare global {
  interface Window {
    chatwootSDK: any;
    chatwootSettings: any;
  }
}

export const ChatwootWidget = () => {
  useEffect(() => {
    window.chatwootSettings = {
      hideMessageBubble: false,
      position: "right",
      locale: "en",
      type: "standard",
    };

    const script = document.createElement("script");
    const BASE_URL = "https://chat.meronatic.com";
    
    script.src = `${BASE_URL}/packs/js/sdk.js`;
    script.defer = true;
    script.async = true;
    
    script.onload = () => {
      window.chatwootSDK.run({
        websiteToken: 'LFQQNMEq872v3i3jwoRmZPZ9',
        baseUrl: BASE_URL
      });
    };

    document.body.appendChild(script);
  }, []);

  return null;
};

export default ChatwootWidget;
