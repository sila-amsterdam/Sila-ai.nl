// Controle van de vragenlijst nieuwe klant (tab Vragenlijst op /toposadmin). De inhoudelijke controle doet n8n (actie intake_indienen);
// hier alleen of het een object is en of het niet te groot is.
const MAX_INTAKE_TEGENS = 60000;

function valideerIntake(body) {
  const iv = body && body.intake;
  if (!iv || typeof iv !== 'object' || Array.isArray(iv)) return { ok: false, fout: 'Geen antwoorden ontvangen.' };
  let tekst;
  try { tekst = JSON.stringify(iv); } catch (e) { return { ok: false, fout: 'De antwoorden zijn niet leesbaar.' }; }
  if (tekst.length > MAX_INTAKE_TEGENS) return { ok: false, fout: 'De antwoorden zijn te lang.' };
  return { ok: true };
}

module.exports = { valideerIntake, MAX_INTAKE_TEGENS };
