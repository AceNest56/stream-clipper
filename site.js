// Point "contact" links at this repository's issues page, derived from the GitHub Pages address.
(function () {
  var m = location.hostname.match(/^([^.]+)\.github\.io$/), repo = location.pathname.split("/")[1];
  if (!m || !repo) return;
  var url = "https://github.com/" + m[1] + "/" + repo + "/issues";
  document.querySelectorAll("a.repo").forEach(function (a) { a.href = url; });
})();
