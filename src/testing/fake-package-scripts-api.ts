import { PackageScriptsApi } from '../app/core/packagescripts/package-scripts-api';
import { PackageScripts } from '../app/core/packagescripts/package-scripts.models';

/** Fake `package.json` reader for unit and component tests. */
export class FakePackageScriptsApi extends PackageScriptsApi {
  readonly calls: string[] = [];
  handler: (path: string) => Promise<PackageScripts> = () =>
    Promise.reject({ code: 'not_found', message: 'not found', path: null });

  read(path: string): Promise<PackageScripts> {
    this.calls.push(path);
    return this.handler(path);
  }
}
