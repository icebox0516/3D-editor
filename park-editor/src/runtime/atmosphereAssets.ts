/**
 * 大气与云库自带的数据文件地址。全工程只有本文件出现两个 Vite 别名的用法（别名声明在根目录与
 * viewer-template 的 vite.config.ts）：库默认从远端取的纹理一律不用，包的 exports 没有暴露数据
 * 目录，所以经别名按文件路径取，返回值类型靠 vite/client 对 `*?url` 的通配声明。
 *
 * 本模块被原样打入查看器 ZIP 闭包；数据文件不在 ZIP 里，查看器工程 npm ci 之后由自己的 Vite 别名
 * 从包里取。
 */

// 大气查找表：四张预先算好的 EXR。
import transmittanceUrl from '@atmosphere-assets/transmittance.exr?url';
import scatteringUrl from '@atmosphere-assets/scattering.exr?url';
import irradianceUrl from '@atmosphere-assets/irradiance.exr?url';
import higherOrderScatteringUrl from '@atmosphere-assets/higher_order_scattering.exr?url';
// 云形状：两个体数据。
import shapeUrl from '@clouds-assets/shape.bin?url';
import shapeDetailUrl from '@clouds-assets/shape_detail.bin?url';

/** 大气查找表的数据文件地址（键名与库的纹理属性名对应）。 */
export const ATMOSPHERE_ASSET_URLS: Readonly<{
  transmittance: string;
  scattering: string;
  irradiance: string;
  higherOrderScattering: string;
}> = {
  transmittance: transmittanceUrl,
  scattering: scatteringUrl,
  irradiance: irradianceUrl,
  higherOrderScattering: higherOrderScatteringUrl,
};

/** 云形状的数据文件地址。 */
export const CLOUD_SHAPE_ASSET_URLS: Readonly<{ shape: string; shapeDetail: string }> = {
  shape: shapeUrl,
  shapeDetail: shapeDetailUrl,
};
