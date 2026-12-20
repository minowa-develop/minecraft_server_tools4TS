export type ServerType = 'java' | 'be';

export function isServerType(value: string): value is ServerType {
  return ['java', 'be'].includes(value);
}