import { ArrayBufferConverter } from "../classes/ArrayBufferConverter";
import { getBuffer } from "../getBuffer";

test('toString', () => {
  const converter = new ArrayBufferConverter();
  const buffer = getBuffer();
  converter.load(buffer);
  const expectedValue = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';

    expect(converter.toString()).toStrictEqual(expectedValue);
  });

  test('Buffer not loaded', () => {
    const expectedError = 'Buffer not loaded';
    const converter = new ArrayBufferConverter();

    expect(() => {
      converter.toString();
    }).toThrow(expectedError);
  });