import type { ReportStatusResponse } from '../../contracts/api';
import type { S042ReportDetailData } from '../../contracts/screens';

export interface ReportService {
  getReportStatus(sessionId: string): Promise<ReportStatusResponse>;
  getReportDetail(reportId: string): Promise<S042ReportDetailData>;
}
