// Connects the public website to the BP Palace database (Supabase).
// Loads prices, offer banner, menu and photos, and lets the enquiry form save enquiries.
(function () {
  var C = window.BP_CONFIG || {};
  if (!C.url || !C.key || !window.supabase) return;
  var db = window.supabase.createClient(C.url, C.key, { auth: { persistSession: false } });
  window.BP_DB = db;
  db.from("settings").select("key,value").then(function (res) {
    if (!res.data) return;
    var S = {};
    res.data.forEach(function (r) { S[r.key] = r.value; });
    window.BP_SETTINGS = S;
    document.dispatchEvent(new CustomEvent("bp-settings", { detail: S }));
  });
})();
