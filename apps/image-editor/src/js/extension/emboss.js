import { filters } from 'fabric';

const { Convolute } = filters;

/**
 * Emboss object
 * @class Emboss
 * @extends {fabric.filters.Convolute}
 * @ignore
 */
export default class Emboss extends Convolute {
  /**
   * Filter type
   * @type {string}
   */
  static type = 'Emboss';

  /**
   * Filter defaults
   * @type {Object}
   */
  static defaults = {
    ...Convolute.defaults,
    matrix: [1, 1, 1, 1, 0.7, -1, -1, -1, -1],
  };
}
