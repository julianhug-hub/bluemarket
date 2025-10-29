# PayPal Sandbox Setup

1. Gehe zur PayPal Developer Konsole: https://developer.paypal.com/
2. Erstelle ein Sandbox-Konto (Buyer + Merchant)
3. Erstelle eine App in Sandbox, um clientId & secret zu bekommen
4. Trage die Sandbox clientId in src/config/paypalConfig.js ein
5. PAYPAL_ENV auf 'sandbox' lassen
6. Testzahlungen können über die Sandbox durchgeführt werden
7. Später für Live einfach clientId ändern und PAYPAL_ENV auf 'live' setzen