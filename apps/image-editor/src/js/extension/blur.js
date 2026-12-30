import { filters } from 'fabric';

const { Convolute } = filters;

/**
 * Blur object
 * @class Blur
 * @extends {fabric.filters.Convolute}
 * @ignore
 */
export default class Blur extends Convolute {
  /**
   * Filter type
   * @type {string}
   */
  static type = 'Blur';

  /**
   * Filter defaults
   * @type {Object}
   */
  static defaults = {
    ...Convolute.defaults,
    matrix: [1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9],
  };
}
