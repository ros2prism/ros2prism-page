const scenarioChoice = document.querySelector('#layer-choice');
scenarioChoice.addEventListener('change', () => {
  for (const panel of document.querySelectorAll('[data-layer-case]')) {
    panel.hidden = panel.dataset.layerCase !== scenarioChoice.value;
  }
});
