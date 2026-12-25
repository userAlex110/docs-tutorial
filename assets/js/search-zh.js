---
---
(function () {
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");
  if (!input || !results) {
    return;
  }

  var docs = null;
  var request = new XMLHttpRequest();
  request.open("GET", "{{ '/assets/js/search-data.json' | relative_url }}", true);
  request.onload = function () {
    if (request.status >= 200 && request.status < 400) {
      docs = JSON.parse(request.responseText);
      fallbackSearch();
    }
  };
  request.send();

  function hasChinese(text) {
    return /[\u4e00-\u9fff]/.test(text);
  }

  function snippet(content, query) {
    var text = (content || "").replace(/\s+/g, " ").trim();
    var index = text.indexOf(query);
    if (index < 0) {
      return text.slice(0, 80);
    }
    var start = Math.max(0, index - 18);
    var end = Math.min(text.length, index + query.length + 36);
    return (start > 0 ? "..." : "") + text.slice(start, end) + (end < text.length ? "..." : "");
  }

  function render(matches, query) {
    results.innerHTML = "";
    if (!matches.length) {
      var empty = document.createElement("div");
      empty.classList.add("search-no-result");
      empty.innerText = "没有找到相关内容";
      results.appendChild(empty);
      return;
    }

    var list = document.createElement("ul");
    list.classList.add("search-results-list");
    matches.slice(0, 12).forEach(function (doc) {
      var item = document.createElement("li");
      item.classList.add("search-results-list-item");
      var link = document.createElement("a");
      link.classList.add("search-result");
      link.setAttribute("href", doc.url);
      var title = document.createElement("div");
      title.classList.add("search-result-title");
      title.innerText = doc.title;
      var preview = document.createElement("div");
      preview.classList.add("search-result-doc");
      preview.innerText = snippet(doc.content, query);
      link.appendChild(title);
      link.appendChild(preview);
      item.appendChild(link);
      list.appendChild(item);
    });
    results.appendChild(list);
  }

  function fallbackSearch() {
    var query = input.value.trim();
    if (!query || !hasChinese(query)) {
      return;
    }
    if (!docs) {
      return;
    }

    window.setTimeout(function () {
      if (input.value.trim() !== query) {
        return;
      }
      var noResult = results.querySelector(".search-no-result");
      if (!noResult) {
        return;
      }

      var matches = [];
      Object.keys(docs).forEach(function (id) {
        var doc = docs[id];
        var haystack = (doc.title || "") + " " + (doc.content || "");
        if (haystack.indexOf(query) !== -1) {
          matches.push(doc);
        }
      });
      render(matches, query);
    }, 40);
  }

  input.addEventListener("keyup", fallbackSearch);
  input.addEventListener("input", fallbackSearch);
})();
