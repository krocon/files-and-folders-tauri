import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Koko levyn käyttö',
  checking: 'Tarkistetaan…',
  granted: 'Koko levyn käyttö on sallittu. macOS ei enää kysy yksittäisistä kansioista.',
  denied:
    'macOS kysyy erikseen jokaisesta suojatusta paikasta – Dokumentit, Työpöytä, Lataukset, ulkoiset asemat ja verkkoasemat. Näitä kysymyksiä ei voi yhdistää yhdeksi. Kun koko levyn käyttö on sallittu, ne loppuvat.',
  unknown: 'Ei voitu selvittää, onko koko levyn käyttö sallittu.',
  notNeeded: 'Tämä oikeus on vain macOS:ssä. Tässä järjestelmässä ei tarvitse tehdä mitään.',
  howTo: 'Näin otat sen käyttöön',
  step1: 'Avaa Järjestelmäasetukset → Tietosuoja ja suojaus → Koko levyn käyttö.',
  step2:
    'Kytke ”Files and Folders” päälle. Jos se ei ole luettelossa, lisää se +-painikkeella Apit-kansiosta (tai kansiosta, josta käynnistit sen).',
  step3:
    'Käynnistä Files and Folders uudelleen – macOS tarjoaa painiketta ”Lopeta ja avaa uudelleen”.',
  unsigned:
    'macOS sitoo oikeuden sovelluksen allekirjoitukseen. Jos kytkin palautuu päivityksen jälkeen (esimerkiksi vanhemmasta allekirjoittamattomasta versiosta), poista vanha merkintä −-painikkeella, lisää nykyinen sovellus uudelleen +-painikkeella ja varmista, ettei Apit-kansioon ole jäänyt vanhentunutta kopiota.',
  openFailed: 'Järjestelmäasetukset eivät avautuneet.',
  openSettings: 'Avaa Järjestelmäasetukset',
  recheck: 'Tarkista uudelleen',
  close: 'Sulje',
  hint: 'macOS kysyy jokaisesta kansiosta erikseen. Koko levyn käytön salliminen lopettaa nämä kysymykset.',
  details: 'Lisätietoja…',
  dismiss: 'Älä näytä uudelleen',
};
