import { renderClassicTemplate } from './classic';
import type { ParishContent } from './types';

describe('templates', () => {
  it('should render classic template', () => {
    const content: ParishContent = {
      name: 'Test Parish',
      city: 'Test City',
      address: '123 Test St',
      massTimes: [],
      intentions: [],
      announcements: [],
    };
    const result = renderClassicTemplate(content);
    expect(result).toBeDefined();
  });
});
