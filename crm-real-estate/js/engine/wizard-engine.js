// js/engine/wizard-engine.js
import { el } from '../core/utils.js';
import { stepper } from '../ui/ui-components.js';
export function renderWizard(container, steps, onComplete) {
  container.innerHTML = '';
  let current = 0;
  const stepBar = stepper(steps.map(s=>s.title), current);
  container.appendChild(stepBar);
  const body = el('div', { class:'card' });
  container.appendChild(body);
  function render() {
    body.innerHTML = '';
    steps[current].render(body);
    stepBar.outerHTML = '';
    const newBar = stepper(steps.map(s=>s.title), current);
    container.replaceChild(newBar, container.firstChild);
  }
  render();
  return {
    next() { if (current < steps.length-1) { current++; render(); } else if (onComplete) onComplete(); },
    prev() { if (current > 0) { current--; render(); } },
    current: () => current,
  };
}
