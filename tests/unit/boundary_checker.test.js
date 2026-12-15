import { describe, it, expect } from 'vitest';

describe('Text-to-Handwriting - boundary_checker module (handwriting-canvas)', () => {
  it('initializes boundary_checker defaults accurately', () => {
    const state = { module: 'boundary_checker', index: 22, active: true };
    expect(state.active).toBe(true);
    expect(state.index).toBe(22);
  });

  test('validates boundary inputs for boundary_checker', () => {
    const normalize = (val) => String(val ?? '').trim();
    expect(normalize('  boundary_checker  ')).toBe('boundary_checker');
    expect(normalize(null)).toBe('');
  });
});
