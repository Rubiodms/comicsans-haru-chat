import { describe, it, expect } from 'vitest';
// Importamos las funciones desde tu archivo de utilidades
import { validateInput, formatRole, getTimestamp } from '../src/utils.js';

describe('Pruebas Unitarias del Proyecto', () => {

    // TEST 1: Validación de texto
    it('debería retornar false si el texto solo tiene espacios', () => {
        expect(validateInput('   ')).toBe(false);
    });

    // TEST 2: Validación de contenido
    it('debería retornar true si el texto tiene contenido real', () => {
        expect(validateInput('¡Hola Haru!')).toBe(true);
    });

    // TEST 3: Formateo de nombres (Roles)
    it('debería convertir "user" a "Tú" y "model" a "Haru Urara"', () => {
        expect(formatRole('user')).toBe('Tú');
        expect(formatRole('model')).toBe('Haru Urara');
    });

    // TEST 4: Formateo de tiempo
    it('debería devolver la hora en formato HH:MM', () => {
        const fechaPrueba = new Date('2026-05-14T04:30:00'); 
        expect(getTimestamp(fechaPrueba)).toBe('04:30');
    });

});