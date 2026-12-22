const SUMMARY_API = '/api/year-summary';
const params = new URLSearchParams(window.location.search);
const councilId = params.get('council') || '';
const summary = document.getElementById('yearSummaryText');
const scope = document.getElementById('summaryScope');

if (councilId) {
  scope.textContent = `Public year summary for ${councilId.replaceAll('-', ' ')}.`;
}

const sourceParams = new URLSearchParams({ _fresh: String(Date.now()) });
if (councilId) sourceParams.set('councilId', councilId);

fetch(`${SUMMARY_API}?${sourceParams}`, { cache: 'no-store' })
  .then(async response => {
    const text = await response.text();
    if (!response.ok) throw new Error(text || 'Could not load the latest summary source.');
    return text;
  })
  .then(text => { summary.textContent = text; })
  .catch(error => { summary.textContent = `Summary data could not be loaded. ${error.message}`; });
