/** OSS renders branding into the image pixels before returning the file. */
export function productImageUrl(source: string, width: number, watermark = false, format: 'webp' | 'jpg' = 'webp'): string {
  if (!source.startsWith('https://') || !source.includes('.aliyuncs.com/')) return source;
  const url = new URL(source);
  if (!url.hostname.endsWith('.aliyuncs.com')) return source;
  if (!watermark && url.searchParams.has('x-oss-process')) return source;
  const size = Math.max(14, Math.round(width * 0.045));
  const branding = watermark ? '/watermark,text_Rk1BTkFSIEhPTUU,type_d3F5LXplbmhlaQ,size_' + size + ',color_FFFFFF,shadow_60,t_45,rotate_342,g_center' : '';
  url.searchParams.set('x-oss-process', 'image/resize,w_' + width + ',limit_1' + branding + '/quality,q_85/format,' + format);
  return url.toString();
}
