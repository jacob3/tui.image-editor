import { util } from 'fabric';
import { getProperties } from '@/util';

/**
 * Properties that describe the transformation of an object
 * @type {Array.<string>}
 * @private
 */
const TRANSFORM_PROPS = [
  'width',
  'height',
  'top',
  'left',
  'angle',
  'scaleX',
  'scaleY',
  'skewX',
  'skewY',
  'flipX',
  'flipY',
];

/**
 * Properties that the user can change by interacting with a single object
 * @type {Array.<string>}
 * @private
 */
const MODIFIABLE_PROPS = [...TRANSFORM_PROPS, 'originX', 'originY', 'rx', 'ry', 'text', 'fontSize'];

/**
 * Cached selection's info
 * @type {Array}
 * @private
 */
let cachedUndoDataForChangeDimension = null;

/**
 * Set cached undo data
 * @param {Array} undoData - selection object
 * @private
 */
export function setCachedUndoDataForDimension(undoData) {
  cachedUndoDataForChangeDimension = undoData;
}

/**
 * Get cached undo data
 * @returns {Object} cached undo data
 * @private
 */
export function getCachedUndoDataForDimension() {
  return cachedUndoDataForChangeDimension;
}

/**
 * Make undo data
 * @param {fabric.Object} obj - selection object
 * @param {Function} undoDatumMaker - make undo datum
 * @returns {Array} undoData
 * @private
 */
export function makeSelectionUndoData(obj, undoDatumMaker) {
  let undoData;

  if (obj.type === 'activeSelection') {
    undoData = obj.getObjects().map((item) => {
      const transform = getProperties(item, TRANSFORM_PROPS);

      util.addTransformToObject(item, obj.calcTransformMatrix());
      const result = undoDatumMaker(item);

      item.set(transform);

      return result;
    });
  } else {
    undoData = [undoDatumMaker(obj)];
  }

  return undoData;
}

/**
 * Make undo datum
 * @param {number} id - object id
 * @param {fabric.Object} obj - selection object
 * @param {boolean} isSelection - whether or not object is selection
 * @returns {Object} undo datum
 * @private
 */
export function makeSelectionUndoDatum(id, obj, isSelection) {
  const props = isSelection ? TRANSFORM_PROPS : MODIFIABLE_PROPS.filter((prop) => prop in obj);

  return { id, ...getProperties(obj, props) };
}

/**
 * Move the transformation of a selection to the selected objects.
 * The objects look the same afterwards and the selection has a neutral scale and angle.
 * @param {fabric.ActiveSelection} selection - selection object
 * @private
 */
export function resetSelectionTransform(selection) {
  const objects = selection.removeAll();

  util.resetObjectTransform(selection);
  selection.add(...objects);
  selection.setCoords();
}
