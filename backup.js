(() => {
  const card = document.querySelector('.footer');
  if (!card) return;
  card.insertAdjacentHTML('beforebegin', `
    <details class="card" id="backupPanel">
      <summary style="font-weight:700;cursor:pointer">Back up or transfer your data</summary>
      <p class="small">Use this to move your tracker history from Chrome into the Android app. On your old tracker, export and copy the backup. In the new app, paste it below and choose Import.</p>
      <button class="secondary" type="button" id="exportBackup">Prepare backup</button>
      <label class="field-label" for="backupText">Backup data</label>
      <textarea class="habit-input" id="backupText" rows="8" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Your backup will appear here. You can also paste a backup here to import it."></textarea>
      <div class="actions">
        <button class="secondary" type="button" id="copyBackup">Copy backup</button>
        <button class="primary" type="button" id="importBackup">Import backup</button>
      </div>
      <p class="hint">Importing replaces the progress currently saved in this app.</p>
    </details>
  `);
  const area = document.querySelector('#backupText');
  document.querySelector('#exportBackup').addEventListener('click', () => {
    area.value = JSON.stringify({format:'daily-loops-backup-v1', exportedAt:new Date().toISOString(), data:state}, null, 2);
    area.focus();
    area.select();
  });
  document.querySelector('#copyBackup').addEventListener('click', async () => {
    if (!area.value) document.querySelector('#exportBackup').click();
    area.select();
    try {
      await navigator.clipboard.writeText(area.value);
      alert('Backup copied. Open the other tracker and paste it there.');
    } catch {
      alert('The backup is selected. Use Copy, then paste it into the other tracker.');
    }
  });
  document.querySelector('#importBackup').addEventListener('click', () => {
    let parsed;
    try { parsed = JSON.parse(area.value); } catch { alert('That does not look like valid backup JSON.'); return; }
    const incoming = parsed && parsed.format === 'daily-loops-backup-v1' ? parsed.data : parsed;
    if (!incoming || typeof incoming !== 'object' || !incoming.days || typeof incoming.days !== 'object' || !incoming.gtg || !Array.isArray(incoming.gtg.history) || !incoming.weight || !Array.isArray(incoming.customHabits)) {
      alert('This backup does not look like Daily Loops data.');
      return;
    }
    if (!confirm('Replace this app’s saved tracker data with the backup?')) return;
    state = incoming;
    state.started ??= today();
    state.days ??= {};
    state.weight ??= {};
    state.customHabits ??= [];
    state.removedHabits ??= [];
    state.c25k ??= {checks:{}};
    state.c25k.checks ??= {};
    state.upcomingHabits ??= [];
    state.missed ??= {};
    state.levels ??= {};
    state.consistencyStart ??= state.started;
    state.consistencyAchievements ??= [];
    state.streakCycleStart ??= state.consistencyStart ?? state.started;
    state.streakGoal = Number(state.streakGoal) === 7 ? 7 : 14;
    state.versionChecks ??= {};
    state.streakMilestones ??= state.consistencyAchievements.map(a => ({cycleStart:a.start, achievedOn:a.achieved}));
    state.gtg ??= {pattern:0,repeat:0,checks:[],history:[]};
    state.gtg.pattern ??= 0;
    state.gtg.repeat ??= 0;
    state.gtg.checks ??= [];
    state.gtg.history ??= [];
    save();
    render();
    document.querySelector('#backupPanel').open = false;
    alert('Backup imported.');
  });
})();
