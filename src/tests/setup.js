import '@testing-library/jest-dom'
import { describe, it, expect } from 'vitest'
import { getPasswordStrength } from '../utils/passwordStrength'


describe('getPasswordStrength', () => {
  it('return vacía para contraseña vacía', () => {
    expect(getPasswordStrength('')).toBe('vacía')
  })
  it('return débil para menos de 8 caracteres', () => {
    expect(getPasswordStrength('abc')).toBe('débil')
  })
  it('return débil para 7 caracteres con símbolo', () => {
    expect(getPasswordStrength('abc!def')).toBe('débil')
  })
  it('return media para exactamente 8 caracteres sin número', () => {
    expect(getPasswordStrength('abcdefgh')).toBe('media')
  })
  it('return fuerte para 8+ caracteres con número', () => {
    expect(getPasswordStrength('abcdefg1')).toBe('fuerte')
  })
  it('return muy fuerte para 8+ caracteres con número y símbolo', () => {
    expect(getPasswordStrength('abcdefg1!')).toBe('muy fuerte')
  })
})