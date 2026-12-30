import { Ellipse } from 'fabric';

/**
 * Circle object, an ellipse so that the horizontal and vertical radius can differ
 * @class Circle
 * @extends {fabric.Ellipse}
 * @ignore
 */
export default class Circle extends Ellipse {
  /**
   * Object type
   * @type {string}
   */
  static type = 'Circle';
}
