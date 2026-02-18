(function() {
  let currentTask;
  let tagSearcher;
  let stringWords;

  const style = document.createElement('style');
  style.textContent = `
    .search-select-wrapper {
      font-size: 14px;
      font-family: inherit;
    }

    .search-select-wrapper .results-container {
      font-size: 14px;
      line-height: 1.4;
    }

    .search-select-wrapper .dropdown-item {
      font-size: 14px;
      font-weight: normal;
      line-height: 1.4;
      padding: 6px 8px;
      cursor: pointer;
    }

    .search-select-wrapper .dropdown-item:hover {
      background-color: #f0f0f0;
    }

    .search-select-wrapper .no-results {
      font-size: 13px;
      color: #666;
    }

    .search-select-wrapper input.search-input {
      font-size: 14px;
    }

    .search-select-wrapper label.search-label {
      font-size: 13px;
      font-weight: normal;
    }
  `;
  
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .search-select-wrapper {
        font-size: 14px;
        font-family: inherit;
      }
    `;

    document.head.appendChild(style);
  }

  if (document.head) {
    injectStyles();
  } else {
    document.addEventListener("DOMContentLoaded", injectStyles);
  }


  chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    currentTask = request.task;
    
    if (currentTask === "addSerchFieldsForDropdowns") {
      currentTask = null;
      tagSearcher = new TagSearcher();
      stringWords = new StringWords();
      addSerchFieldsForDropdowns();
    }

    sendResponse({ fromcontent: "This message is from content.js" });
  });

  function addSerchFieldsForDropdowns() {
    let selects = document.getElementsByTagName("select");

    // For all dropdowns.
    for (let select of selects) {
      // Create wrapper div
      let wrapper = document.createElement("div");
      wrapper.className = "search-select-wrapper";

      // Create label
      let label = document.createElement("label");
      label.className = "search-label";
      label.textContent = "Insert text";

      // Create search input
      let searchInput = document.createElement("input");
      searchInput.type = "text";
      searchInput.placeholder = "Search..";
      searchInput.className = "search-input";

      // Create label
      let labelSelect = document.createElement("label");
      labelSelect.className = "search-label";
      labelSelect.textContent = "Select option";

      // Create label
      let labelDefault = document.createElement("label");
      labelDefault.className = "search-label";
      labelDefault.textContent = "Default element";

      // Insert wrapper before select
      let parent = select.parentElement;
      parent.insertBefore(wrapper, select);

      // Move elements into wrapper
      wrapper.appendChild(label);
      wrapper.appendChild(searchInput);
      wrapper.appendChild(labelDefault);
      wrapper.appendChild(select);
      

      // Ensure there is a results container below the input
      // let resultsContainer = document.querySelector('.results-container');
      // if (!resultsContainer) {
      resultsContainer = document.createElement('div');
      resultsContainer.className = 'results-container';
      resultsContainer.style.border = '1px solid #ccc';
      resultsContainer.style.maxHeight = '200px';
      resultsContainer.style.overflowY = 'auto';
      resultsContainer.style.marginTop = '4px';
      searchInput.parentNode.insertBefore(resultsContainer, searchInput.nextSibling);
      searchInput.parentNode.insertBefore(labelSelect, searchInput.nextSibling);
      // }

      // or input instead keyup is better?
      searchInput.addEventListener("keyup", onSearch);
      searchInput.addEventListener("focus", onSearch);
      searchInput.addEventListener("click", onSearch);



      function onSearch() {
        let userTags = stringWords.getWordsFromPhrase(searchInput.value);
        let options = select.getElementsByTagName("option");

        // if (getOptionByCascadeSearch(options, userTags) === undefined) return false;

        // select.selectedIndex = getOptionByCascadeSearch(options, userTags).index;


        resultsContainer = searchInput.parentElement.getElementsByClassName('results-container')[0]


        const optionsByMostIncludes = getOptionsByMostIncludes(searchInput.value, options);

        resultsContainer.innerHTML = '';
        
        if (optionsByMostIncludes.length === 0) {
          // No visible matches — show nothing or a small hint
          // (You can remove the next 3 lines to show nothing instead of "No matches")
          const hint = document.createElement('div');
          hint.textContent = 'No matches';
          hint.className = 'no-results';
          hint.style.padding = '6px';
          hint.style.color = '#666';
          resultsContainer.appendChild(hint);
          return;
        }

        Array.from(optionsByMostIncludes).forEach(opt => {
          const item = document.createElement('div');
          item.textContent = opt.textContent; // if opt is an element
          item.className = 'dropdown-item';
          item.style.padding = '6px 8px';
          item.style.cursor = 'pointer';
          item.addEventListener('click', () => {
            searchInput.value = opt.textContent;
            resultsContainer.innerHTML = '';
            select.selectedIndex = opt.index;
            triggerMoodleEventListenersForSelect(select);
          });

          resultsContainer.appendChild(item);
        });

        function getOptionByCascadeSearch(options, userTags) {
          // If option words include All tags.
          for (let option of options) {
            let normalizedOptionText = option.innerText.toLowerCase();

            if (tagSearcher.isTextWordsIncludeAllTags(normalizedOptionText, userTags)) {
              return option;
            }
          }

          const optionWithMostTags = getOptionWithMostTags(options, userTags);
          if (optionWithMostTags != null) {
            return optionWithMostTags;
          }

          // If All tags are part of text.
          for (let option of options) {
            let normalizedOptionText = option.innerText.toLowerCase();

            if (tagSearcher.isAllTagsArePartOfText(normalizedOptionText, userTags)) {
              return option;
            }
          }

          // If Any tags are part of text.
          for (let option of options) {
            let normalizedOptionText = option.innerText.toLowerCase();

            if (tagSearcher.isAnyTagsArePartOfText(normalizedOptionText, userTags)) {
              return option;
            }
          }

          function getOptionWithMostTags(options, tags) {
            let optionWithMostTags = null;
            let maxCountIncludedTags = 0;

            // If option words include Any tags.
            for (let option of options) {
              const countIncludedTagsInText = tagSearcher.getCountIncludedTagsInText(option.innerText, tags);

              if (maxCountIncludedTags < countIncludedTagsInText) {
                maxCountIncludedTags = countIncludedTagsInText;
                optionWithMostTags = option;
              }
            }

            return optionWithMostTags;
          }
        }

        function openDropdown(selectElement) {
          selectElement.focus();
          selectElement.click(); // May work in Chrome, but not guaranteed
          searchInput.focus();
          searchInput.click();
        }

        function scrollToSelectedItem(elem) {
          select.options[elem].scrollIntoView({ block: "center" });
        }
      }
    }
  }

  // Rank & filter: only return options with score > 0
  function getOptionsByMostIncludes(userSentence, options) {
    userSentence = userSentence.trim();
    if (userSentence.trim() === '') {
      return options;
    }

    // tokenize into words (letters/digits/underscore) and lower-case
    const words = (userSentence || "").toLowerCase().match(/\w+/g);
    if (!words || words.length === 0) return []; // no input -> no matches

    const uniqueWords = [...new Set(words)];

    return Array.from(options)   // convert HTMLCollection / NodeList to array
      .map(option => {
        const optLower = option.innerText.toLowerCase();
        let score = 0;
        for (const w of uniqueWords) {
          if (optLower.includes(w)) score++;
        }
        return { option, score };
      })
      .filter(item => item.score > 0)     // remove score 0 entries
      .sort((a, b) => b.score - a.score)  // highest score first
      .map(item => item.option);
  }

  function getUrlVars(url) {
    var vars = {};
    var parts = url.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, key, value) {
      vars[key] = value;
    });
    return vars;
  }


  // Execute selected option from element Select.
  function triggerMoodleEventListenersForSelect(select) {
    const event = new Event("change", { bubbles: true });
    select.dispatchEvent(event);
  }
})();