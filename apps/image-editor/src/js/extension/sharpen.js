import { filters } from 'fabric';

const { Convolute } = filters;

/**
 * Sharpen object
 * @class Sharpen
 * @extends {fabric.filters.Convolute}
 * @ignore
 */
export default class Sharpen extends Convolute {
  /**
   * Filter type
   * @type {string}
   */
  static type = 'Sharpen';

  /**
   * Filter defaults
   * @type {Object}
   */
  static defaults = {
    ...Convolute.defaults,
    matrix: [0, -1, 0, -1, 5, -1, 0, -1, 0],
  };
}
