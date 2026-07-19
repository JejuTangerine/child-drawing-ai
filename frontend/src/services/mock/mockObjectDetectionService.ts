import type { DetectedObject } from '../../contracts/domain';
import type { ObjectDetectionService } from '../contracts/object-detection.service';
import { wait } from './mockUtils';

const mockDetectedObjectFixtures: DetectedObject[] = [];

export const mockObjectDetectionService: ObjectDetectionService = {
  detect(request) {
    const objects = mockDetectedObjectFixtures.filter(
      (object) => !request.askedObjectLabels.includes(object.label),
    );

    return wait({
      objects,
      failed: false,
    });
  },
};
