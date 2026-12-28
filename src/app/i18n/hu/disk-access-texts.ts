import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Teljes lemezhozzáférés',
  checking: 'Ellenőrzés…',
  granted:
    'A teljes lemezhozzáférés be van kapcsolva. A macOS már nem kérdez rá az egyes mappákra.',
  denied:
    'A macOS minden védett helyre külön rákérdez – Dokumentumok, Íróasztal, Letöltések, külső és hálózati meghajtók. Ezek a kérdések nem vonhatók össze. Teljes lemezhozzáféréssel megszűnnek.',
  unknown: 'Nem állapítható meg, hogy a teljes lemezhozzáférés be van-e kapcsolva.',
  notNeeded: 'Ez az engedély csak a macOS rendszeren létezik. Ezen a rendszeren nincs teendő.',
  howTo: 'Így kapcsolható be',
  step1: 'Nyissa meg: Rendszerbeállítások → Adatvédelem és biztonság → Teljes lemezhozzáférés.',
  step2:
    'Kapcsolja be a „Files and Folders” elemet. Ha nincs a listában, adja hozzá a „+” gombbal az Alkalmazások mappából (vagy abból a mappából, ahonnan elindította).',
  step3:
    'Indítsa újra a Files and Folders programot – a macOS felkínálja: „Kilépés és újranyitás”.',
  unsigned:
    'A macOS az alkalmazás aláírásához köti az engedélyt. Ha a kapcsoló egy frissítés után visszaáll (például egy régebbi, aláíratlan verzió miatt), távolítsa el a régi bejegyzést a „−” gombbal, adja hozzá újra a jelenlegi alkalmazást a „+” gombbal, és győződjön meg róla, hogy nem maradt elavult példány az Alkalmazások mappában.',
  openFailed: 'A Rendszerbeállítások nem nyílt meg.',
  openSettings: 'Rendszerbeállítások megnyitása',
  recheck: 'Ellenőrzés újra',
  close: 'Bezárás',
  hint: 'A macOS minden mappára külön rákérdez. A teljes lemezhozzáférés megszünteti ezeket a kérdéseket.',
  details: 'Részletek…',
  dismiss: 'Ne jelenjen meg többet',
};
