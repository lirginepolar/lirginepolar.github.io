
(function () {
	const target = new URLSearchParams(location.search).get('r');
	if (!target) return; // pas de r : la page se charge normalement

	// r présent : on masque la page et on redirige
	document.documentElement.style.display = 'none';

	let url;
	try { url = new URL(target, location.href); } catch (e) { return; }
	if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

	// Arrête le chargement du reste du document
	window.stop();

	const a = document.createElement('a');
	a.href = url.href;
	a.rel = 'noreferrer noopener';
	a.referrerPolicy = 'no-referrer';
	document.documentElement.appendChild(a);
	a.click();
})();