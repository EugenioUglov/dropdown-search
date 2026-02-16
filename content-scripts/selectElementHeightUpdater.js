expandSelectHeightForLongText();
attachSelectChangeListener();

/**
 * On <select> element value change, update height of element.
 */
function attachSelectChangeListener() {
  document.querySelectorAll('select').forEach(select => {
    if (select.dataset.heightListenerAttached) return;

    select.addEventListener('change', () => {
      expandSelectHeightForLongText();
    });

    select.dataset.heightListenerAttached = 'true';
  });
}

function expandSelectHeightForLongText() {
  // Inject CSS only once
  if (!document.getElementById('select-expand-style')) {
    const style = document.createElement('style');
    style.id = 'select-expand-style';
    style.textContent = `
      select {
        height: auto !important;
        min-height: 2.5em;
        line-height: 1.4;
        padding-top: 0.5em;
        padding-bottom: 0.5em;
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: break-word !important;
      }

      select option {
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: break-word !important;
      }
    `;
    document.head.appendChild(style);
  }

  // Apply inline styles to each select (if not already styled)
  document.querySelectorAll('select').forEach(select => {
    if (select.dataset.expandedHeight) return;

    select.style.height = 'auto';
    select.style.minHeight = '2.5em';
    select.style.lineHeight = '1.4';
    select.style.paddingTop = '0.5em';
    select.style.paddingBottom = '0.5em';
    select.style.whiteSpace = 'normal';
    select.style.wordBreak = 'break-word';
    select.style.overflowWrap = 'break-word';

    select.querySelectorAll('option').forEach(option => {
      option.style.whiteSpace = 'normal';
      option.style.wordBreak = 'break-word';
      option.style.overflowWrap = 'break-word';
    });

    select.dataset.expandedHeight = 'true';
  });
}