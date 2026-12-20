# Mise en ligne
1. Crée une application sur https://discord.com/developers/applications
   - OAuth2 > Redirects : ajoute https://TON-SITE.netlify.app/api/callback
   - Copie le Client ID et le Client Secret
2. Mets ce dossier sur GitHub, puis sur Netlify : Add new site > Import from Git.
3. Netlify > Site configuration > Environment variables :
   DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET,
   SESSION_SECRET (une longue phrase aléatoire),
   ACCESS_CODES (tes codes séparés par des virgules, ex : HAXX-2026,HAXX-VIP)
4. Redéploie le site.
