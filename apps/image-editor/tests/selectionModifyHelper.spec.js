import { Rect } from 'fabric';
import Graphics from '@/graphics';
import {
  setCachedUndoDataForDimension,
  getCachedUndoDataForDimension,
  makeSelectionUndoData,
  makeSelectionUndoDatum,
  resetSelectionTransform,
} from '@/helper/selectionModifyHelper';

describe('selectionModifyHelper', () => {
  let graphics, obj1, obj2;
  const rectOption = {
    width: 10,
    height: 10,
    top: 10,
    left: 10,
    scaleX: 1,
    scaleY: 1,
    angle: 0,
  };

  beforeEach(() => {
    graphics = new Graphics(document.createElement('canvas'));
    obj1 = new Rect(rectOption);
    obj2 = new Rect(rectOption);
  });

  it('should set/get cached undo data', () => {
    const undoData = [{ id: 1 }];

    setCachedUndoDataForDimension(undoData);

    expect(getCachedUndoDataForDimension()).toEqual(undoData);
  });

  describe('makeSelectionUndoData', () => {
    it('should make object undo data', () => {
      const result = makeSelectionUndoData(obj1, (obj) => obj);

      expect(result).toEqual([obj1]);
    });

    it('should make selection undo data', () => {
      const selection = graphics.getActiveSelectionFromObjects([obj1, obj2]);

      const result = makeSelectionUndoData(selection, (obj) => obj);

      expect(result).toEqual([obj1, obj2]);
    });
  });

  it('should keep the flip of the selected objects', () => {
    obj1.set({ flipX: true });
    const selection = graphics.getActiveSelectionFromObjects([obj1, obj2]);

    makeSelectionUndoData(selection, (obj) => obj);

    expect(obj1.flipX).toBe(true);
    expect(obj2.flipX).toBe(false);
  });

  it('should move the transformation of the selection to the objects', () => {
    obj2.set({ left: 100 });
    const selection = graphics.getActiveSelectionFromObjects([obj1, obj2]);
    selection.set({ scaleX: 2, scaleY: 3 });
    const centers = [obj1, obj2].map((obj) => obj.getCenterPoint());

    resetSelectionTransform(selection);

    expect(selection).toMatchObject({ scaleX: 1, scaleY: 1, angle: 0 });
    expect(selection.getObjects()).toEqual([obj1, obj2]);
    [obj1, obj2].forEach((obj, index) => {
      const { x, y } = obj.getCenterPoint();
      expect(x).toBeCloseTo(centers[index].x);
      expect(y).toBeCloseTo(centers[index].y);
      expect(obj).toMatchObject({ scaleX: 2, scaleY: 3 });
    });
  });

  describe('makeSelectionUndoDatum', () => {
    it('should contain the unchanged transformation of a single object', () => {
      expect(makeSelectionUndoDatum(1, new Rect({ width: 10 }), false)).toMatchObject({
        id: 1,
        width: 10,
        angle: 0,
        flipX: false,
      });
    });

    it('should return undo datum', () => {
      const result = makeSelectionUndoDatum(1, obj1, true);

      expect(result).toEqual({
        id: 1,
        width: obj1.width,
        height: obj1.height,
        top: obj1.top,
        left: obj1.left,
        angle: obj1.angle,
        scaleX: obj1.scaleX,
        scaleY: obj1.scaleY,
        skewX: obj1.skewX,
        skewY: obj1.skewY,
        flipX: obj1.flipX,
        flipY: obj1.flipY,
      });
    });
  });
});
