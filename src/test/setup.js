import '@testing-library/jest-dom/vitest'

window.matchMedia =
  window.matchMedia ||
  ((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }))

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver = ResizeObserverMock
window.ResizeObserver = ResizeObserverMock

const getComputedStyleOriginal = window.getComputedStyle
window.getComputedStyle = (elemento) => getComputedStyleOriginal(elemento)