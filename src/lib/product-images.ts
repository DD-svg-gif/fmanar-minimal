/** OSS image processing is restricted to known Aliyun image URLs. */
export function productImageUrl(source: string, width: number): string {
  if (!source.startsWith('https://') || !source.includes('.aliyuncs.com/')) return source;
  const url = new URL(source);
  if (!url.hostname.endsWith('.aliyuncs.com') || url.searchParams.has('x-oss-process')) return source;
  url.searchParams.set('x-oss-process', `image/resize,w_${width},limit_1/quality,q_82/format,webp`);
  return url.toString();
}
