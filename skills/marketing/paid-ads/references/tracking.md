# Tracking

1. **Plan:** event, exact moment it fires, value, where it is sent, who uses it. Few events, named `object_action`.
2. **Fire on confirmed success**, from the server where possible. A click on "buy" is not a purchase.
3. **Browser and server both send it?** Share one event id so it counts once.
4. **Consent first.** Where the law asks for it, nothing optional loads before a yes. Send the least personal data; hash what the platform asks for hashed.
5. **Keep the click id** and campaign tags through redirects and forms, into your own database. Later sales then find their source.
6. **Send back** which leads became customers, so the platform learns quality.
7. **Tags on links:** a written convention, lower case, never on internal links.
8. **Prove it:** make a test purchase, find it in the browser, on the server, in analytics and in the ad platform. Same value, once.
9. **Weekly:** compare with the orders table. Know the normal gap; act when it moves.
