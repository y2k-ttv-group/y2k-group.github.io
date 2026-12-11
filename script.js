const DISCORD_INVITE = "https://discord.gg/BeXvZSmv";

// Pré-sélectionner un pack quand on clique sur "Choisir ce pack"
document.querySelectorAll('[data-pack]').forEach(btn => {
    btn.addEventListener('click', () => {
        const pack = btn.getAttribute('data-pack');
        const select = document.getElementById('prestation');
        if (select) select.value = pack;
    });
});

// Copier le brief et ouvrir l'application Discord
const form = document.getElementById('brief-form');
const statusEl = document.getElementById('brief-status');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const pseudo = document.getElementById('pseudo').value.trim();
        const prestation = document.getElementById('prestation').value;
        const details = document.getElementById('details').value.trim();

        const briefText =
            `📌 **NOUVELLE DEMANDE — Y2K GROUP**\n` +
            `• **Client :** ${pseudo}\n` +
            `• **Pack :** ${prestation}\n` +
            `• **Détails :** ${details}`;

        try {
            await navigator.clipboard.writeText(briefText);
            statusEl.textContent = "✅ Brief copié ! Ouverture de Discord (colle-le dans un ticket)...";
        } catch {
            statusEl.textContent = "Ouverture de Discord...";
        }

        window.open(DISCORD_INVITE, '_blank', 'noopener,noreferrer');
    });
}