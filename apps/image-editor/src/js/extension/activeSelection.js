import { ActiveSelection as FabricActiveSelection, classRegistry } from 'fabric';

/**
 * ActiveSelection object
 * Keeps the camel-cased type that the editor exposes, fabric lowercases types.
 * @class ActiveSelection
 * @extends {fabric.ActiveSelection}
 * @ignore
 */
export default class ActiveSelection extends FabricActiveSelection {
  /**
   * Object type
   * @type {string}
   */
  get type() {
    return 'activeSelection';
  }
}

// Use this class for the selections that the canvas creates itself
classRegistry.setClass(ActiveSelection, 'ActiveSelection');
