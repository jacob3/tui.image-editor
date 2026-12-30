/**
 * Objects that are handled as one, for example to remove the selected objects with a single command.
 * Unlike a fabric.Group it does not take the objects over, so they keep their position on the canvas.
 * @class ObjectGroup
 * @param {Array.<fabric.Object>} objects - Objects in the group
 * @ignore
 */
export default class ObjectGroup {
  constructor(objects) {
    /**
     * Object type
     * @type {string}
     */
    this.type = 'group';

    /**
     * Objects in the group
     * @type {Array.<fabric.Object>}
     * @private
     */
    this._objects = [...objects];
  }

  /**
   * Get the objects in the group
   * @returns {Array.<fabric.Object>}
   */
  getObjects() {
    return [...this._objects];
  }
}
