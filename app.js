const KEY_PREFIX = "famcane_check_";
const boxes = Array.from(document.querySelectorAll('input[type="checkbox"][data-key]'));
function save(key, val){ try{ localStorage.setItem(KEY_PREFIX+key, val ? "1" : "0"); }catch(e){} }
function load(key){ try{ return localStorage.getItem(KEY_PREFIX+key) === "1"; }catch(e){ return false; } }
boxes.forEach(cb => { const key = cb.dataset.key; cb.checked = load(key); cb.addEventListener('change', () => save(key, cb.checked)); });
document.getElementById('btn-clear')?.addEventListener('click', () => {
  if(!confirm('Alle Häkchen wirklich löschen?')) return;
  boxes.forEach(cb => { cb.checked = false; save(cb.dataset.key, false); });
});
document.getElementById('btn-print')?.addEventListener('click', () => window.print());
