import type { ReportService } from '../contracts/report.service';
import { mockReportDetail } from './mockData';
import { wait } from './mockUtils';

export const mockReportService: ReportService = {
  getReportStatus(sessionId) {
    return wait({
      sessionId,
      reportId: 'report-1',
      reportStatus: 'READY',
    });
  },
  getReportDetail() {
    return wait(mockReportDetail);
  },
};
