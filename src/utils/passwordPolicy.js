/**
 * Política de contraseñas: mínimo 8 caracteres, al menos una mayúscula,
 * un número y un carácter especial. Debe coincidir con utils/passwordPolicy.js del backend.
 */
const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/

export const PASSWORD_POLICY_MESSAGE =
  'La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un carácter especial'

export const isValidPassword = (password) =>
  typeof password === 'string' && PASSWORD_REGEX.test(password)
