/* ---------- lifetime plays ---------- */
const playCounter = (() => {
  const enabled = location.hostname === 'longhornsimulator.com';
  const sessionKey = 'pp.playSession';
  const countedKey = 'pp.playCounted';
  const testKey = 'pp.playTest';
  const read = key => { try { return sessionStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { sessionStorage.setItem(key, value); } catch {} };
  const params = new URLSearchParams(location.search);
  const qa = params.get('qa') === '1' || params.has('mobile-qa') || params.has('session-qa');
  if (qa) save(testKey, '1');
  const testSession = qa || read(testKey) === '1';
  let counted = read(countedKey) === '1';
  let sessionId = read(sessionKey);
  let distance = 0;
  let pending = false;
  let retryAt = 0;
  let displayed = -1;

  async function update(options) {
    const result = await fetch('/api/plays', options);
    if (!result.ok) throw new Error('Play counter unavailable');
    const { plays } = await result.json();
    if (!Number.isSafeInteger(plays) || plays < 0) throw new Error('Invalid play count');
    if (plays >= displayed) {
      displayed = plays;
      $('lifetime-plays-total').textContent = plays.toLocaleString();
      $('lifetime-plays').hidden = false;
    }
  }

  if (enabled) update().catch(() => {});

  return {
    move(meters) {
      if (!enabled || testSession || counted || pending || !crypto.randomUUID) return;
      distance += meters;
      if (distance < 1 || Date.now() < retryAt) return;
      if (!sessionId) {
        sessionId = crypto.randomUUID();
        save(sessionKey, sessionId);
      }
      pending = true;
      update({ method: 'POST', headers: { 'X-Play-Session': sessionId }, keepalive: true })
        .then(() => {
          counted = true;
          save(countedKey, '1');
        })
        .catch(() => { retryAt = Date.now() + 5000; })
        .finally(() => { pending = false; });
    },
  };
})();
