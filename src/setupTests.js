import '@testing-library/jest-dom';

// jsdom has no layout, so scrolling is not implemented there
window.scrollTo = jest.fn();
