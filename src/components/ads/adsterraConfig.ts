export type AdsterraUnitId = '300x250_1' | '320x50_1';

export interface AdsterraUnitConfig {
  id: AdsterraUnitId;
  key: string;
  format: 'iframe';
  width: number;
  height: number;
  params: Record<string, unknown>;
  /**
   * External Adsterra script URL for this specific ad unit.
   * Must remain null until the verified external URL for that unit is supplied.
   */
  scriptUrl: string | null;
  enabled: boolean;
}

export const ADSTERRA_UNITS: Record<AdsterraUnitId, AdsterraUnitConfig> = {
  '300x250_1': {
    id: '300x250_1',
    key: 'e64b300b71fe332ac678f3c0e945f3d3',
    format: 'iframe',
    width: 300,
    height: 250,
    params: {},
    scriptUrl: 'https://bauval.org/22/e64b300b71fe332ac678f3c0e945f3d3',
    enabled: true,
  },
  '320x50_1': {
    id: '320x50_1',
    key: '74671cfccf6c08f24b3bef256ba2d938',
    format: 'iframe',
    width: 320,
    height: 50,
    params: {},
    // PENDING: External JavaScript script URL for 320x50_1 has not been provided yet.
    // Do not reuse the 300x250 script URL or guess a URL.
    // Once supplied, paste the verified script URL here and set enabled: true.
    scriptUrl: null,
    enabled: false,
  },
};
