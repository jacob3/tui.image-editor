import { FabricImage } from 'fabric';
import Graphics from '@/graphics';
import Filter from '@/component/filter';

import img from 'fixtures/sampleImage.jpg';

describe('Filter', () => {
  const graphics = new Graphics(document.createElement('canvas'));
  const filter = new Filter(graphics);

  beforeEach(async () => {
    const image = new FabricImage(img);
    jest.spyOn(image, 'applyFilters').mockReturnValue({});
    graphics.setCanvasImage('mockImage', image);

    await filter.add('colorFilter', {});
  });

  it('should add filter', () => {
    expect(filter.hasFilter('invert')).toBe(false);
    expect(filter.hasFilter('colorFilter')).toBe(true);
  });

  it('should ignore the type when the filter options are changed', async () => {
    await filter.add('colorFilter', { type: 'colorFilter', threshold: 10 });

    expect(filter.hasFilter('colorFilter')).toBe(true);
    expect(filter._getFilter(filter.getCanvasImage(), 'colorFilter').threshold).toBe(10);
  });

  it('should add and remove the mask filter', async () => {
    await filter.add('mask', { mask: new FabricImage(img) });
    expect(filter.hasFilter('mask')).toBe(true);

    await filter.remove('mask');
    expect(filter.hasFilter('mask')).toBe(false);
  });

  it('should remove added filter', async () => {
    await filter.remove('colorFilter');

    expect(filter.hasFilter('colorFilter')).toBe(false);
  });
});
