const containsVowels = require('../index');

describe('containsVowels', () => {
    it('Should expose the same function as the default export', () => {
        expect(containsVowels.default).toBe(containsVowels);
    });

    it.each([...'aeiouAEIOU'])('Should detect the vowel %s', (vowel) => {
        expect(containsVowels(vowel)).toBe(true);
    });

    it('Should return true for strings containing vowels', () => {
        expect(containsVowels('hello')).toBe(true);
        expect(containsVowels('programming')).toBe(true);
    });

    it('Should return false for strings with no vowels', () => {
        expect(containsVowels('rhythm')).toBe(false);
        expect(containsVowels('crypt')).toBe(false);
        expect(containsVowels('nth')).toBe(false);
    });

    it('Should return false for empty strings', () => {
        expect(containsVowels('')).toBe(false);
    });

    it('Should return false for non-string inputs', () => {
        expect(containsVowels(123)).toBe(false);
        expect(containsVowels(null)).toBe(false);
        expect(containsVowels(undefined)).toBe(false);
        expect(containsVowels([ 'a' ])).toBe(false);
        expect(containsVowels({ a: 1 })).toBe(false);
    });

    it('Should handle strings with special characters', () => {
        expect(containsVowels('h@llo')).toBe(true);
        expect(containsVowels('!@#$%^&*()_+')).toBe(false);
    });
});
