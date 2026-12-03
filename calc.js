// Same Money, Better Results: calculator.
// Runs only in your browser. Stores nothing, sends nothing.
(function () {
  var RET_HI = 0.96;   // $9.60 saved per $10 (high needs), At Home/Chez Soi
  var RET_MOD = 0.342; // $3.42 saved per $10 (moderate needs)

  function v(id) {
    var x = parseFloat(document.getElementById(id).value);
    return isFinite(x) && x > 0 ? x : 0;
  }
  function money(x) {
    if (x >= 1e9) return "$" + (x / 1e9).toFixed(2) + "B";
    if (x >= 1e6) return "$" + (x / 1e6).toFixed(1) + "M";
    return "$" + Math.round(x).toLocaleString("en-CA");
  }
  function run() {
    var n = v("n"), now = v("now"), hi = Math.min(v("hi"), 100) / 100;
    var cHi = v("cHi"), cMod = v("cMod");
    var spendNow = n * now;
    var hf = n * (hi * cHi + (1 - hi) * cMod);
    var back = n * (hi * cHi * RET_HI + (1 - hi) * cMod * RET_MOD);
    var net = hf - back;
    document.getElementById("oNow").textContent = money(spendNow);
    document.getElementById("oHF").textContent = money(hf);
    document.getElementById("oBack").textContent = money(back);
    document.getElementById("oNet").textContent = money(net);
  }
  ["n", "now", "hi", "cHi", "cMod"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", run);
  });
  run();
})();
