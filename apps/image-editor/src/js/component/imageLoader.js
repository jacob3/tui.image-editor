import { FabricImage } from 'fabric';
import Component from '@/interface/component';
import { componentNames, rejectMessages } from '@/consts';

const IMAGE_CROSS_ORIGIN = 'anonymous';

/**
 * ImageLoader components
 * @extends {Component}
 * @class ImageLoader
 * @param {Graphics} graphics - Graphics instance
 * @ignore
 */
class ImageLoader extends Component {
  constructor(graphics) {
    super(componentNames.IMAGE_LOADER, graphics);
  }

  /**
   * Load image from url
   * @param {?string} imageName - File name
   * @param {?(fabric.Image|string)} img - fabric.Image instance or URL of an image
   * @returns {Promise}
   */
  load(imageName, img) {
    let promise;

    if (!imageName && !img) {
      // Back to the initial state, not error.
      const canvas = this.getCanvas();

      canvas.backgroundImage = null;
      canvas.renderAll();

      promise = new Promise((resolve) => {
        this.setCanvasImage('', null);
        resolve();
      });
    } else {
      promise = this._setBackgroundImage(img).then((oImage) => {
        this.setCanvasImage(imageName, oImage);
        this.adjustCanvasDimension();

        return oImage;
      });
    }

    return promise;
  }

  /**
   * Set background image
   * @param {?(fabric.Image|String)} img fabric.Image instance or URL of an image to set background to
   * @returns {Promise}
   * @private
   */
  _setBackgroundImage(img) {
    if (!img) {
      return Promise.reject(rejectMessages.loadImage);
    }

    return this._loadFabricImage(img).then((oImage) => {
      if (!oImage || !oImage.getElement()) {
        return Promise.reject(rejectMessages.loadingImageFailed);
      }

      const canvas = this.getCanvas();

      oImage.set({ canvas, padding: 0 });
      canvas.backgroundImage = oImage;

      return oImage;
    });
  }

  /**
   * Load a fabric image from its url, an image that is already loaded is used as is
   * @param {fabric.Image|string} img - fabric.Image instance or URL of an image
   * @returns {Promise.<fabric.Image>}
   * @private
   */
  _loadFabricImage(img) {
    if (typeof img !== 'string') {
      return Promise.resolve(img);
    }

    return FabricImage.fromURL(img, { crossOrigin: IMAGE_CROSS_ORIGIN })['catch'](() => null);
  }
}

export default ImageLoader;
