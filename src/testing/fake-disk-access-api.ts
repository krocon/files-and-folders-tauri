import { DiskAccessApi } from '../app/core/diskaccess/disk-access-api';
import { DiskAccess } from '../app/core/diskaccess/disk-access.models';

/** In-memory DiskAccessApi: `answer` is what `status` resolves (or an error to reject with). */
export class FakeDiskAccessApi extends DiskAccessApi {
  answer: DiskAccess | { error: unknown } = 'denied';
  openError: unknown = null;
  checks = 0;
  opened = 0;
  /** When set, `status` waits for this promise before answering. */
  gate: Promise<void> | null = null;

  async status(): Promise<DiskAccess> {
    this.checks++;
    const answer = this.answer;
    if (this.gate) {
      await this.gate;
    }
    if (typeof answer !== 'string') {
      throw answer.error;
    }
    return answer;
  }

  openSettings(): Promise<void> {
    this.opened++;
    return this.openError ? Promise.reject(this.openError) : Promise.resolve();
  }
}
