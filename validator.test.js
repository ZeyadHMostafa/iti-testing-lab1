const { isValidPassword } = require('./validator');

// quick question, is thos really a good lab for this lecture?
// we didn't use the stuff we learned about like format and array and stuff
// cause te output is just a boolean

// P.S: since we won't get a discussion I decided
// to use comments to provide feedback

describe('isValidPassword', () => {
  test('valid input', () => {
    const result = isValidPassword('ZeyadHesham123');
    expect(result).toEqual({ valid: true, reason: '' });
  });

  test('short input', () => {
    const result = isValidPassword('ZH123');
    expect(result).toEqual({ valid: false, reason: 'Too short (min 8 characters)' });
  });

  test('no uppercase', () => {
    const result = isValidPassword('zeyadhesham123');
    expect(result).toEqual({ valid: false, reason: 'Must contain an uppercase letter' });
  });

  test('no number', () => {
    const result = isValidPassword('ZeyadHesham');
    expect(result).toEqual({ valid: false, reason: 'Must contain a number' });
  });

  test('wrong type', () => {
		// Note: I could have passed null as specified in the lab requirements
		// but I figured passing an object was funnier
    const result = isValidPassword({"pass":"ZeyadHesham123"});
    expect(result).toEqual({ valid: false, reason: 'Password must be a string' });
  });

  test('8 characters exactly', () => {
		// not sure what this test is for
		// is this really that much of an edge case?
    const result = isValidPassword('Abcdefg1');
    expect(result).toEqual({ valid: true, reason: '' });
  });

  test('Invalid Characters', () => {
		// Imean, the lab requirements already specified obvious case (too long)
		// so I decided to pick something else

		// P.S an empty string wouldn't be valid anyways, right?
		// cause it would be too short

		// fun fact about this, I dont think the order ofdisplay is even right
		// in vscode, which is why I'm pretty sure we only use ascii in passwords

    const result = isValidPassword('Zeyadهشام123');
    expect(result).toEqual({ valid: false, reason: 'contains invalid characters' });
  });
});