// Resizable workspace panels (drag-to-resize columns).
// Extracted from the original monolithic app.js (behaviour unchanged).

/**
 * Initializes mouse drag-to-resize columns
 */
function initResizablePanels() {
  const leftResizer = document.getElementById('resizer-left');
  const rightResizer = document.getElementById('resizer-right');
  const appWorkspace = document.querySelector('.app-workspace');

  if (!leftResizer || !rightResizer || !appWorkspace) return;

  // Track panel sizes (matching initial values in CSS)
  let leftWidth = 310;
  let rightWidth = 400;

  function makeResizable(resizer, side) {
    let startX, startWidth;

    resizer.addEventListener('mousedown', (e) => {
      e.preventDefault();
      startX = e.clientX;

      if (side === 'left') {
        startWidth = leftWidth;
      } else {
        startWidth = rightWidth;
      }

      resizer.classList.add('active');
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';

      function onMouseMove(e) {
        const deltaX = e.clientX - startX;

        if (side === 'left') {
          let newWidth = startWidth + deltaX;
          // Constraints (min: 200px, max: 600px)
          if (newWidth < 200) newWidth = 200;
          if (newWidth > 600) newWidth = 600;
          leftWidth = newWidth;
          appWorkspace.style.setProperty('--left-panel-width', `${leftWidth}px`);
        } else {
          let newWidth = startWidth - deltaX; // dragging to the left increases right panel width
          // Constraints (min: 250px, max: 700px)
          if (newWidth < 250) newWidth = 250;
          if (newWidth > 700) newWidth = 700;
          rightWidth = newWidth;
          appWorkspace.style.setProperty('--right-panel-width', `${rightWidth}px`);
        }
      }

      function onMouseUp() {
        resizer.classList.remove('active');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      }

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    });
  }

  makeResizable(leftResizer, 'left');
  makeResizable(rightResizer, 'right');
}

