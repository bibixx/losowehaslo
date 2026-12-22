export type RandomSource = () => () => number;

const getSecureRandomNumber = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;

/**
 * Every generator returned by the same source replays the same sequence, so changing
 * the settings adjusts the current password instead of replacing it.
 */
export const createRandomSource = (): RandomSource => {
  const values: number[] = [];

  return () => {
    let index = 0;

    return () => {
      if (index === values.length) {
        values.push(getSecureRandomNumber());
      }

      return values[index++];
    };
  };
};
